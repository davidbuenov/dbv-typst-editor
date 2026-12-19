// =============================================================================
// DBV Typst Editor — Tests del foco del teclado en los diálogos
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// CANÓNICO: se lleva a cada app con `scripts/sync-ai.mjs`.
//
// @spec RF-137

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

new Function('globalThis', readFileSync(resolve(process.cwd(), 'src/a11y/dialogFocus.js'), 'utf8'))(globalThis);

const $ = (selector) => document.querySelector(selector);
const tick = () => new Promise((done) => setTimeout(done, 0));
const onEscape = vi.fn();
let stop;

beforeEach(() => {
  document.body.innerHTML = `
    <button id="opener">Abrir</button>
    <div id="overlay" class="modal-overlay hidden"><div class="modal-card">
      <button id="first">A</button><div class="hidden"><button id="unseen">B</button></div><button id="last">C</button>
    </div></div>`;
  stop = globalThis.DBVDialogFocus.manage($('#overlay'), { onEscape });
});
afterEach(() => stop());

async function open() {
  $('#opener').focus();
  $('#overlay').classList.remove('hidden');
  await tick();
}

function press(key, shiftKey = false) {
  const event = new KeyboardEvent('keydown', { key, shiftKey, bubbles: true, cancelable: true });
  document.activeElement.dispatchEvent(event);
  return event.defaultPrevented;
}

describe('foco en los diálogos', () => {
  it('al abrir, entra en el diálogo; al cerrar, vuelve al botón que lo abrió', async () => {
    await open();
    expect($('.modal-card').contains(document.activeElement)).toBe(true);
    $('#first').focus();
    $('#overlay').classList.add('hidden');
    await tick();
    expect(document.activeElement).toBe($('#opener'));
  });

  it('si el diálogo ya ha enfocado un botón suyo, no se lo quita', async () => {
    $('#opener').focus();
    $('#overlay').classList.remove('hidden');
    $('#last').focus();
    await tick();
    expect(document.activeElement).toBe($('#last'));
  });

  it('con Tab no se sale del diálogo ni se llega a lo oculto', async () => {
    await open();
    $('#last').focus();
    expect(press('Tab')).toBe(true);
    expect(document.activeElement).toBe($('#first'));
    expect(press('Tab', true)).toBe(true);
    expect(document.activeElement).toBe($('#last'));
    $('#first').focus();
    expect(press('Tab')).toBe(false);
  });

  it('Escape avisa a la app para que lo cierre', async () => {
    await open();
    press('Escape');
    expect(onEscape).toHaveBeenCalledTimes(1);
  });
});
