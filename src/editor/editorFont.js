// =============================================================================
// DBV Typst Editor — Fuente del editor y ligaduras (RF-130, Issue #6)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Las fuentes de programación funden `<=` en un solo signo parecido a «≤». En un
// editor eso confunde: se pinta algo distinto de lo que se ha escrito. Vienen
// desactivadas y se activan en Preferencias.
//
// La fuente elegida es solo la del editor: ni la interfaz ni el PDF cambian.
//
// @spec RF-130

/** Más largo que cualquier nombre de familia real. */
const MAX_FAMILY_LENGTH = 100;

/**
 * Valor CSS de `font-family` para una familia elegida, con la pila de siempre de
 * respaldo; `''` si no hay ninguna o el nombre no puede ser el de una fuente.
 *
 * El nombre es un dato (viene de `localStorage` y del sistema): va como cadena CSS
 * con `\\` y `"` escapados, así que `;`, `}` o unas comillas no salen de ella.
 * @param {string} family
 */
export function cssFontFamily(family) {
  const name = String(family ?? '').trim();
  // eslint-disable-next-line no-control-regex
  const valid = name !== '' && name.length <= MAX_FAMILY_LENGTH && !/[\u0000-\u001f\u007f]/.test(name);
  return valid ? `"${name.replace(/["\\]/g, '\\$&')}", var(--font-mono)` : '';
}

/**
 * Aplica las dos preferencias. Las ligaduras, en todo el documento (el mismo código
 * se ve también en las propuestas de la IA y en las diferencias); la fuente, solo en
 * el editor.
 * @param {{rootEl: HTMLElement, hostEl: HTMLElement, family: string, ligatures: boolean}} options
 */
export function applyEditorFont({ rootEl, hostEl, family, ligatures }) {
  rootEl.style.setProperty('--code-ligatures', ligatures ? 'normal' : 'none');
  const value = cssFontFamily(family);
  if (value) hostEl.style.setProperty('--editor-font-family', value);
  else hostEl.style.removeProperty('--editor-font-family');
}
