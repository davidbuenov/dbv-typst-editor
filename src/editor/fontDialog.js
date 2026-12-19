// =============================================================================
// DBV Typst Editor — Diálogo «Fuente del editor…» (RF-130)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// @spec RF-130

import { getPref, setPref } from '../app/prefs.js';
import { t } from '../i18n/i18n.js';
import { cssFontFamily } from './editorFont.js';

/** Lo que se confunde con una mala fuente: ligaduras, cero y o, uno, i y ele. */
const SAMPLE = '<= => != 0O 1lI';

/**
 * Familias que se enseñan: las que contienen `query`, primero las de ancho fijo.
 * @param {Array<{name: string, monospace: boolean}>} fonts
 */
export function filterFonts(fonts, query) {
  const needle = query.trim().toLowerCase();
  return fonts
    .filter((font) => font.name.toLowerCase().includes(needle))
    .sort((a, b) => Number(b.monospace) - Number(a.monospace) || a.name.localeCompare(b.name));
}

/**
 * @param {object} deps
 * @param {HTMLElement} deps.bodyEl
 * @param {() => Promise<{ok: boolean, value?: Array<{name: string, monospace: boolean}>, error?: {message: string}}>} deps.listFonts
 */
export function createFontDialog({ bodyEl, listFonts }) {
  /** @type {null | Array<{name: string, monospace: boolean}>} */
  let fonts = null;
  let error = '';
  let query = '';

  const node = (tag, className, text = '') => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  };

  function optionFor(name, label, monospace) {
    const option = node('button', 'font-option');
    option.type = 'button';
    option.dataset.font = name;
    option.setAttribute('aria-pressed', String(getPref('editorFont') === name));
    const sample = node('span', 'font-option__sample', SAMPLE);
    sample.setAttribute('aria-hidden', 'true');
    sample.style.fontFamily = cssFontFamily(name) || 'var(--font-mono)';
    option.append(node('span', 'font-option__name', label));
    if (!monospace) option.append(node('span', 'font-option__kind', t('font.proportional')));
    option.append(sample);
    option.addEventListener('click', () => {
      setPref('editorFont', name);
      for (const other of bodyEl.querySelectorAll('.font-option')) other.setAttribute('aria-pressed', String(other === option));
    });
    return option;
  }

  function renderList(listEl, statusEl) {
    const shown = filterFonts(fonts ?? [], query);
    const options = shown.map((font) => optionFor(font.name, font.name, font.monospace));
    if (!query.trim()) options.unshift(optionFor('', t('font.default'), true));
    listEl.replaceChildren(...options);
    const chosen = getPref('editorFont');
    const missing = fonts !== null && chosen !== '' && !fonts.some((font) => font.name === chosen);
    if (error) statusEl.textContent = `${t('font.error')} — ${error}`;
    else if (fonts === null) statusEl.textContent = t('font.loading');
    else if (missing) statusEl.textContent = t('font.missing').replace('{font}', chosen);
    else statusEl.textContent = t('font.count').replace('{count}', String(shown.length));
  }

  function render() {
    const search = node('input', 'font-dialog__search');
    search.type = 'search';
    search.value = query;
    search.placeholder = t('font.search');
    search.setAttribute('aria-label', t('font.search'));
    const status = node('p', 'font-dialog__status');
    status.setAttribute('role', 'status');
    const list = node('div', 'font-dialog__list');
    search.addEventListener('input', () => {
      query = search.value;
      renderList(list, status);
    });
    bodyEl.replaceChildren(node('p', 'font-dialog__hint', t('font.hint')), search, status, list);
    renderList(list, status);
  }

  /** Se vuelve a pedir la lista cada vez: se puede instalar una fuente con la aplicación abierta. */
  async function open() {
    query = '';
    error = '';
    render();
    bodyEl.querySelector('input')?.focus();
    const result = await listFonts();
    if (result.ok) fonts = result.value;
    else error = result.error.message;
    renderList(bodyEl.querySelector('.font-dialog__list'), bodyEl.querySelector('.font-dialog__status'));
  }

  return { open, render };
}
