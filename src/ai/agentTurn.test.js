// =============================================================================
// DBV Typst Editor — Tests de lo que pasa mientras trabaja la IA
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Escribir a la IA mientras trabaja (RF-133), qué está haciendo y un agente que sigue tras cerrar el turno o escribe un
// fallo como respuesta (RF-134), y el modelo que usa de verdad (RF-135). Adaptado de `tests/ai/agentTurn.test.js` de
// dbv-tauri-starter.
//
// @spec RF-133, RF-134, RF-135

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createActivityLog } from './activityLog.js';
import { agentFailure } from './agentFailure.js';
import { runAgent } from './agentLoop.js';
import { agentModelLabel, findAgentModel, isModelRefused, rememberAcceptedModels, sessionModel } from './agentModels.js';
import { appWithAgent, appWithModel, panelButton, panelNode, panelText, typeMessage, working } from './aiTestApp.js';
import { createConnectWizard } from './connectWizard.js';
import { setLanguage } from '../i18n/i18n.js';

beforeEach(() => {
  setLanguage('es');
  localStorage.clear();
  Element.prototype.scrollIntoView = vi.fn();
  document.body.innerHTML = '<div id="panel"></div>';
});
afterEach(() => vi.useRealTimers());

const queued = () => [...document.querySelectorAll('#panel .ai-queue__text')].map((n) => n.textContent);
const users = () => [...document.querySelectorAll('#panel .ai-msg--user')].map((n) => n.textContent);
const lines = () => [...document.querySelectorAll('.ai-act__summary')].map((n) => n.textContent);
const antigravity = (model = 'antigravity') => ({ id: 'a', name: 'Antigravity', provider: 'agent', baseUrl: 'acp:antigravity', model, reasoningEffort: 'high' });

