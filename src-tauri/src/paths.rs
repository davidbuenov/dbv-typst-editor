// =============================================================================
// DBV Typst Editor — Rutas canónicas que entienden los demás programas (RF-141)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// En Windows, `fs::canonicalize` devuelve rutas literales: `\\?\D:\libro` y, si la carpeta es de red (o de una unidad
// de red), `\\?\UNC\servidor\recurso\libro`. `dunce` quita el primer prefijo pero deja el segundo, y con él Claude Code
// no responde y consume memoria sin parar, Antigravity falla al abrir la sesión y el servidor de lenguaje recibe una
// URI inválida. Todos entienden `\\servidor\recurso\libro`.
//
// Toda ruta que la aplicación guarde o pase a otro programa sale de `canonicalize` de aquí, no de `dunce` ni de `std`.
//
// @spec RF-141

use std::io;
use std::path::{Path, PathBuf};

const VERBATIM_UNC: &str = r"\\?\UNC\";
/// Por encima de este largo, Windows solo acepta la forma literal.
const MAX_PLAIN_LEN: usize = 259;

/// Ruta canónica sin los prefijos literales de Windows, si se puede escribir sin ellos.
pub fn canonicalize(path: impl AsRef<Path>) -> io::Result<PathBuf> {
    dunce::canonicalize(path).map(|canonical| plain(&canonical))
}

/// `\\?\UNC\servidor\recurso` → `\\servidor\recurso`. Cualquier otra ruta queda igual.
pub fn plain(path: &Path) -> PathBuf {
    let text = path.to_string_lossy();
    match text.strip_prefix(VERBATIM_UNC) {
        Some(rest) if survives_plain(rest) => PathBuf::from(format!(r"\\{rest}")),
        _ => path.to_path_buf(),
    }
}

/// ¿Significa lo mismo sin el prefijo? Windows recorta los puntos y espacios finales de cada nombre.
fn survives_plain(rest: &str) -> bool {
    let trims = rest.split('\\').any(|name| name.ends_with(['.', ' ']));
    !trims && rest.encode_utf16().count() + 2 <= MAX_PLAIN_LEN
}

/// URI `file:` de una ruta, sin codificar (igual que `pathToUri` del frontend). Una carpeta de red lleva el servidor
/// como anfitrión: `\\servidor\recurso` → `file://servidor/recurso`.
pub fn file_uri(path: &str) -> String {
    let clean = path.replace('\\', "/");
    if clean.starts_with("//") {
        format!("file:{clean}")
    } else if clean.starts_with('/') {
        format!("file://{clean}")
    } else {
        format!("file:///{clean}")
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    /// @spec RF-141
    #[test]
    fn quita_el_prefijo_literal_solo_de_las_rutas_de_red() {
        assert_eq!(plain(Path::new(r"\\?\UNC\srv\docs\libro")), PathBuf::from(r"\\srv\docs\libro"));
        assert_eq!(plain(Path::new(r"\\srv\docs\libro")), PathBuf::from(r"\\srv\docs\libro"));
        assert_eq!(plain(Path::new(r"D:\libro")), PathBuf::from(r"D:\libro"));
        assert_eq!(plain(Path::new("/home/ana/libro")), PathBuf::from("/home/ana/libro"));
    }

    /// @spec RF-141
    #[test]
    fn conserva_el_prefijo_si_sin_el_seria_otra_ruta() {
        let long = format!(r"\\?\UNC\srv\docs\{}", "a".repeat(260));
        for path in [long.as_str(), r"\\?\UNC\srv\docs\raro.\x", r"\\?\UNC\srv\docs\raro \x"] {
            assert_eq!(plain(Path::new(path)), PathBuf::from(path));
        }
    }

    /// @spec RF-141
    #[test]
    fn uri_de_cada_forma_de_ruta() {
        assert_eq!(file_uri(r"\\srv\docs\a.typ"), "file://srv/docs/a.typ");
        assert_eq!(file_uri(r"C:\docs\a.typ"), "file:///C:/docs/a.typ");
        assert_eq!(file_uri("/docs/a.typ"), "file:///docs/a.typ");
    }

    /// Una carpeta de red de verdad: el recurso administrativo de este mismo equipo, si se puede abrir.
    /// @spec RF-141
    #[cfg(windows)]
    #[test]
    fn abre_un_proyecto_en_una_carpeta_de_red_real() {
        let dir = tempfile::tempdir().unwrap();
        std::fs::create_dir(dir.path().join("cap")).unwrap();
        std::fs::write(dir.path().join("main.typ"), "#include \"cap/uno.typ\"").unwrap();
        std::fs::write(dir.path().join("cap/uno.typ"), "= Uno").unwrap();
        let local = canonicalize(dir.path()).unwrap().to_string_lossy().to_string();
        let network = format!(r"\\127.0.0.1\{}${}", &local[..1], &local[2..]);
        if !Path::new(&network).is_dir() {
            eprintln!("sin recurso administrativo: no se comprueba {network}");
            return;
        }
        let project = crate::project::open_project(network.clone()).unwrap();
        assert!(project.root.eq_ignore_ascii_case(&network), "{}", project.root);
        assert_eq!(project.entrypoint.as_deref(), Some("main.typ"));
        // La vista previa compila, también lo que está en otra carpeta del proyecto.
        let world = crate::engine::world::EngineWorld::new(Path::new(&project.root), &Path::new(&project.root).join("main.typ")).unwrap();
        assert!(typst::compile::<typst_layout::PagedDocument>(&*world).output.is_ok());
        // Lo que se escribe o se mueve sigue confinado a esa raíz.
        let root = PathBuf::from(&project.root);
        assert!(crate::commands::fs_ops::ensure_inside(&root, &root.join("nuevo.typ")).is_ok());
        assert!(crate::commands::fs_ops::ensure_inside(&root, root.parent().unwrap()).is_err());
    }
}
