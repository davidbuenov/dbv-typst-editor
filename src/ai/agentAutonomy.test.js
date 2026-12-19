// =============================================================================
// DBV Typst Editor — Tests de la autonomía en un turno real de la app
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// @spec RF-132

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { appWithAgent, panelButton, panelNode, panelText, ROOT, working } from './aiTestApp.js';
import { saveAutonomy } from './autonomy.js';
import { setLanguage } from '../i18n/i18n.js';

const FILE = `${ROOT}/main.typ`;
const EDIT = { title: 'Editar main.typ', kind: 'edit', content: [{ type: 'diff', path: FILE, oldText: 'Uno', newText: 'Dos' }] };
const outcome = (response) => response.outcome.optionId ?? response.outcome.outcome;

beforeEach(() => {
  localStorage.clear();
  setLanguage('es');
});

describe('permisos según el nivel (RF-132.1, RF-132.3)', () => {
  it('en Automático edita sin tarjeta y queda dicho; una orden sí pregunta', async () => {
    saveAutonomy('auto');
    const ctx = await working();
    ctx.request(1, EDIT);
    await vi.waitFor(() => expect(ctx.responses).toHaveLength(1));
    expect(outcome(ctx.responses[0])).toBe('si');
    expect(panelNode('.ai-permission')).toBeNull();
    expect(panelText()).toContain('Sin pedirte permiso');
    ctx.request(2, { title: 'rm', kind: 'execute', rawInput: { command: 'rm -rf .' } });
    await vi.waitFor(() => expect(panelNode('.ai-permission')).not.toBeNull());
    expect(ctx.responses).toHaveLength(1);
    panelButton('Detener').click();
    await ctx.done;
  });

  it('ni en Total se sobrescribe sin preguntar un fichero con cambios sin guardar, ni se toca lo de fuera', async () => {
    saveAutonomy('full');
    const ctx = await working({ workspace: { hasUnsavedChangesIn: ([path]) => path === FILE } });
    ctx.request(1, { ...EDIT, content: [{ ...EDIT.content[0], path: 'D:/otra/cosa.typ' }] });
    await vi.waitFor(() => expect(ctx.responses).toHaveLength(1));
    expect(outcome(ctx.responses[0])).toBe('no');
    expect(panelText()).toContain('fuera de la carpeta');
    // Solo dice la ruta, sin diff: se pregunta (puede ser la documentación de Typst que DBV le da, fuera del proyecto).
    ctx.request(3, { title: 'Leer', kind: 'read', locations: [{ path: 'D:/otra/cosa.typ' }] });
    await vi.waitFor(() => expect(document.querySelectorAll('#panel .ai-permission')).toHaveLength(2));
    expect(ctx.responses).toHaveLength(1);
    panelButton('Denegar').click();
    ctx.request(2, EDIT);
    await vi.waitFor(() => expect(panelText()).toContain('cambios sin guardar en DBV'));
    await vi.waitFor(() => expect(ctx.responses).toHaveLength(2));
    expect(panelButton('Permitir una vez')).toBeDefined();
    panelButton('Detener').click();
    await ctx.done;
  });
});

describe('Solo lectura (RF-132.6)', () => {
  beforeEach(() => saveAutonomy('read'));

  it('con un agente sin ese modo no se envía el mensaje y se explica', async () => {
    const ctx = await appWithAgent({ modes: { currentModeId: 'default', availableModes: [{ id: 'default' }] } });
    await ctx.app.ask('Resume');
    expect(ctx.prompts).toHaveLength(0);
    expect(panelText()).toContain('no tiene un modo de solo lectura');
    expect(panelText()).not.toContain('Node.js');
  });

  it('con él, se abre en ese modo, se le devuelve si sale y toda escritura se le rechaza', async () => {
    const ctx = await working({ modes: { currentModeId: 'default', availableModes: [{ id: 'default' }, { id: 'plan' }] } });
    const setModes = () => ctx.backend.acpRequest.mock.calls.filter(([method]) => method === 'session/set_mode').map(([, params]) => params.modeId);
    expect(setModes()).toEqual(['plan']);
    ctx.update({ sessionUpdate: 'current_mode_update', currentModeId: 'default' });
    expect(setModes()).toEqual(['plan', 'plan']);
    ctx.request(1, EDIT);
    await vi.waitFor(() => expect(ctx.responses).toHaveLength(1));
    expect(outcome(ctx.responses[0])).toBe('no');
    ctx.emit({ kind: 'request', id: 2, method: 'fs/write_text_file', params: { sessionId: 's', path: FILE, content: 'x' } });
    await vi.waitFor(() => expect(ctx.responses).toHaveLength(2));
    expect(ctx.responses[1].error).toContain('read-only');
    ctx.end();
    await ctx.done;
    expect(panelNode('.ai-review')).toBeNull();
  });
});

describe('lo que nadie revisó antes se comprueba al acabar (RF-132.7)', () => {
  const changes = [{ path: 'main.typ', before: 'Uno', after: '#nada' }];
  const error = { level: 'error', file: 'main.typ', startLine: 1, message: 'unknown variable: nada' };
  const checker = { aiCheckProposal: vi.fn(async (_root, _main, files) => ({ ok: true, value: { diagnostics: files.some((f) => f.content === '#nada') ? [error] : [], missingPackages: [] } })) };

  it('en Automático compila una vez antes y otra después, dice el error nuevo y deja deshacer', async () => {
    saveAutonomy('auto');
    checker.aiCheckProposal.mockClear();
    const ctx = await working({ changes, disk: { [FILE]: '#nada' }, backend: checker });
    ctx.end();
    await ctx.done;
    expect(checker.aiCheckProposal).toHaveBeenCalledTimes(2);
    expect(panelText()).toContain('Introduce 1 errores nuevos:');
    expect(panelText()).toContain('main.typ:1 unknown variable: nada');
    panelButton('Deshacer').click();
    await vi.waitFor(() => expect(ctx.disk[FILE]).toBe('Uno'));
  });

  it('si ya fallaba antes, no se le achaca; preguntando al modificar no se repite la comprobación', async () => {
    saveAutonomy('full');
    let ctx = await working({ changes: [{ path: 'main.typ', before: '#nada', after: '#nada' }], backend: checker });
    ctx.end();
    await ctx.done;
    expect(panelText()).toContain('Compila sin errores nuevos');
    saveAutonomy('edit');
    checker.aiCheckProposal.mockClear();
    ctx = await working({ changes, backend: checker });
    ctx.end();
    await ctx.done;
    expect(checker.aiCheckProposal).not.toHaveBeenCalled();
  });
});