describe('escribir a un agente mientras trabaja (RF-133)', () => {
  it('sin mensajes a mitad de turno (Antigravity): queda en cola y se envía al acabar, dentro de la misma espera', async () => {
    const ctx = await working();
    typeMessage('Se me olvidaba: en inglés');
    typeMessage('y más corto');
    await vi.waitFor(() => expect(queued()).toEqual(['Se me olvidaba: en inglés', 'y más corto']));
    expect(panelNode('.ai-panel__input').value).toBe('');
    expect(ctx.prompts).toHaveLength(1);
    ctx.end();
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(2));
    expect(ctx.sent(1)).toContain('Se me olvidaba: en inglés\n\ny más corto');
    expect(queued()).toEqual([]);
    expect(ctx.app.isBusy()).toBe(true);
    ctx.end();
    await ctx.done;
    expect(ctx.app.isBusy()).toBe(false);
  });

  it('«Enviar ahora» interrumpe el turno y envía el mensaje; «×» lo quita', async () => {
    const ctx = await working();
    typeMessage('Esto no');
    typeMessage('Para, es el otro documento');
    await vi.waitFor(() => expect(document.querySelectorAll('#panel .ai-queue__now')).toHaveLength(2));
    panelNode('.ai-queue__item .ai-chip__remove').click();
    expect(queued()).toEqual(['Para, es el otro documento']);
    panelNode('.ai-queue__now').click();
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(2));
    expect(ctx.sent(1)).toContain('Para, es el otro documento');
    expect(ctx.sent(1)).not.toContain('Esto no');
    expect(panelText()).toContain('Interrumpido para leer tu mensaje');
    ctx.end();
    await ctx.done;
  });

  it('«Detener» con un agente que no acaba de arrancar lo cierra y deja la app libre, sin enviarle el mensaje', async () => {
    let fail = null;
    const ctx = await appWithAgent({
      backend: { acpStop: vi.fn(async () => { fail?.({ ok: false, error: { kind: 'network', message: 'cerrado' } }); return { ok: true, value: null }; }) },
    });
    const answer = ctx.backend.acpRequest.getMockImplementation();
    ctx.backend.acpRequest.mockImplementation((method, params) => (method === 'session/new' ? new Promise((resolve) => (fail = resolve)) : answer(method, params)));
    const done = ctx.app.ask('Resume el documento');
    await vi.waitFor(() => expect(fail).not.toBeNull());
    panelButton('Detener').click();
    await done;
    expect(ctx.app.isBusy()).toBe(false);
    expect(ctx.prompts).toHaveLength(0);
    expect(panelText()).toContain('Detenido por el usuario');
    expect(document.querySelector('#panel .ai-note--error')).toBeNull();
  });

  it('«Detener» justo cuando el agente acaba de arrancar: no se le envía el mensaje y el siguiente abre otra sesión', async () => {
    const ctx = await appWithAgent();
    const answer = ctx.backend.acpRequest.getMockImplementation();
    ctx.backend.acpRequest.mockImplementation(async (method, params) => {
      if (method === 'session/new' && !ctx.stopped) { ctx.stopped = true; panelButton('Detener').click(); }
      return answer(method, params);
    });
    await ctx.app.ask('Resume el documento');
    expect(ctx.prompts).toHaveLength(0);
    const again = ctx.app.ask('Ahora sí');
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(1));
    expect(ctx.backend.acpRequest.mock.calls.filter(([method]) => method === 'session/new')).toHaveLength(2);
    ctx.end();
    await again;
  });

  it('«Enviar ahora» mientras arranca no cierra el agente: lo escrito va en el primer mensaje', async () => {
    let open = null;
    const ctx = await appWithAgent();
    const answer = ctx.backend.acpRequest.getMockImplementation();
    ctx.backend.acpRequest.mockImplementation(async (method, params) => {
      if (method === 'session/new') await new Promise((resolve) => (open = resolve));
      return answer(method, params);
    });
    const done = ctx.app.ask('Resume el documento');
    await vi.waitFor(() => expect(open).not.toBeNull());
    const stops = ctx.backend.acpStop.mock.calls.length;
    typeMessage('En inglés');
    await vi.waitFor(() => expect(document.querySelector('#panel .ai-queue__now')).not.toBeNull());
    panelNode('.ai-queue__now').click();
    expect(ctx.backend.acpStop.mock.calls).toHaveLength(stops);
    open();
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(1));
    expect(ctx.sent(0)).toContain('En inglés');
    ctx.end();
    await done;
  });

  it('elegir otra conexión con el agente trabajando detiene el turno: no sale como un fallo', async () => {
    const ctx = await working({ backend: { aiSetPreferences: vi.fn(async () => ({ ok: false })) } });
    panelNode('select.ai-panel__select').dispatchEvent(new Event('change'));
    await ctx.done;
    expect(ctx.backend.acpStop).toHaveBeenCalled();
    expect(panelText()).toContain('Detenido por el usuario');
    expect(document.querySelector('#panel .ai-note--error')).toBeNull();
  });

  it('«Detener» no envía la cola: el texto vuelve al cuadro', async () => {
    const ctx = await working();
    typeMessage('Otra cosa');
    await vi.waitFor(() => expect(document.querySelector('#panel .ai-queue__now')).not.toBeNull());
    panelButton('Detener').click();
    await ctx.done;
    expect(ctx.prompts).toHaveLength(1);
    expect(panelNode('.ai-panel__input').value).toBe('Otra cosa');
    expect(queued()).toEqual([]);
  });

  it('con una pregunta abierta, lo escrito es la respuesta: se cierra la pregunta y se envía', async () => {
    const ctx = await working();
    ctx.emit({ kind: 'request', id: 7, method: 'session/request_permission', params: { sessionId: 's', toolCall: { toolCallId: 'interaction_1', title: '¿Qué tono?' }, options: [{ optionId: '1', kind: 'allow_once', name: 'Formal' }, { optionId: '2', kind: 'allow_once', name: 'Cercano' }] } });
    await vi.waitFor(() => expect(panelNode('.ai-permission')).not.toBeNull());
    expect(panelNode('.ai-permission strong').textContent).toBe('El agente te pregunta');
    expect([...document.querySelectorAll('#panel .ai-permission button')].map((b) => b.textContent)).toEqual(['Formal', 'Cercano']);
    typeMessage('Neutro, sin tutear');
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(2));
    expect(ctx.responses).toEqual([{ outcome: { outcome: 'cancelled' } }]);
    expect(ctx.sent(1)).toContain('My answer to your question "¿Qué tono?": Neutro, sin tutear');
    expect(users().at(-1)).toBe('Neutro, sin tutear');
    ctx.end();
    await ctx.done;
  });

  it('con mensajes a mitad de turno (Claude Code, Codex) le llega ya, sin cortar ni abrir otro turno', async () => {
    const ctx = await working({ steering: true });
    typeMessage('Que sea en inglés');
    await vi.waitFor(() => expect(users()).toEqual(['Resume el documento', 'Que sea en inglés']));
    expect(ctx.steers).toHaveLength(1);
    expect(ctx.steers[0]).toMatchObject({ sessionId: 's', _meta: { steering: { idleBehavior: 'promptRequired' } } });
    expect(ctx.steers[0].prompt[0].text).toContain('Que sea en inglés');
    expect(queued()).toEqual([]);
    ctx.end();
    await ctx.done;
    expect(ctx.prompts).toHaveLength(1);
  });

  it('si el agente no pudo recibirlo a mitad de turno, no se pierde: va en el siguiente', async () => {
    const ctx = await working({ steering: true, steerOutcome: 'promptRequired' });
    typeMessage('Que sea en inglés');
    await vi.waitFor(() => expect(document.querySelector('#panel .ai-queue__now')).not.toBeNull());
    ctx.end();
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(2));
    ctx.end();
    await ctx.done;
    expect(users()).toEqual(['Resume el documento', 'Que sea en inglés']);
  });
});

