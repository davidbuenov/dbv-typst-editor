// =============================================================================
// DBV Typst Editor — Foco del teclado en los diálogos
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// CANÓNICO: se cambia en dbv-tauri-starter y se lleva a cada app con `scripts/sync-ai.mjs`.
//
// Los diálogos de una app se abren y cierran en muchos sitios quitando o poniendo una clase. En lugar de repetir la
// gestión del foco en cada uno, aquí se vigila esa clase: al abrir, el foco entra; con Tab no sale; al cerrar,
// vuelve al control que lo abrió (WCAG 2.4.3 y 2.1.2).
//
// Uso: `document.querySelectorAll('.modal-overlay').forEach((overlay) => DBVDialogFocus.manage(overlay))`.
// Script clásico (IIFE) que deja su API en `globalThis.DBVDialogFocus`; con un empaquetador basta con importarlo.
(function (root) {
  'use strict';

  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

  /** Controles a los que se llega con Tab, sin los que están dentro de algo oculto. */
  function focusables(card, hiddenClass) {
    return Array.from(card.querySelectorAll(FOCUSABLE)).filter(function (node) {
      return !node.closest('.' + hiddenClass + ', [hidden]');
    });
  }

  /**
   * Gestiona el foco de un diálogo. Devuelve la función que deja de vigilarlo.
   * @param {HTMLElement} overlay El elemento que lleva `hiddenClass` mientras el diálogo está cerrado.
   * @param {{card?: string, hiddenClass?: string, onEscape?: () => void}} [options]
   */
  function manage(overlay, options) {
    var settings = options || {};
    var hiddenClass = settings.hiddenClass || 'hidden';
    var card = overlay.querySelector(settings.card || '.modal-card');
    var opener = null;
    var isOpen = function () { return !overlay.classList.contains(hiddenClass); };
    var wasOpen = isOpen();
    card.tabIndex = -1;

    function onOpen() {
      // Con un diálogo que enfoca por su cuenta (una confirmación) el foco ya está dentro: no se mueve.
      if (!card.contains(document.activeElement)) card.focus();
    }

    function onClose() {
      var inside = card.contains(document.activeElement) || document.activeElement === document.body;
      if (inside && opener && opener.isConnected) opener.focus();
      opener = null;
    }

    // El último control enfocado fuera del diálogo es el que lo abre.
    function onFocusIn(event) {
      if (!isOpen() && !overlay.contains(event.target)) opener = event.target;
    }

    function onKeydown(event) {
      if (event.key === 'Escape' && settings.onEscape) {
        event.stopPropagation();
        settings.onEscape();
      }
      if (event.key !== 'Tab') return;
      var nodes = focusables(card, hiddenClass);
      var edge = event.shiftKey ? nodes[0] : nodes[nodes.length - 1];
      var atEdge = document.activeElement === edge || (event.shiftKey && document.activeElement === card);
      if (nodes.length > 0 && !atEdge) return;
      event.preventDefault();
      var next = event.shiftKey ? nodes[nodes.length - 1] : nodes[0];
      if (next) next.focus();
    }

    var observer = new MutationObserver(function () {
      var open = isOpen();
      if (open === wasOpen) return;
      wasOpen = open;
      if (open) onOpen();
      else onClose();
    });

    observer.observe(overlay, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('focusin', onFocusIn);
    overlay.addEventListener('keydown', onKeydown);
    return function () {
      observer.disconnect();
      document.removeEventListener('focusin', onFocusIn);
      overlay.removeEventListener('keydown', onKeydown);
    };
  }

  root.DBVDialogFocus = { manage: manage };
})(globalThis);
