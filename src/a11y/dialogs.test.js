// =============================================================================
// DBV Typst Editor — Tests de los diálogos accesibles con el teclado
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// @spec RF-137

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { labelWithText, manageDialogs } from './dialogs.js';

const $ = (selector) => document.querySelector(selector);
const tick = () => new Promise((done) => setTimeout(done, 0));
const escape = vi.fn();
let stop;

beforeEach(() => {
  escape.mockClear();
  document.body.innerHTML = `
    <div class="header-menu"><button id="menu-button" aria-haspopup="menu">Archivo</button>
      <div id="menu"><button id="item">Nuevo…</button></div></div>
    <div id="one-dialog" class="modal hidden" role="dialog"><div class="modal__card"><h2 class="modal__title">Uno</h2><button id="in-one">A</button></div></div>
    <div id="two-dialog" class="modal hidden" role="dialog" aria-labelledby="own"><div class="modal__card"><h2 class="modal__title" id="own">Dos</h2><button id="in-two">B</button></div></div>`;
  stop = manageDialogs(document, { 'two-dialog': escape });
});
afterEach(() => stop());

describe('diálogos de la app (RF-137)', () => {
  it('cada diálogo se llama como su título', () => {
    expect($('#one-dialog').getAttribute('aria-labelledby')).toBe($('#one-dialog h2').id);
    expect($('#two-dialog').getAttribute('aria-labelledby')).toBe('own');
  });

  it('abierto desde un menú que se cierra, el foco vuelve al botón del menú', async () => {
    $('#item').focus();
    $('#menu').classList.add('hidden');
    $('#one-dialog').classList.remove('hidden');
    await tick();
    expect($('#one-dialog').contains(document.activeElement)).toBe(true);
    $('#one-dialog').classList.add('hidden');
    document.activeElement.blur();
    await tick();
    expect(document.activeElement).toBe($('#menu-button'));
  });

  it('de un diálogo a otro, el foco entra en el segundo y al final vuelve al principio', async () => {
    $('#menu-button').focus();
    $('#one-dialog').classList.remove('hidden');
    await tick();
    $('#in-one').focus();
    $('#one-dialog').classList.add('hidden');
    $('#two-dialog').classList.remove('hidden');
    await tick();
    expect($('#two-dialog').contains(document.activeElement)).toBe(true);
    $('#two-dialog').classList.add('hidden');
    document.activeElement.blur();
    await tick();
    expect(document.activeElement).toBe($('#menu-button'));
  });

  it('Escape hace lo que diga la app en cada diálogo', async () => {
    $('#two-dialog').classList.remove('hidden');
    await tick();
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(escape).toHaveBeenCalledTimes(1);
  });

  it('el nombre de un botón incluye la abreviatura que se ve (WCAG 2.5.3)', () => {
    expect(labelWithText('Cita', 'Cite')).toBe('Cite: Cita');
    expect(labelWithText('Link', 'Link')).toBe('Link');
    expect(labelWithText('Bibliografía', 'Bib')).toBe('Bib: Bibliografía');
    expect(labelWithText('Negrita', 'B')).toBe('Negrita');
    expect(labelWithText('Cerrar', '✕')).toBe('Cerrar');
  });
});