describe('escribir al asistente integrado mientras trabaja (RF-133)', () => {
  const tool = { name: 'look', description: '', parameters: {}, run: async () => 'ok' };
  const call = { text: '', toolCalls: [{ id: '1', name: 'look', arguments: '{}' }] };

  it('lo lee antes del siguiente paso, después de los resultados de las herramientas', async () => {
    const inbox = [[{ role: 'user', content: 'en inglés' }]];
    const seen = [];
    const callModel = vi.fn(async ({ messages }) => {
      seen.push(messages.map((m) => m.role));
      return seen.length === 1 ? call : { text: 'hecho', toolCalls: [] };
    });
    const result = await runAgent({ callModel, tools: [tool], messages: [{ role: 'user', content: 'a' }], takeMessages: async () => inbox.shift() ?? [] });
    expect(seen).toEqual([['user'], ['user', 'assistant', 'tool', 'user']]);
    expect(result.outcome).toBe('done');
  });

  it('si llega mientras escribe la respuesta final, sigue en vez de acabar y con sus propios pasos', async () => {
    let calls = 0;
    const inbox = [[{ role: 'user', content: 'y otra cosa' }]];
    const callModel = vi.fn(async () => ({ text: `respuesta ${(calls += 1)}`, toolCalls: [] }));
    const result = await runAgent({ callModel, tools: [], messages: [{ role: 'user', content: 'a' }], maxSteps: 1, takeMessages: async () => inbox.shift() ?? [] });
    expect(result.messages.filter((m) => m.role === 'assistant').map((m) => m.content)).toEqual(['respuesta 1', 'respuesta 2']);
    expect(result.outcome).toBe('done');
  });

  it('cada llamada avisa al empezar y al acabar con el mismo id', async () => {
    const starts = [];
    const ends = [];
    const callModel = vi.fn(async ({ messages }) => (messages.length === 1 ? call : { text: 'hecho', toolCalls: [] }));
    await runAgent({ callModel, tools: [tool], messages: [{ role: 'user', content: 'a' }], onStepStart: (s) => starts.push(s.id), onStep: (s) => ends.push(s.id) });
    expect(starts).toHaveLength(1);
    expect(ends).toEqual(starts);
  });
});

describe('el asistente integrado en la app (RF-133, RF-134)', () => {
  it('lee lo que se escribe antes de su siguiente paso, y las consultas van en una sola línea', async () => {
    const ctx = await appWithModel();
    const done = ctx.app.ask('Revisa a.typ y b.typ');
    await ctx.reply([{ type: 'toolCall', id: '1', name: 'read_file', arguments: '{"path":"a.typ"}' }, { type: 'toolCall', id: '2', name: 'read_file', arguments: '{"path":"b.typ"}' }]);
    await vi.waitFor(() => expect(lines()).toEqual(['✓Consultar documentos · 2']));
    await vi.waitFor(() => expect(ctx.requests).toHaveLength(2));
    // Mientras el modelo escribe su respuesta, la persona escribe: espera, sin «Enviar ahora» (no hay agente que cortar).
    typeMessage('Solo la ortografía');
    expect(queued()).toEqual(['Solo la ortografía']);
    expect(panelNode('.ai-queue__now')).toBeNull();
    // Iba a acabar, pero lo lee y sigue con una llamada más.
    await ctx.reply([{ type: 'text', text: 'Listo.' }]);
    await ctx.reply([{ type: 'text', text: 'Corregida.' }]);
    await done;
    expect(ctx.requests).toHaveLength(3);
    expect(ctx.requests.at(-1).messages.at(-1)).toMatchObject({ role: 'user' });
    expect(ctx.requests.at(-1).messages.at(-1).content).toContain('# Message\nSolo la ortografía');
    expect(users()).toEqual(['Revisa a.typ y b.typ', 'Solo la ortografía']);
    expect(queued()).toEqual([]);
    expect(document.querySelector('#panel .ai-status').textContent).toContain('La IA ha terminado');
  });
});

