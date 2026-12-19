// =============================================================================
// DBV Typst Editor — Tests de la fuente del editor (RF-130)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
import { describe, expect, it } from 'vitest';
import { applyEditorFont, cssFontFamily } from './editorFont.js';

describe('fuente del editor (@spec RF-130)', () => {
  it('pone la familia entre comillas, con la pila de siempre de respaldo', () => {
    expect(cssFontFamily('Cascadia Mono')).toBe('"Cascadia Mono", var(--font-mono)');
    expect(cssFontFamily('')).toBe('');
  });

  it('un nombre no puede salirse de la cadena CSS', () => {
    expect(cssFontFamily('x"; } body { display: none')).toBe('"x\\"; } body { display: none", var(--font-mono)');
    expect(cssFontFamily('x\\')).toBe('"x\\\\", var(--font-mono)');
    expect(cssFontFamily('a\nb')).toBe('');
    expect(cssFontFamily('a'.repeat(101))).toBe('');
  });

  it('la fuente va al editor y las ligaduras a todo el documento', () => {
    const rootEl = document.createElement('div');
    const hostEl = document.createElement('div');
    applyEditorFont({ rootEl, hostEl, family: 'Fira Code', ligatures: true });
    expect(rootEl.style.getPropertyValue('--code-ligatures')).toBe('normal');
    expect(rootEl.style.getPropertyValue('--editor-font-family')).toBe('');
    expect(hostEl.style.getPropertyValue('--editor-font-family')).toContain('"Fira Code"');

    applyEditorFont({ rootEl, hostEl, family: '', ligatures: false });
    expect(rootEl.style.getPropertyValue('--code-ligatures')).toBe('none');
    expect(hostEl.style.getPropertyValue('--editor-font-family')).toBe('');
  });
});
