// =============================================================================
// DBV Typst Editor — Tests del diálogo de fuente del editor (RF-130)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
import { beforeEach, describe, expect, it } from 'vitest';
import { getPref, reloadPrefsForTests, setPref } from '../app/prefs.js';
import { createFontDialog, filterFonts } from './fontDialog.js';

const FONTS = [
  { name: 'Arial', monospace: false },
  { name: 'Consolas', monospace: true },
  { name: 'Cascadia Code', monospace: true },
];

describe('diálogo de fuente del editor (@spec RF-130)', () => {
  let bodyEl;
  beforeEach(() => {
    localStorage.clear();
    reloadPrefsForTests();
    bodyEl = document.createElement('div');
  });
  const names = () => [...bodyEl.querySelectorAll('.font-option')].map((option) => option.dataset.font);

  it('las de ancho fijo van primero y la búsqueda no distingue mayúsculas', () => {
    expect(filterFonts(FONTS, '').map((font) => font.name)).toEqual(['Cascadia Code', 'Consolas', 'Arial']);
    expect(filterFonts(FONTS, 'CONS').map((font) => font.name)).toEqual(['Consolas']);
  });

  it('elegir una fuente la guarda y la marca; la predeterminada vuelve a vaciarla', async () => {
    await createFontDialog({ bodyEl, listFonts: async () => ({ ok: true, value: FONTS }) }).open();
    expect(names()).toEqual(['', 'Cascadia Code', 'Consolas', 'Arial']);
    bodyEl.querySelector('[data-font="Consolas"]').click();
    expect(getPref('editorFont')).toBe('Consolas');
    expect([...bodyEl.querySelectorAll('[aria-pressed="true"]')].map((option) => option.dataset.font)).toEqual(['Consolas']);
    bodyEl.querySelector('[data-font=""]').click();
    expect(getPref('editorFont')).toBe('');
  });

  it('avisa si la fuente guardada ya no está instalada', async () => {
    setPref('editorFont', 'Fuente Borrada');
    await createFontDialog({ bodyEl, listFonts: async () => ({ ok: true, value: FONTS }) }).open();
    expect(bodyEl.querySelector('[role="status"]').textContent).toContain('Fuente Borrada');
  });

  it('si no se puede leer la lista, lo dice y deja la predeterminada', async () => {
    await createFontDialog({ bodyEl, listFonts: async () => ({ ok: false, error: { message: 'sin acceso' } }) }).open();
    expect(bodyEl.querySelector('[role="status"]').textContent).toContain('sin acceso');
    expect(names()).toEqual(['']);
  });
});