describe('actividad agrupada (RF-134)', () => {
  const log = () => createActivityLog({ append: (node) => document.getElementById('panel').append(node) });
  const call = (id, key, status, extra = {}) => ({ id, key, label: { edit: 'Editar', read: 'Leer', build: 'Compilar' }[key], kind: key === 'edit' ? 'modify' : key === 'read' ? 'read' : 'other', status, ...extra });

  it('una línea por acción, que se actualiza, con los fallos a la vista', () => {
    const activity = log();
    for (let i = 0; i < 13; i += 1) activity.update(call(`e${i}`, 'edit', 'ok'));
    for (let i = 0; i < 6; i += 1) activity.update(call(`r${i}`, 'read', 'error', { target: 'falta.typ', error: 'no existe' }));
    activity.update(call('r9', 'read', 'ok'));
    expect(document.querySelectorAll('.ai-act')[1].querySelector('li').className).toContain('error');
    activity.update(call('b', 'build', 'running', { target: 'docs' }));
    expect(lines()).toEqual(['✓Editar · 13', '⚠Leer · 7 · fallaron 6 de 7', '●Compilar · docs']);
    expect(document.querySelectorAll('.ai-act')[1].textContent).toContain('falta.typ — no existe');
    activity.update({ id: 'b', status: 'ok' });
    expect(lines()[2]).toBe('✓Compilar · docs');
    expect(activity.summary()).toEqual({ changes: [{ key: 'edit', label: 'Editar', count: 13 }], errors: 6 });
  });

  it('tras un texto empieza otro bloque, y lo que acaba tarde se apunta en el suyo', () => {
    const activity = log();
    activity.mark();
    activity.update(call('1', 'edit', 'running'));
    document.getElementById('panel').append(document.createElement('p'));
    activity.mark();
    activity.update(call('2', 'edit', 'ok'));
    activity.update({ id: '1', status: 'ok' });
    expect([...document.getElementById('panel').children].map((n) => n.tagName)).toEqual(['DIV', 'P', 'DIV']);
    expect(lines()).toEqual(['✓Editar', '✓Editar']);
  });

  it('cuenta el tiempo de lo que tarda y deja de contar al acabar el turno', () => {
    vi.useFakeTimers();
    const activity = log();
    activity.update(call('1', 'build', 'running'));
    vi.advanceTimersByTime(8000);
    expect(lines()[0]).toBe('●Compilar · 8 s');
    activity.finish();
    expect(vi.getTimerCount()).toBe(0);
    expect(lines()[0]).toBe('·Compilar');
  });

  it('lo denegado se dice y no pasa a fallo; lo que no preguntó va en el detalle', () => {
    const activity = log();
    activity.update(call('1', 'edit', 'denied'));
    activity.update({ id: '1', status: 'error' });
    activity.auto('read');
    activity.update(call('2', 'read', 'ok'));
    expect(lines()).toEqual(['✗Editar · no se ha ejecutado', '✓Leer']);
    expect(document.querySelectorAll('.ai-act__auto')[1].textContent).toContain('Sin pedirte permiso');
    expect(activity.summary()).toEqual({ changes: [], errors: 0 });
  });
});

