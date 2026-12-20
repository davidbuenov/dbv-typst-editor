// =============================================================================
// DBV Typst Editor — De un documento a su carpeta de proyecto (RF-140)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Abrir `capitulos/01.typ` tiene que ofrecer el proyecto, no `capitulos/`. Solo lee:
// no escribe nada en la carpeta (R-MVP-3).
//
// @spec RF-140

use std::path::{Path, PathBuf};

use serde::Serialize;
use tauri::Manager;

use crate::commands::file_io::path_to_string;
use crate::commands::recent_projects;
use crate::error::AppError;
use crate::project::MANIFEST_RELATIVE_PATH;

/// Por qué se ha elegido la carpeta.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum FolderReason {
    Manifest,
    Recent,
    TypstToml,
    /// No hay ningún proyecto por encima: es la carpeta que contiene el fichero.
    Parent,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ContainingFolder {
    pub path: String,
    pub name: String,
    pub reason: FolderReason,
    /// La más cercana con manifiesto DBV o abierta antes como carpeta: es la única
    /// que se abre sin preguntar (RF-140.6).
    pub known: Option<String>,
}

/// Clave para comparar carpetas como el sistema de ficheros de cada plataforma.
fn path_key(path: &Path) -> String {
    let normalized = path_to_string(path).replace('\\', "/");
    let trimmed = normalized.trim_end_matches('/');
    if cfg!(target_os = "linux") {
        trimmed.to_string()
    } else {
        trimmed.to_lowercase()
    }
}

/// Busca hacia arriba desde `file`. `recents`: carpetas abiertas antes. `broad`:
/// carpetas tan generales (la personal, Descargas…) que haberlas abierto una vez no
/// las convierte en el proyecto de todo lo que contienen.
fn find(file: &Path, recents: &[String], broad: &[PathBuf]) -> Option<ContainingFolder> {
    let recent_keys: Vec<String> = recents.iter().map(|path| path_key(Path::new(path))).collect();
    let broad_keys: Vec<String> = broad.iter().map(|path| path_key(path)).collect();
    let reason_of = |folder: &Path| -> Option<FolderReason> {
        let key = path_key(folder);
        let recent = recent_keys.contains(&key) && folder.parent().is_some() && !broad_keys.contains(&key);
        if folder.join(MANIFEST_RELATIVE_PATH).is_file() {
            Some(FolderReason::Manifest)
        } else if recent {
            Some(FolderReason::Recent)
        } else if folder.join("typst.toml").is_file() {
            Some(FolderReason::TypstToml)
        } else {
            None
        }
    };

    let parent = file.parent()?;
    let found: Vec<(&Path, FolderReason)> =
        parent.ancestors().filter_map(|folder| reason_of(folder).map(|reason| (folder, reason))).collect();
    let (folder, reason) = found.first().copied().unwrap_or((parent, FolderReason::Parent));
    let known = found.iter().find(|(_, reason)| *reason != FolderReason::TypstToml);
    Some(ContainingFolder {
        path: path_to_string(folder),
        name: folder
            .file_name()
            .map_or_else(|| path_to_string(folder), |name| name.to_string_lossy().to_string()),
        reason,
        known: known.map(|(folder, _)| path_to_string(folder)),
    })
}

