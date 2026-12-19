// =============================================================================
// DBV Typst Editor — Fuentes del sistema para el editor (RF-130)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// No sirve `ai::fonts::list_families`: incluye las fuentes incrustadas en Typst y
// las de `fonts/` del proyecto, que el WebView no puede usar.
//
// @spec RF-130

use std::collections::BTreeMap;

use serde::Serialize;

use crate::error::AppError;

/// Una familia instalada en el sistema.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct EditorFont {
    pub name: String,
    pub monospace: bool,
}

/// Junta las variantes de cada familia, sin distinguir mayúsculas. Es de ancho fijo
/// si lo es alguna: hay familias en las que solo la normal lleva el indicador.
fn group_families(faces: impl IntoIterator<Item = (String, bool)>) -> Vec<EditorFont> {
    let mut families: BTreeMap<String, EditorFont> = BTreeMap::new();
    for (name, monospace) in faces {
        // macOS marca con un punto las familias internas del sistema.
        if name.trim().is_empty() || name.starts_with('.') {
            continue;
        }
        families
            .entry(name.to_lowercase())
            .and_modify(|font| font.monospace |= monospace)
            .or_insert(EditorFont { name, monospace });
    }
    families.into_values().collect()
}

/// Familias instaladas en el sistema. Lee todas las fuentes: va en un hilo aparte.
#[tauri::command]
pub async fn list_editor_fonts() -> Result<Vec<EditorFont>, AppError> {
    tauri::async_runtime::spawn_blocking(|| {
        group_families(typst_kit::fonts::system().map(|(_, info)| {
            let monospace = info.flags.contains(typst::text::FontFlags::MONOSPACE);
            (info.family.to_string(), monospace)
        }))
    })
    .await
    .map_err(|error| AppError::Io(error.to_string()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn junta_las_variantes_y_quita_las_internas() {
        let faces = [("Consolas", true), ("consolas", false), ("Arial", false), (".SF NS", false), (" ", true)];
        let fonts = group_families(faces.map(|(name, mono)| (name.to_string(), mono)));
        let expected = [("Arial", false), ("Consolas", true)];
        assert_eq!(fonts, expected.map(|(name, monospace)| EditorFont { name: name.into(), monospace }));
    }
}
