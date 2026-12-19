// =============================================================================
// DBV Typst Editor — Tests de abrir desde el sistema (RF-140)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================

import { describe, expect, it } from 'vitest';
import { decideSystemOpen } from './systemOpen.js';

const ROOT = 'C:\\p\\tesis';
const FILE = 'C:\\p\\tesis\\cap\\01.typ';
const decide = (extra) => decideSystemOpen({ path: FILE, project: null, documentPath: null, known: null, openKnownAsFolder: true, ...extra });
const folder = { root: ROOT, isSingleFile: false };

describe('abrir desde el sistema (@spec RF-140)', () => {
  it('un fichero de un proyecto conocido abre su carpeta', () => {
    expect(decide({ known: ROOT })).toEqual({ action: 'folder', path: FILE, folder: ROOT });
  });

  it('con la preferencia apagada, o sin proyecto conocido, se abre suelto', () => {
    expect(decide({ known: ROOT, openKnownAsFolder: false }).action).toBe('open');
    expect(decide().action).toBe('open');
  });

  it('un fichero del proyecto abierto es una pestaña, también con otras mayúsculas y separadores', () => {
    expect(decide({ project: folder })).toEqual({ action: 'tab', path: FILE });
    expect(decide({ project: folder, path: 'c:/P/Tesis/cap/01.typ' })).toEqual({ action: 'tab', path: FILE });
    // Aunque la preferencia esté apagada: no hay que cerrar nada.
    expect(decide({ project: folder, openKnownAsFolder: false }).action).toBe('tab');
  });

  it('una carpeta hermana con el mismo principio de nombre no es el proyecto abierto', () => {
    expect(decide({ project: folder, path: 'C:\\p\\tesis2\\a.typ' }).action).toBe('open');
  });

  it('el documento suelto que ya está abierto no se vuelve a abrir', () => {
    const single = { root: 'C:\\p\\tesis\\cap', isSingleFile: true };
    expect(decide({ project: single, documentPath: FILE })).toEqual({ action: 'tab', path: FILE });
    expect(decide({ project: single, documentPath: 'C:\\p\\tesis\\cap\\02.typ' }).action).toBe('open');
  });

  it('una carpeta se abre como carpeta', () => {
    expect(decide({ path: ROOT, project: folder })).toEqual({ action: 'open', path: ROOT });
  });
});
