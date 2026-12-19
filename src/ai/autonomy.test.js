// =============================================================================
// DBV Typst Editor — Tests del nivel de autonomía
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// @spec RF-132

import { describe, expect, it } from 'vitest';
import { AUTONOMY_LEVELS, autonomyDecision, autoPermission, classifyRequest, DEFAULT_AUTONOMY, loadAutonomy, offeredTools, requiredMode, saveAutonomy } from './autonomy.js';

const ROOT = '/proyecto/';
const toRelative = (path) => (path.startsWith(ROOT) ? path.slice(ROOT.length) : null);
const OPTIONS = [
  { optionId: 'siempre', kind: 'allow_always' },
  { optionId: 'una', kind: 'allow_once' },
  { optionId: 'no', kind: 'reject_once' },
];
const request = (toolCall) => ({ toolCall, options: OPTIONS });
const read = request({ kind: 'read', locations: [{ path: `${ROOT}a.md` }] });
const edit = request({ kind: 'edit', content: [{ type: 'diff', path: `${ROOT}a.md`, oldText: 'a', newText: 'b' }] });
const run = request({ kind: 'execute', rawInput: { command: 'rm -rf .' } });
const decide = (params, level, extra = {}) => autoPermission(params, { level, toRelative, ...extra });

describe('nivel de autonomía', () => {
  it('cada nivel pregunta, concede o rechaza lo suyo', () => {
    const outcome = (params, level) => {
      const result = decide(params, level);
      return result === null ? 'ask' : result.denied ? 'deny' : 'run';
    };
    const table = Object.fromEntries(AUTONOMY_LEVELS.map((level) => [level, [read, edit, run].map((params) => outcome(params, level))]));
    expect(table).toEqual({
      ask: ['ask', 'ask', 'ask'],
      read: ['run', 'deny', 'deny'],
      edit: ['run', 'ask', 'ask'],
      auto: ['run', 'run', 'ask'],
      full: ['run', 'run', 'run'],
    });
  });

  it('concede una vez, nunca «siempre»', () => {
    expect(decide(edit, 'full')).toEqual({ optionId: 'una', denied: false });
    expect(autoPermission({ ...edit, options: [OPTIONS[0]] }, { level: 'full', toRelative })).toBeNull();
  });

  it('nada de fuera del proyecto se concede solo, ni en Total', () => {
    for (const kind of ['read', 'edit']) expect(decide(request({ kind, locations: [{ path: '/etc/passwd' }] }), 'full')).toBeNull();
    const mixed = request({ kind: 'edit', locations: [{ path: `${ROOT}a.md` }, { path: '/etc/passwd' }] });
    expect(decide(mixed, 'full')).toBeNull();
  });

  it('un documento con cambios sin guardar se pregunta siempre', () => {
    expect(decide(edit, 'full', { isDirty: (path) => path === 'a.md' })).toBeNull();
    expect(decide(read, 'edit', { isDirty: () => true })).not.toBeNull();
  });

  it('lo que no se reconoce cuenta como ejecutar', () => {
    const kinds = [{}, { kind: 'read' }, { kind: 'delete', locations: [{ path: `${ROOT}a.md` }] }, { kind: 'fetch' },
      { kind: 'read', locations: [{ path: `${ROOT}a.md` }], rawInput: { command: 'curl x' } }];
    for (const call of kinds) expect(classifyRequest(request(call), toRelative).kind).toBe('execute');
    expect(autonomyDecision('auto', 'inventado')).toBe('ask');
    expect(autonomyDecision('inventado', 'modify')).toBe(autonomyDecision(DEFAULT_AUTONOMY, 'modify'));
  });

  it('«Solo lectura» exige un modo que no edite y no ofrece proponer cambios', () => {
    const tools = [{ name: 'read_file' }, { name: 'propose_changes' }];
    expect(AUTONOMY_LEVELS.filter((level) => requiredMode(level) === 'readOnly')).toEqual(['read']);
    expect(offeredTools('read', tools)).toEqual([{ name: 'read_file' }]);
    expect(offeredTools('edit', tools)).toEqual(tools);
  });

  it('salir del modo plan se rechaza en «Solo lectura»', () => {
    expect(decide(request({ kind: 'switch_mode' }), 'read')).toEqual({ optionId: 'no', denied: true });
  });

  it('recuerda el nivel y descarta uno no válido', () => {
    const data = new Map();
    const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
    expect(loadAutonomy(storage)).toBe(DEFAULT_AUTONOMY);
    saveAutonomy('auto', storage);
    saveAutonomy('inventado', storage);
    expect(loadAutonomy(storage)).toBe('auto');
  });
});
