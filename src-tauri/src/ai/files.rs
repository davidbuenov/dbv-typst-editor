// =============================================================================
// DBV Typst Editor — Qué ficheros y carpetas del proyecto vigila la IA
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Lo propio de esta app que necesita `acp.rs`, que es canónico (lo copia
// `sync-ai.mjs` de dbv-tauri-starter). En el starter este fichero lleva también
// los comandos que leen y escriben documentos; aquí eso ya lo hacen `commands/`
// y `project.rs`.

use std::path::Path;

/// Extensiones que nunca son texto: no entran en el punto de restauración.
/// Es una lista de EXCLUSIÓN porque un proyecto de Typst lleva texto de muchos
/// tipos (`.typ`, `.bib`, `.csv`, `.yml`, `.csl`, código…) y un cambio del agente
/// en cualquiera de ellos se tiene que poder ver y deshacer. Un binario que no esté
/// aquí tampoco molesta: `acp.rs` lo reconoce por su contenido.
const BINARY_EXTENSIONS: [&str; 24] = [
    "png", "jpg", "jpeg", "gif", "webp", "bmp", "ico", "tif", "tiff", "pdf", "ttf", "otf", "ttc", "woff", "woff2", "zip", "gz", "7z", "dbvt", "wasm", "docx",
    "xlsx", "pptx", "mp4",
];

/// ¿Puede ser un documento de texto, por su extensión?
pub fn is_text_document(path: &Path) -> bool {
    let extension = path.extension().and_then(|e| e.to_str()).map(str::to_ascii_lowercase);
    !extension.is_some_and(|e| BINARY_EXTENSIONS.contains(&e.as_str()))
}

/// Carpetas que no se recorren: ocultas (`.git`…) y de dependencias o compilación.
pub fn is_skipped_dir(name: &str) -> bool {
    name.starts_with('.') || matches!(name, "node_modules" | "target" | "dist" | "build")
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn vigila_todo_el_texto_de_un_proyecto_de_typst_y_no_los_binarios() {
        for name in ["main.typ", "refs.bib", "datos.csv", "estilo.csl", "notas.md", "figura.svg", "Makefile"] {
            assert!(is_text_document(Path::new(name)), "{name}");
        }
        for name in ["foto.PNG", "salida.pdf", "fonts/Inter.ttf", "libro.dbvt"] {
            assert!(!is_text_document(Path::new(name)), "{name}");
        }
    }

    #[test]
    fn no_recorre_carpetas_ocultas_ni_de_dependencias() {
        assert!(is_skipped_dir(".git") && is_skipped_dir("node_modules"));
        assert!(!is_skipped_dir("capitulos"));
    }
}