describe('¿está trabajando? (RF-134)', () => {
  const status = () => document.querySelector('#panel .ai-status');

  it('lo dice siempre: pensando, qué hace, cuánto lleva callada y a qué hora acabó', async () => {
    vi.useFakeTimers();
    const ctx = await appWithAgent();
    expect(status().className).toContain('hidden');
    const done = ctx.app.ask('Hola');
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(1));
    expect(status().textContent).toContain('La IA está trabajando');
    await vi.advanceTimersByTimeAsync(75_000);
    expect(status().textContent).toMatch(/Pensando · 1 min 1\d s · sin señales desde hace 1 min 1\d s/);
    ctx.tool('t1');
    expect(status().textContent).toContain('view_file');
    expect(status().textContent).not.toContain('sin señales');
    expect(lines()).toEqual(['●view_file']);
    ctx.request(5, {});
    await vi.advanceTimersByTimeAsync(10);
    expect(status().textContent).toContain('La IA espera tu respuesta');
    panelButton('Detener').click();
    await done;
    expect(status().textContent).toContain('Detenida');
    expect(vi.getTimerCount()).toBeLessThanOrEqual(1);
  });

  it('si el turno acaba con un error del servicio no dice que ha terminado', async () => {
    vi.useFakeTimers();
    const ctx = await appWithAgent();
    for (const [text, expected] of [['Hecho', 'La IA ha terminado'], ['Request contains an invalid argument.', 'se ha parado por un error']]) {
      const before = ctx.prompts.length;
      const done = ctx.app.ask('x');
      await vi.waitFor(() => expect(ctx.prompts).toHaveLength(before + 1));
      ctx.say(text);
      ctx.end();
      await done;
      expect(status().textContent).toContain(expected);
    }
    await vi.advanceTimersByTimeAsync(5000);
    ctx.tool('t9');
    expect(status().textContent).toContain('La IA está trabajando');
  });

  it('el texto que sigue a un paso va en otra burbuja, después del paso', async () => {
    const ctx = await working();
    ctx.say('Leo el documento.');
    ctx.tool('t1');
    ctx.say('Ya está.');
    ctx.end();
    await ctx.done;
    const order = [...document.querySelectorAll('#panel .ai-msg--assistant:not(.hidden), #panel .ai-acts')].map((n) => (n.classList.contains('ai-acts') ? 'pasos' : n.textContent));
    expect(order).toEqual(['Leo el documento.', 'pasos', 'Ya está.']);
  });
});

describe('errores que el agente escribe como respuesta (RF-134.3)', () => {
  it('reconoce el error suelto y no una respuesta que hable de errores', () => {
    expect(agentFailure('Request contains an invalid argument.')).toBe('service');
    expect(agentFailure('Error: The stream was interrupted. Please continue the task.')).toBe('cut');
    expect(agentFailure('The model is overloaded.')).toBe('busy');
    for (const text of ['', 'He corregido el «Request contains an invalid argument».', `Internal error: ${'x'.repeat(400)}`]) expect(agentFailure(text)).toBeNull();
  });
});

describe('el agente sigue trabajando con el turno cerrado (RF-134.3)', () => {
  /** Un turno que Antigravity cierra con el error de su servicio. */
  async function failedTurn() {
    vi.useFakeTimers();
    const ctx = await appWithAgent();
    const done = ctx.app.ask('Capítulo 3');
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(1));
    ctx.say('Request contains an invalid argument.');
    ctx.end();
    await done;
    return ctx;
  }

  it('explica el error y «Continuar» sigue con la tarea', async () => {
    const ctx = await failedTurn();
    expect(ctx.app.isBusy()).toBe(false);
    expect(panelText()).toContain('El servicio del agente rechazó una petición suya');
    panelButton('Continuar').click();
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(2));
    expect(ctx.sent(1)).toContain('Continúa donde lo dejaste');
    expect(panelButton('Continuar')).toBeUndefined();
  });

  it('si sigue por su cuenta, vuelve a estar ocupada, enseña lo que hace y lo que se escriba espera a que acabe', async () => {
    const ctx = await failedTurn();
    await vi.advanceTimersByTimeAsync(12_000);
    ctx.tool('t1');
    expect(ctx.app.isBusy()).toBe(true);
    expect(panelText()).toContain('El agente sigue trabajando');
    expect(panelButton('Continuar')).toBeUndefined();
    expect(lines()).toEqual(['●view_file']);
    typeMessage('Y en inglés');
    await vi.advanceTimersByTimeAsync(3 * 60_000);
    ctx.say('Ya está el capítulo 3');
    await vi.advanceTimersByTimeAsync(3 * 60_000);
    expect(ctx.prompts).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(2 * 60_000);
    expect(panelText()).toContain('Ya está el capítulo 3');
    expect(ctx.prompts).toHaveLength(2);
    expect(ctx.sent(1)).toContain('Y en inglés');
  });

  it('se puede detener, y si no hace caso se cierra su proceso', async () => {
    const ctx = await failedTurn();
    ctx.tool('t1');
    await vi.advanceTimersByTimeAsync(100);
    panelButton('Detener').click();
    await vi.advanceTimersByTimeAsync(100);
    expect(ctx.backend.acpNotify).toHaveBeenCalledWith('session/cancel', { sessionId: 's' });
    expect(ctx.app.isBusy()).toBe(false);
    ctx.backend.acpStop.mockClear();
    ctx.tool('t2');
    expect(ctx.backend.acpStop).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(5000);
    ctx.request(9, {});
    await vi.advanceTimersByTimeAsync(100);
    expect(ctx.responses.at(-1)).toEqual({ outcome: { outcome: 'cancelled' } });
    expect(ctx.backend.acpStop).toHaveBeenCalledTimes(1);
    expect(panelText()).toContain('seguía trabajando después de detenerlo');
  });

  it('la cola de un turno que acaba bien no lo reabre', async () => {
    vi.useFakeTimers();
    const ctx = await appWithAgent();
    const done = ctx.app.ask('Hola');
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(1));
    ctx.say('Hecho');
    ctx.end();
    await done;
    ctx.say(' del todo');
    expect(ctx.app.isBusy()).toBe(false);
    expect(panelText()).not.toContain('sigue trabajando');
  });
});

