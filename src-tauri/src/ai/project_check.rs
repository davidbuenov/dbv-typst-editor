// =============================================================================
// DBV Typst Editor — Comandos de comprobación de propuestas con el compilador
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Vivían en `commands.rs`, que ahora es canónico (idéntico al de
// dbv-tauri-starter) y no puede llevar nada de Typst. La app usa ESTE y no el
// `ai_check_proposal` canónico: compila el documento activo, con el mundo de
// comprobación que se reutiliza entre propuestas.

use tauri::State;

use super::check::{check_with, CheckOutcome, FileContent};
use super::{AiError, AiState};

/// Errores y avisos que tendría el proyecto con `files` sustituidos (RF-93.3).
#[tauri::command]
pub async fn ai_check_project(state: State<'_, AiState>, root: String, main: String, files: Vec<FileContent>) -> Result<CheckOutcome, AiError> {
    // La compilación es pesada: fuera del hilo de la interfaz, con el mundo de
    // comprobación compartido (`Arc`).
    let worlds = state.checks.clone();
    tauri::async_runtime::spawn_blocking(move || check_with(&worlds, &root, &main, &files))
        .await
        .map_err(|error| AiError::Server(error.to_string()))?
}

/// Libera el mundo de comprobación (al cerrar el proyecto).
#[tauri::command]
pub fn ai_release(state: State<'_, AiState>) {
    state.checks.release();
}
