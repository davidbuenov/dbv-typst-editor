// =============================================================================
// DBV Typst Editor — Factoría de paneles flotantes y modales
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Portado de dbv-md-reader/src/app.js:1058-1088 (ARCHITECTURE.md §3 fila 13),
// adaptado de IIFE + `var` a módulo ESM. La semántica es la misma: un único
// mecanismo de apertura/cierre para TODO panel flotante o modal de la app.

import { nameFromTitle } from '../a11y/dialogs.js';
import { t } from '../i18n/i18n.js';
import { openHelpSection } from '../help/helpTrigger.js';
import { makeDraggable } from './draggablePanel.js';

/** @type {Array<() => void>} Cierres registrados, para "cerrar todo" (p. ej. Escape). */
const panelClosers = [];

/** Banda z-index reservada a paneles flotantes (`.toast` = 20, `.modal` = 30). */
const FLOATING_Z_MIN = 11;
const FLOATING_Z_MAX = 19;
const FLOATING_Z_CAPACITY = FLOATING_Z_MAX - FLOATING_Z_MIN + 1;

/** @type {HTMLElement[]} Paneles abiertos actualmente, en orden ascendente de apilamiento. */
const openFloatingPanels = [];

/** @type {Map<string, Array<{ panelEl: HTMLElement, close: () => void }>>} */
const exclusiveGroups = new Map();

const isTargetWithin = (container, target) =>
  Boolean(container && target && (container === target || (target instanceof Node && container.contains(target))));

function syncFloatingZIndices() {
  const overflow = Math.max(0, openFloatingPanels.length - FLOATING_Z_CAPACITY);
  for (let i = 0; i < openFloatingPanels.length; i++) {
    const slot = Math.max(0, i - overflow);
    openFloatingPanels[i].style.zIndex = String(FLOATING_Z_MIN + slot);
  }
}

function bringToFront(panelEl) {
  if (!panelEl || panelEl.classList.contains('modal')) return;
  const idx = openFloatingPanels.indexOf(panelEl);
  if (idx !== -1) openFloatingPanels.splice(idx, 1);
  openFloatingPanels.push(panelEl);
  syncFloatingZIndices();
}

function removeFromFloatingOrder(panelEl) {
  const idx = openFloatingPanels.indexOf(panelEl);
  if (idx !== -1) openFloatingPanels.splice(idx, 1);
  panelEl.style.removeProperty('z-index');
  syncFloatingZIndices();
}

/** Cabeceras que ya existían en el HTML antes de que esto fuera automático. */
const HEADER_SELECTOR = '.panel__header, .git-popover__header, .terminal__header, .python__header';

/**
 * Garantiza que un panel de tipo diálogo se pueda cerrar y mover.
 *
 * Petición explícita del usuario (2026-09-11): "haz que todas las ventanas
 * puedan cerrarse y moverse". Se resuelve aquí, en la factoría por la que
 * pasan TODOS los paneles, en vez de repetir cabecera y `makeDraggable` en
 * cada uno: así un panel nuevo lo hereda sin que nadie se acuerde de pedirlo,
 * que es justo como se coló la mitad de los que no lo tenían.
 *
 * Respeta lo que ya hubiera: si el panel trae cabecera propia, la usa como
 * asa; si esa cabecera ya trae botón de cierre, no añade otro.
 */