// Lo que anuncia `agy_acp_server` (2026-12-13).
const OPTIONS = (current = 'gemini-4-neon') => [
  { id: 'model', category: 'model', currentValue: current, options: [{ value: 'gemini-4-neon', name: 'Gemini 4 Neon' }, { value: 'gemini-4-carbon', name: 'Gemini 4 Carbon' }] },
  { id: 'thinking_level', category: 'thought_level', currentValue: 'high', options: [{ value: 'high', name: 'High' }] },
];

describe('nombres y listas de modelos (RF-135)', () => {
  it('saca un nombre legible del id', () => {
    expect(['gemini-4-neon', 'gemini-3.8-flash', 'claude-opus-5-5', 'claude-haiku-4-5-20251001', 'gpt-6-luna', 'gpt-5.6-terra', 'qwen3:8b'].map(agentModelLabel)).toEqual(['Gemini 4 Neon', 'Gemini 3.8 Flash', 'Claude Opus 5.5', 'Claude Haiku 4.5 20251001', 'GPT-6-Luna', 'GPT-5.6-Terra', 'qwen3:8b']);
  });

  it('reconoce el esfuerzo al final del id sin confundir dos modelos que empiezan igual', () => {
    const models = [{ id: 'gemini-pro-orchestrator' }, { id: 'gemini-pro-orchestrator-neon' }];
    expect(findAgentModel(models, 'gemini-pro-orchestrator-neon').id).toBe('gemini-pro-orchestrator-neon');
    expect(findAgentModel(models, 'gemini-pro-orchestrator-high').id).toBe('gemini-pro-orchestrator');
    expect(findAgentModel(models, 'gemini-pro-orchestrator-argon')).toBeNull();
  });

  it('solo da por rechazado un modelo si el agente anunció los suyos con los mismos ids', () => {
    expect(isModelRefused('antigravity', 'claude-opus-5-5')).toBe(false);
    rememberAcceptedModels('antigravity', sessionModel(OPTIONS()).accepted);
    rememberAcceptedModels('claude', ['opus', 'sonnet']);
    expect(isModelRefused('antigravity', 'claude-opus-5-5')).toBe(true);
    expect(isModelRefused('antigravity', 'gemini-4-carbon-low')).toBe(false);
    expect(isModelRefused('claude', 'claude-opus-5-5')).toBe(false);
  });
});