/// Carpeta de proyecto de un `.typ`. Mira el disco en cada carpeta superior, que
/// puede ser de red: va en un hilo aparte.
#[tauri::command]
pub async fn find_project_folder(app: tauri::AppHandle, path: String) -> Result<ContainingFolder, AppError> {
    let recents: Vec<String> = recent_projects::load(&app)
        .unwrap_or_default()
        .into_iter()
        .filter(|project| !project.is_single_file)
        .map(|project| project.path)
        .collect();
    let dirs = app.path();
    let broad: Vec<PathBuf> =
        [dirs.home_dir(), dirs.download_dir(), dirs.document_dir(), dirs.desktop_dir()]
            .into_iter()
            .filter_map(Result::ok)
            .collect();
    tauri::async_runtime::spawn_blocking(move || {
        let file = crate::paths::canonicalize(&path).map_err(|error| AppError::Io(error.to_string()))?;
        find(&file, &recents, &broad).ok_or(AppError::InvalidPath(path))
    })
    .await
    .map_err(|error| AppError::Io(error.to_string()))?
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::fs;

    struct Tree(tempfile::TempDir);
    impl Tree {
        fn new(files: &[&str]) -> Self {
            let dir = tempfile::tempdir().unwrap();
            for file in files {
                let path = dir.path().join(file);
                fs::create_dir_all(path.parent().unwrap()).unwrap();
                fs::write(path, "").unwrap();
            }
            Self(dir)
        }
        fn path(&self, relative: &str) -> PathBuf {
            self.0.path().join(relative)
        }
        fn find(&self, file: &str, recents: &[&str], broad: &[&str]) -> ContainingFolder {
            let recents: Vec<String> = recents.iter().map(|path| path_to_string(&self.path(path))).collect();
            let broad: Vec<PathBuf> = broad.iter().map(|path| self.path(path)).collect();
            find(&self.path(file), &recents, &broad).unwrap()
        }
    }

    #[test]
    fn manifiesto_un_capitulo_abre_el_proyecto_y_no_su_carpeta() {
        let tree = Tree::new(&["tesis/settings/dbv-project.toml", "tesis/capitulos/01.typ"]);
        let found = tree.find("tesis/capitulos/01.typ", &[], &[]);
        assert_eq!((found.reason, found.name.as_str()), (FolderReason::Manifest, "tesis"));
        assert_eq!(found.known.as_deref(), Some(found.path.as_str()));
    }

    #[test]
    fn carpeta_reciente_es_conocida_salvo_que_sea_de_las_generales() {
        let tree = Tree::new(&["Documentos/notas/a.typ"]);
        let found = tree.find("Documentos/notas/a.typ", &["Documentos/notas"], &[]);
        assert_eq!((found.reason, found.known.is_some()), (FolderReason::Recent, true));

        let broad = tree.find("Documentos/notas/a.typ", &["Documentos"], &["Documentos"]);
        assert_eq!((broad.reason, broad.known), (FolderReason::Parent, None));
        assert_eq!(broad.name, "notas");
    }

    #[test]
    fn un_typst_toml_se_ofrece_pero_no_se_abre_solo() {
        let tree = Tree::new(&["paquete/typst.toml", "paquete/src/lib.typ"]);
        let found = tree.find("paquete/src/lib.typ", &[], &[]);
        assert_eq!((found.reason, found.name.as_str(), found.known), (FolderReason::TypstToml, "paquete", None));
    }

    #[test]
    fn gana_la_mas_cercana_y_se_recuerda_la_conocida() {
        let tree = Tree::new(&["p/settings/dbv-project.toml", "p/paquete/typst.toml", "p/paquete/a.typ"]);
        let found = tree.find("p/paquete/a.typ", &[], &[]);
        assert_eq!(found.reason, FolderReason::TypstToml);
        assert_eq!(found.known.map(PathBuf::from), Some(tree.path("p")));
    }

    #[test]
    fn sin_proyecto_es_la_carpeta_del_fichero() {
        let tree = Tree::new(&["suelta/a.typ"]);
        let found = tree.find("suelta/a.typ", &[], &[]);
        assert_eq!((found.reason, found.name.as_str(), found.known), (FolderReason::Parent, "suelta", None));
    }

    #[cfg(windows)]
    #[test]
    fn en_windows_no_importan_mayusculas_ni_separador() {
        let tree = Tree::new(&["Notas/a.typ"]);
        let recents = [path_to_string(&tree.path("Notas")).to_uppercase().replace('\\', "/")];
        let found = find(&tree.path("Notas/a.typ"), &recents, &[]).unwrap();
        assert_eq!(found.reason, FolderReason::Recent);
    }
}
