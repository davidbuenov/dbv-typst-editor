// =============================================================================
// DBV Typst Editor — Preparación común de los tests del frontend
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Los tests canónicos de la IA (los copia `sync-ai.mjs` de dbv-tauri-starter)
// cambian de idioma con `window.DBV_I18N`, que en esta app no existe: aquí el
// i18n es un módulo. Este puente los deja pasar sin editarlos.

import { setLanguage } from './src/i18n/i18n.js';

window.DBV_I18N = { setLang: setLanguage };