describe('la conversación dice el modelo que se usa (RF-135)', () => {
  async function askWith(model) {
    const ctx = await appWithAgent({
      model,
      configOptions: OPTIONS,
      setModel: (value) => (OPTIONS()[0].options.some((o) => o.value === value) ? { ok: true, value: { configOptions: OPTIONS(value) } } : { ok: false, error: { kind: 'badRequest', message: 'not available' } }),
    });
    const header = () => [...document.querySelectorAll('#panel option')].map((o) => o.textContent).find((text) => text.startsWith('Antigravity'));
    const before = header();
    const done = ctx.app.ask('Hola');
    await vi.waitFor(() => expect(ctx.prompts).toHaveLength(1));
    ctx.end();
    await done;
    return { before, after: header(), notes: [...document.querySelectorAll('#panel .ai-note')].map((n) => n.textContent).join('\n'), backend: ctx.backend };
  }

  it('si el agente rechaza el modelo guardado, avisa y enseña el que está usando', async () => {
    const { before, after, notes } = await askWith('gemini-3.8-flash');
    expect(before).toBe('Antigravity · Gemini 3.8 Flash');
    expect(after).toBe('Antigravity · Gemini 4 Neon (High)');
    expect(notes).toContain('no acepta el modelo elegido, Gemini 3.8 Flash. Está usando Gemini 4 Neon (High)');
  });

  it('si lo acepta, enseña el elegido y no avisa', async () => {
    const { after, notes } = await askWith('gemini-4-carbon');
    expect(after).toBe('Antigravity · Gemini 4 Carbon');
    expect(notes).not.toContain('no acepta');
  });

  it('sin modelo elegido no pide ninguno y enseña el que usa el agente', async () => {
    const { before, after, notes, backend } = await askWith('antigravity');
    expect(before).toBe('Antigravity');
    expect(after).toBe('Antigravity · Gemini 4 Neon (High)');
    expect(notes).not.toContain('no acepta');
    expect(backend.acpRequest.mock.calls.some(([method, params]) => method === 'session/set_config_option' && params.configId === 'model')).toBe(false);
  });
});

describe('Ajustes no enseña un modelo que no está guardado (RF-135)', () => {
  async function settings(model, list) {
    document.body.innerHTML = '<div id="host"></div>';
    const root = document.getElementById('host');
    const backend = {
      aiDetect: async () => ({ ok: true, value: { servers: [], tools: [{ name: 'agy_acp_server', path: 'C:/a.exe' }, { name: 'node', path: 'C:/n.exe' }] } }),
      aiProviders: async () => ({ ok: true, value: [] }),
      aiConnections: async () => ({ ok: true, value: { connections: [antigravity(model)], active: 'a', showAi: true } }),
      aiListAgentModels: vi.fn(async () => ({ ok: true, value: list })),
      aiSetPreferences: vi.fn(),
      openExternalUrl: vi.fn(),
    };
    await createConnectWizard({ host: root, backend, onChanged: vi.fn(), onAgent: vi.fn(), notify: vi.fn() }).open();
    await vi.waitFor(() => expect(root.querySelector('.ai-agent-gear')).toBeTruthy());
    root.querySelector('.ai-agent-gear').click();
    await vi.waitFor(() => expect(root.querySelector('.ai-agent-settings select option')?.textContent).not.toBe('…'));
    const select = root.querySelector('.ai-agent-settings select');
    return { summary: root.querySelector('[data-agent-summary="antigravity"]').textContent, select, options: [...select.options] };
  }
  const LIST = [{ id: 'gemini-4-neon', label: 'Gemini 4 Neon' }, { id: 'claude-opus-5-5', label: 'Claude Opus 5.5' }];

  it('un modelo retirado sale como «ya no está disponible», no como el primero de la lista', async () => {
    const { summary, select } = await settings('gemini-3.8-flash', LIST);
    expect(summary).toBe('Gemini 3.8 Flash (ya no está disponible)');
    expect(select.selectedOptions[0].textContent).toBe('Gemini 3.8 Flash (ya no está disponible)');
    expect(select.value).toBe('gemini-3.8-flash');
  });

  it('los que el agente rechaza no se pueden elegir', async () => {
    rememberAcceptedModels('antigravity', ['gemini-4-neon']);
    const { options } = await settings('gemini-4-neon', LIST);
    expect(options.map((o) => [o.textContent, o.disabled])).toEqual([['Gemini 4 Neon', false], ['Claude Opus 5.5 (este agente no lo acepta)', true]]);
  });

  it('si la CLI no da su lista, no dice que el modelo guardado haya desaparecido', async () => {
    const { summary, select } = await settings('gemini-4-neon', []);
    expect(summary).toBe('Gemini 4 Neon High');
    expect(select.selectedOptions[0].textContent).toBe('Gemini 4 Neon');
  });
});