function ensurePanelChrome(panelEl, close) {
  let headerEl = panelEl.querySelector(HEADER_SELECTOR);
  let ownHeader = false;

  if (!headerEl) {
    headerEl = document.createElement('div');
    headerEl.className = 'panel__header';
    // El título que ya estuviera suelto en el panel pasa a la cabecera, para
    // que el asa de arrastre no quede como una franja vacía encima de él.
    const title = panelEl.querySelector(':scope > .floating-panel__title');
    if (title) headerEl.append(title);
    panelEl.prepend(headerEl);
    ownHeader = true;
  }

  // Grupo de botones a la derecha (ayuda + cierre): sin este contenedor, el
  // `justify-content: space-between` de `.panel__header` (pensado para
  // exactamente DOS hijos, título y cierre) dejaría el botón de ayuda
  // flotando en el centro de la cabecera en cuanto hubiera un tercer hijo.
  // Solo se crea en una cabecera propia — una que ya trajera la suya (caso
  // "no duplica el botón de cierre") sigue exactamente igual que antes.
  let actionsEl = headerEl.querySelector(':scope > .panel__header-actions');
  if (!actionsEl && ownHeader) {
    actionsEl = document.createElement('div');
    actionsEl.className = 'panel__header-actions';
    headerEl.append(actionsEl);
  }
  const actionsTarget = actionsEl ?? headerEl;

  // Botón "?" (RF-52): un panel declara a qué sección de Ayuda pertenece con
  // `data-help-section` en el propio elemento — opt-in, así que paneles que
  // no lo necesitan (citas, imágenes, símbolos...) no ganan uno de la nada.
  // Petición directa del usuario tras probar el asistente de DOT sin ninguna
  // ayuda visual de sintaxis: "si no sé DOT... lo tengo complicado".
  const helpSection = panelEl.dataset.helpSection;
  const hasHelp = headerEl.querySelector('[data-panel-help]');
  if (helpSection && !hasHelp) {
    const helpButton = document.createElement('button');
    helpButton.type = 'button';
    helpButton.className = 'icon-button icon-button--small';
    helpButton.dataset.panelHelp = '';
    helpButton.dataset.i18nTitle = 'action.help';
    helpButton.title = t('action.help');
    helpButton.setAttribute('aria-label', t('action.help'));
    helpButton.textContent = '?';
    helpButton.addEventListener('click', () => openHelpSection(helpSection));
    actionsTarget.append(helpButton);
  }

  const hasClose = headerEl.querySelector('[data-panel-close], [data-i18n-title="action.close"]');
  if (!hasClose) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-button icon-button--small';
    button.dataset.panelClose = '';
    // El `data-i18n-title` lo recoge el siguiente cambio de idioma, pero
    // `applyTranslations()` ya ha corrido cuando se cablean los paneles — de
    // ahí el título puesto también a mano, o el botón nacería sin tooltip.
    button.dataset.i18nTitle = 'action.close';
    button.title = t('action.close');
    button.setAttribute('aria-label', t('action.close'));
    button.textContent = '✕';
    button.addEventListener('click', close);
    actionsTarget.append(button);
  }

  // RF-137: el lector de pantalla anuncia el panel por su título visible.
  nameFromTitle(panelEl, panelEl.querySelector('.floating-panel__title'));
  makeDraggable(panelEl, headerEl);
}

function getMenuItems(menuEl) {
  return [...menuEl.querySelectorAll('[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], .menu-item')]
    .filter((item) => !item.disabled && !item.hidden && item.getAttribute('aria-disabled') !== 'true');
}

function ensureMenuKeyboardNavigation(panelEl, triggers, open, close) {
  panelEl.addEventListener('keydown', (event) => {
    if (panelEl.classList.contains('hidden')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
      triggers[0]?.focus?.();
      return;
    }
    const items = getMenuItems(panelEl);
    if (items.length === 0) return;
    const currentIndex = items.indexOf(document.activeElement);
    let nextIndex = -1;
    if (event.key === 'ArrowDown') nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % items.length;
    else if (event.key === 'ArrowUp') nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = items.length - 1;
    if (nextIndex === -1) return;
    event.preventDefault();
    items[nextIndex].focus();
  });

  panelEl.addEventListener('focusout', (event) => {
    if (panelEl.classList.contains('hidden') || !event.relatedTarget) return;
    const staysInsideMenu = isTargetWithin(panelEl, event.relatedTarget);
    const movesToTrigger = triggers.some((trigger) => isTargetWithin(trigger, event.relatedTarget));
    if (!staysInsideMenu && !movesToTrigger) close();
  });

  for (const trigger of triggers) {
    trigger.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowDown') return;
      event.preventDefault();
      if (panelEl.classList.contains('hidden')) open();
      getMenuItems(panelEl)[0]?.focus();
    });
  }
}

/**
 * Registra un panel y devuelve sus controles de apertura/cierre.
 *
 * @param {HTMLElement} panelEl Elemento del panel (usa la clase `hidden`).
 * @param {object} [opts]
 * @param {HTMLElement|HTMLElement[]} [opts.trigger] Botón(es) que lo abren.
 * @param {boolean} [opts.toggle] El trigger alterna abrir/cerrar.
 * @param {boolean} [opts.closeOnOutsideClick] Cierra al hacer clic fuera.
 * @param {string} [opts.exclusiveGroup] Grupo de menús/paneles mutuamente excluyentes.
 * @param {() => void} [opts.onOpen] Efecto al abrir (foco, carga de datos...).
 * @param {() => void} [opts.onClose] Efecto al cerrar.
 * @returns {{ open: () => void, close: () => void }}
 */
