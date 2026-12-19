// =============================================================================
// DBV Typst Editor — Salir de la aplicación (RF-131)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// La ✕ de la ventana, Alt+F4, Archivo ▸ Salir y Ctrl+Q terminan aquí: no hay dos
// formas de decidir qué pasa con los cambios sin guardar.
//
// @spec RF-131

/**
 * @param {object} deps
 * @param {() => boolean} deps.hasUnsavedChanges
 * @param {() => Promise<boolean>} deps.confirmDiscardChanges Guarda o pregunta (RF-64.6, RF-79).
 * @param {() => Promise<void>} deps.destroyWindow
 * @returns {() => Promise<boolean>} Sale, salvo que se cancele.
 */
export function createQuit({ hasUnsavedChanges, confirmDiscardChanges, destroyWindow }) {
  // Pulsar Ctrl+Q con la pregunta abierta no debe abrir otra encima.
  let asking = false;

  return async function quit() {
    if (asking) return false;
    asking = true;
    let accepted = false;
    try {
      accepted = !hasUnsavedChanges() || (await confirmDiscardChanges());
      if (accepted) await destroyWindow();
    } finally {
      asking = false;
    }
    return accepted;
  };
}

/**
 * ¿Es `event` el atajo de salir? En macOS ⌘Q lo atiende el menú de la aplicación,
 * así que aquí no se mira `metaKey`. `AltGr+Q` escribe `@` en un teclado alemán:
 * con Alt no es este atajo.
 */
export const isQuitShortcut = (event) =>
  event.ctrlKey && !event.altKey && !event.metaKey && !event.shiftKey && event.key.toLowerCase() === 'q';
