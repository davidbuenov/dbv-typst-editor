// =============================================================================
// DBV Typst Editor — Diálogos accesibles con el teclado
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// RF-137. `dialogFocus.js` (canónico del starter) mete el foco al abrir, lo retiene
// y lo devuelve. Aquí se aplica a los diálogos de esta app y se cubre lo que es solo
// suyo: casi todos se abren desde un menú que ya se ha cerrado, o desde otro diálogo,
// y a un control oculto no se le puede devolver el foco.
//
// @spec RF-137

import './dialogFocus.js';

const isShown = (node) => Boolean(node?.isConnected) && !node.closest('.hidden, [hidden]') && !node.disabled;

/** A dónde vuelve el foco: al control que abrió o, si está en un menú cerrado, al botón del menú. */
export function focusTargetFor(opener) {
  if (isShown(opener)) return opener;
  const menuButton = opener?.closest?.('.header-menu')?.querySelector('[aria-haspopup]');
  return isShown(menuButton) ? menuButton : null;
}

/** Da nombre al diálogo con su propio título visible, si no lo tiene ya. */
export function nameFromTitle(dialogEl, titleEl) {
  if (!titleEl || dialogEl.hasAttribute('aria-label') || dialogEl.hasAttribute('aria-labelledby')) return;
  if (!titleEl.id) titleEl.id = `${dialogEl.id}-title`;
  dialogEl.setAttribute('aria-labelledby', titleEl.id);
}

/**
 * Nombre accesible de un control cuyo texto visible es una abreviatura («H1», «Cite»):
 * quien maneja el equipo con la voz dice lo que ve, así que el nombre empieza por ello (WCAG 2.5.3,
 * que no cuenta lo que va entre paréntesis).
 */
export function labelWithText(label, text) {
  const visible = (text ?? '').trim();
  const isWord = [...visible].length > 1 && /[\p{L}\p{N}]/u.test(visible);
  // Palabra entera: «Bib» no está dicho en «Bibliografía».
  const included = label.toLowerCase().split(/[^\p{L}\p{N}]+/u).includes(visible.toLowerCase());
  return isWord && !included ? `${visible}: ${label}` : label;
}

/**
 * Pone en regla todos los `.modal` de la página.
 * @param {Document} [root]
 * @param {Record<string, () => void>} [escapes] Qué hace Escape en los que no lo atienden ya por su cuenta.
 * @returns {() => void} Deja de gestionarlos.
 */
export function manageDialogs(root = document, escapes = {}) {
  const modals = [...root.querySelectorAll('.modal')];
  let lastOutside = null;
  const onFocusIn = (event) => {
    if (!event.target.closest('.modal')) lastOutside = event.target;
  };
  const restore = () => {
    if (document.activeElement && document.activeElement !== document.body && isShown(document.activeElement)) return;
    if (modals.some((modal) => !modal.classList.contains('hidden'))) return;
    focusTargetFor(lastOutside)?.focus();
  };
  root.addEventListener('focusin', onFocusIn);
  const stops = modals.map((modal) => {
    nameFromTitle(modal, modal.querySelector('.modal__title'));
    const stop = globalThis.DBVDialogFocus.manage(modal, { card: '.modal__card', onEscape: escapes[modal.id] });
    // Después de `manage`, para que su intento de devolver el foco vaya primero.
    const observer = new MutationObserver(restore);
    observer.observe(modal, { attributes: true, attributeFilter: ['class'] });
    return () => {
      stop();
      observer.disconnect();
    };
  });
  return () => {
    root.removeEventListener('focusin', onFocusIn);
    for (const stop of stops) stop();
  };
}