export function registerPanel(panelEl, opts = {}) {
  if (!(panelEl instanceof HTMLElement)) {
    throw new TypeError('registerPanel: panelEl debe ser un HTMLElement');
  }

  // `.filter(Boolean)` no es cosmético: `el('x')` devuelve `null` cuando el
  // botón ya no existe en el HTML, y sin filtrar el `addEventListener` de abajo
  // lanzaría durante el cableado inicial — no degradando este panel, sino
  // impidiendo que arranque la aplicación entera. Pasó a un paso de ocurrir al
  // retirar `#btn-launcher-universe` en RF-25.
  const triggers = opts.trigger ? [].concat(opts.trigger).filter(Boolean) : [];

  const setTriggersExpanded = (expanded) => {
    for (const trigger of triggers) {
      if (trigger.hasAttribute('aria-expanded')) trigger.setAttribute('aria-expanded', String(expanded));
    }
  };

  const close = () => {
    panelEl.classList.add('hidden');
    removeFromFloatingOrder(panelEl);
    setTriggersExpanded(false);
    opts.onClose?.();
  };

  const open = () => {
    if (opts.exclusiveGroup) {
      for (const entry of exclusiveGroups.get(opts.exclusiveGroup) ?? []) {
        if (entry.panelEl !== panelEl && !entry.panelEl.classList.contains('hidden')) entry.close();
      }
    }
    panelEl.classList.remove('hidden');
    setTriggersExpanded(true);
    bringToFront(panelEl);
    opts.onOpen?.();
  };

  if (opts.exclusiveGroup) {
    const group = exclusiveGroups.get(opts.exclusiveGroup) ?? [];
    group.push({ panelEl, close });
    exclusiveGroups.set(opts.exclusiveGroup, group);
  }

  for (const trigger of triggers) {
    trigger.addEventListener('click', () => {
      if (!opts.toggle) {
        open();
        return;
      }
      if (panelEl.classList.contains('hidden')) open();
      else close();
    });
  }

  panelEl.addEventListener('pointerdown', () => {
    if (!panelEl.classList.contains('hidden')) bringToFront(panelEl);
  });
  panelEl.addEventListener('focusin', () => {
    if (!panelEl.classList.contains('hidden')) bringToFront(panelEl);
  });

  if (opts.closeOnOutsideClick) {
    document.addEventListener('click', (event) => {
      const isOpen = !panelEl.classList.contains('hidden');
      const clickedInside = isTargetWithin(panelEl, event.target);
      const clickedTrigger = triggers.some((trigger) => isTargetWithin(trigger, event.target));
      if (isOpen && !clickedInside && !clickedTrigger) close();
    });
  }

  // Los menús desplegables (`role="menu"`) quedan fuera de cabecera a propósito,
  // pero ganan navegación por teclado (RF-118) y cierre al salir con Tab.
  const role = panelEl.getAttribute('role');
  if (role === 'dialog') ensurePanelChrome(panelEl, close);
  else if (role === 'menu') ensureMenuKeyboardNavigation(panelEl, triggers, open, close);

  panelClosers.push(close);
  return { open, close };
}

/** Cierra todos los paneles registrados (p. ej. al pulsar Escape). */
export function closeAllPanels() {
  for (const close of panelClosers) close();
}

/**
 * Posiciona un panel flotante justo debajo de `triggerEl`, recortando su
 * borde izquierdo para que no se salga de la ventana por la derecha.
 *
 * Extraído en /code-simplify de v0.7.0: `diagramEditor.js`, `equationEditor.js`,
 * `sequenceEditor.js` y `ganttEditor.js` habían llegado, cada uno por su
 * cuenta, al mismo cálculo de cuatro líneas dentro de su `openNear()` — un
 * único sitio en vez de cuatro copias que solo podrían desincronizarse si
 * un quinto editor necesitara el mismo ajuste (p. ej. un margen distinto).
 * @param {HTMLElement} panelEl
 * @param {HTMLElement} triggerEl
 * @param {{width?: number}} [opts] Ancho aproximado del panel — decide cuánto
 *   antes del borde derecho de la ventana empieza a recortarse la posición.
 */
export function positionPanelNear(panelEl, triggerEl, { width = 420 } = {}) {
  const rect = triggerEl.getBoundingClientRect();
  // RF-125: en macOS el menú Herramientas está en la barra del sistema y su botón,
  // oculto (`display: none`, rectángulo 0×0). Sin esto el editor se abriría en la
  // esquina superior izquierda, encima de la cabecera: se centra bajo ella.
  if (rect.width === 0 && rect.height === 0) {
    const header = document.querySelector('.app-header')?.getBoundingClientRect();
    panelEl.style.top = `${(header?.bottom ?? 0) + 6}px`;
    panelEl.style.left = `${Math.max(10, (window.innerWidth - width) / 2)}px`;
    panelEl.style.right = 'auto';
    panelEl.style.transform = 'none';
    return;
  }
  panelEl.style.top = `${rect.bottom + 6}px`;
  panelEl.style.left = `${Math.max(10, Math.min(window.innerWidth - width, rect.left))}px`;
  panelEl.style.right = 'auto';
  panelEl.style.transform = 'none';
}
