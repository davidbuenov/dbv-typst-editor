// =============================================================================
// DBV Typst Editor — Orquestación de la aplicación Tauri
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Este fichero se limita a registrar plugins, estado y comandos. Toda la lógica
// vive en submódulos (ARCHITECTURE.md §7.4) — decisión consciente frente al
// monolito de DBV Markdown Reader.

pub mod ai;
pub mod archive;
pub mod assets;
pub mod bibliography;
pub mod chapters;
pub mod commands;
pub mod docs;
pub mod error;
pub mod history;
pub mod mcp;
pub mod mcp_bridge;
pub mod engine;
#[cfg(target_os = "macos")]
pub mod macos_menu;
// RF-125: descripción y saneado del menú nativo (la parte pura; pintarlo está en `macos_menu`).
pub mod native_menu;
pub mod paths;
pub mod platform;
pub mod project;
pub mod refs;
pub mod search;
pub mod snippets;
pub mod templates;
pub mod typst_engine;
pub mod universe;
pub mod universe_catalog;
pub mod watcher;

#[cfg(desktop)]
use tauri::{Emitter, Manager};

/// Arranca la aplicación. Invocado desde `main.rs`.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    platform::augment_path();
    let builder = tauri::Builder::default();

    // Instancia única (Beta) — mismo patrón que DBV Markdown Reader
    // (ARCHITECTURE.md, "solo desktop": el plugin no existe en móvil). Debe
    // registrarse ANTES que el resto de plugins, tal como exige su propia
    // documentación, para que la comprobación de instancia ya existente
    // ocurra antes de que arranque nada más. Un segundo lanzamiento (doble
    // clic en otro `.typ` con la app ya abierta) no crea un proceso nuevo:
    // enfoca la ventana existente y le pide abrir el documento nuevo.
    //
    // Esto cubre Windows y Linux. En macOS un segundo doble clic tampoco crea
    // proceso nuevo, pero la ruta no llega por `argv` sino por Apple Event
    // (`RunEvent::Opened`, más abajo).
    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_single_instance::init(|app, argv, cwd| {
        if let Some(window) = app.get_webview_window("main") {
            let _ = window.unminimize();
            let _ = window.set_focus();
        }
        // `cwd` es el directorio del terminal que lanzó la segunda ejecución:
        // sin él, `typs .` se resolvería contra el de la primera instancia.
        let argv = commands::startup::absolutize_arguments(argv, &cwd);
        if let Some(document) = commands::startup::first_document_argument(argv) {
            let _ = app.emit("open-document", document);
        }
    }));

    // Auto-actualización (Beta, ADR-ACTUALIZADOR-001). Solo escritorio: el
    // plugin no existe en móvil. `process` es lo que permite reiniciar la
    // aplicación después de instalar la versión nueva.
    #[cfg(desktop)]
    let builder = builder
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init());

    builder
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_dialog::init())
        .manage(watcher::WatcherState::default())
        .manage(typst_engine::compile::EngineState::default())
        // v0.9.0: motor de vista previa en proceso (viene apagado, ADR-MOTOR-002).
        .manage(engine::session::InProcEngine::default())
        .manage(commands::startup::PendingDocument::default())
        .manage(commands::tinymist::TinymistState::default())
        .manage(commands::universe_index::UniverseIndexState::default())
        .manage(docs::DocsState::default())
        .manage(ai::AiState::default())
        .manage(mcp_bridge::McpBridgeState::default())
        .manage(ai::acp::AcpState::default())
        .manage(native_menu::NativeMenuState::default())
        .setup(|app| {
            // Historial local (RF-73): en la carpeta de datos de la aplicación,
            // nunca dentro del proyecto.
            if let Ok(dir) = tauri::Manager::path(app).app_data_dir() {
                history::init(dir.join("history"));
            }
            // Menú nativo de macOS (Beta): Tauri v2 no trae uno por defecto en
            // esta plataforma, y sin él no hay Cmd+Q, Cmd+H ni el Edit del
            // sistema (NATIVE_DESKTOP_APPS.md §6.10). No es un plugin, por
            // eso se registra aquí y no arriba con `.plugin(...)`.
            #[cfg(target_os = "macos")]
            macos_menu::setup(app)?;
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            native_menu::set_native_menu,
            mcp::mcp_server_spec,
            mcp::mcp_launch_info,
            mcp_bridge::mcp_bridge_configure,
            mcp_bridge::mcp_state_reply,
            archive::export_project_archive,
            archive::import_project_archive,
            archive::pick_archive_dialog,
            assets::copy_asset_into_project,
            assets::save_pasted_image,
            assets::copy_font_into_project,
            assets::pick_image_dialog,
            assets::project_images,
            assets::supported_asset_extensions,
            bibliography::bibliography_entries,
            bibliography::bibliography_keys,
            bibliography::ai_bibliography,
            docs::ai_citation_styles,
            commands::app_info::app_info,
            ai::commands::ai_connections,
            ai::commands::ai_save_connection,
            ai::commands::ai_delete_connection,
            ai::commands::ai_set_preferences,
            ai::commands::ai_providers,
            ai::commands::ai_detect,
            ai::commands::ai_list_models,
            ai::commands::ai_list_agent_models,
            ai::commands::ai_model_info,
            ai::commands::ai_chat,
            ai::commands::ai_cancel,
            ai::commands::ai_check_proposal,
            ai::project_check::ai_check_project,
            ai::universe_search::ai_universe_search,
            ai::universe_search::ai_universe_refresh,
            ai::universe_search::ai_universe_check,
            ai::universe_search::ai_universe_info,
            ai::universe_packages::ai_universe_package_docs,
            ai::universe_packages::ai_universe_installed,
            ai::universe_packages::ai_universe_install,
            ai::render::ai_render_pages,
            ai::fonts::ai_font_offer,
            ai::fonts::ai_font_status,
            ai::fonts::ai_font_install,
            ai::fonts::ai_font_remove,
            ai::fonts::ai_list_fonts,
            commands::fonts::list_editor_fonts,
            commands::containing_folder::find_project_folder,
            ai::commands::ai_project_state_load,
            ai::commands::ai_project_state_save,
            ai::project_check::ai_release,
            ai::attachments::ai_read_attachment,
            ai::attachments::ai_save_clipboard_image,
            ai::acp::acp_start,
            ai::acp::acp_request,
            ai::acp::acp_notify,
            ai::acp::acp_respond,
            ai::acp::acp_stop,
            ai::acp::acp_snapshot,
            ai::acp::acp_changes,
            docs::docs_info,
            docs::docs_search,
            docs::docs_page,
            docs::docs_export_dir,
            commands::app_info::is_packaged_app,
            commands::app_info::open_external_url,
            commands::file_io::file_modified_ms,
            commands::file_io::file_fingerprint,
            commands::fs_ops::fs_create_file,
            commands::fs_ops::fs_create_dir,
            commands::fs_ops::fs_rename,
            commands::fs_ops::fs_move,
            commands::fs_ops::fs_duplicate,
            commands::fs_ops::fs_copy_into,
            commands::fs_ops::fs_trash,
            commands::fs_ops::fs_delete_permanently,
            commands::fs_ops::fs_revert_moves,
            refs::refs_plan,
            refs::refs_apply,
            search::search_project_cmd,
            snippets::snippets_global_path,
            snippets::snippets_ensure_global,
            snippets::snippets_project_files,
            snippets::snippets_ensure_project,
            snippets::snippets_keybindings_paths,
            snippets::snippets_pick_sublime,
            snippets::snippets_read_sublime,
            snippets::snippets_import_target,
            snippets::snippets_write_imported,
            chapters::chapter_folder,
            chapters::chapter_create,
            chapters::chapter_link,
            history::history_configure,
            history::history_snapshot,
            history::history_list,
            history::history_read,
            history::history_clear,
            engine::commands::engine_links,
            engine::commands::engine_search,
            engine::commands::engine_page_text,
            commands::app_info::open_document_link,
            commands::file_io::create_empty_document,
            commands::file_io::list_directory,
            commands::file_io::open_file_dialog,
            commands::file_io::open_folder_dialog,
            commands::file_io::pick_data_file_dialog,
            commands::file_io::pick_attachments_dialog,
            commands::file_io::read_file,
            commands::file_io::reveal_in_file_manager,
            commands::file_io::save_file_dialog,
            commands::file_io::write_file,
            commands::git::git_add,
            commands::git::git_clone,
            commands::git::git_commit,
            commands::git::git_pull,
            commands::git::git_push,
            commands::git::git_status,
            commands::python_runner::check_python_status,
            commands::python_runner::execute_python_script,
            commands::python_runner::setup_shared_python_env,
            commands::recent_projects::add_recent_project,
            commands::recent_projects::clear_recent_projects,
            commands::recent_projects::get_recent_projects,
            commands::recent_projects::remove_recent_project,
            commands::startup::startup_document,
            commands::tinymist::tinymist_send_notification,
            commands::tinymist::tinymist_send_request,
            commands::tinymist::tinymist_start,
            commands::tinymist::tinymist_status,
            commands::tinymist::tinymist_stop,
            commands::universe_index::fetch_universe_index,
            project::open_project,
            templates::create_project,
            templates::list_templates,
            universe::create_project_from_universe,
            universe::preview_universe_template,
            universe::open_universe_package_page,
            project::read_project_manifest,
            project::set_project_entrypoint,
            project::clear_project_entrypoint,
            typst_engine::compile::typst_cancel_preview,
            typst_engine::compile::typst_compile_preview,
            typst_engine::compile::typst_export_pdf,
            typst_engine::compile::typst_export_png,
            typst_engine::compile::typst_preview_page,
            engine::commands::engine_locate,
            engine::commands::engine_reveal,
            engine::commands::engine_diagnostics,
            engine::commands::engine_set_mode,
            engine::commands::engine_status,
            typst_engine::equation::typst_compile_equation,
            typst_engine::dot::typst_compile_dot,
            typst_engine::outline::typst_outline,
            typst_engine::sync::typst_sync_anchors,
            typst_engine::typst_run_raw,
            typst_engine::typst_version,
            watcher::unwatch_project,
            watcher::watch_project,
        ])
        .build(tauri::generate_context!())
        .expect("error al arrancar la aplicación DBV Typst Editor")
        // `build` + bucle propio en vez de `run(context)` porque es la única
        // forma de ver `RunEvent::Opened`: el evento con el que macOS —y solo
        // macOS— entrega el fichero que el usuario ha abierto desde Finder
        // (NATIVE_DESKTOP_APPS.md §8). Sin esto la app arranca sin documento.
        .run(|_app, _event| {
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { urls } = _event {
                if let Some(document) = commands::startup::first_document_url(urls) {
                    commands::startup::deliver(_app, document);
                }
            }
        });
}
