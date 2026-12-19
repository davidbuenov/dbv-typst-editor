// =============================================================================
// DBV Typst Editor — Banco de pruebas de la IA: la app con un agente simulado
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Solo para tests. Un agente por ACP cuyos turnos acaban cuando lo dice el test, sobre un proyecto en memoria.
// Adaptado de `tests/ai/agentTurn.test.js` de dbv-tauri-starter.

import { vi } from 'vitest';
import { createAiApp } from './aiApp.js';

const ok = (value) => ({ ok: true, value });
export const ROOT = 'D:/p';

export const panelNode = (selector) => document.querySelector(`#panel ${selector}`);
export const panelText = () => document.getElementById('panel').textContent;
export const panelButton = (text) => [...document.querySelectorAll('#panel button')].find((b) => b.textContent === text);
/** Escribe y pulsa «Enviar», como la persona. */
export function typeMessage(text) {
  panelNode('.ai-panel__input').value = text;
  panelNode('.ai-panel__composer-actions .button--primary').click();
}

/** Lo que `main.js` da a la IA, con el DOM mínimo. */
export function createTestApp({ backend, connections, workspace = {}, deps = {} }) {
  document.body.innerHTML = `
    <main class="app-body"><div id="split"></div><aside id="panel"></aside></main><button id="toggle"></button>
    <div id="connect"><div id="connect-body"></div><button id="connect-close"></button></div>`;
  const byId = (id) => document.getElementById(id);
  return createAiApp({
    backend,
    workspace: {
      state: { project: { root: ROOT, name: 'p', entrypoint: 'main.typ' } },
      getDocumentPath: () => null,
      getTabContent: () => null,
      getEditorView: () => null,
      getCompileTarget: () => ({ document: `${ROOT}/main.typ`, root: ROOT }),
      getOpenTexts: () => [],
      setPreviewOverrides: vi.fn(),
      openDocument: vi.fn(async () => true),
      hasUnsavedChangesIn: () => false,
      ...workspace,
    },
    toast: { show: vi.fn() },
    dialog: { ask: vi.fn(async () => 'send') },
    multiFileEdit: { apply: vi.fn(), undo: vi.fn() },
    docsViewer: { open: vi.fn() },
    joinPath: (root, rel) => `${root}/${rel}`,
    relativeToRoot: (root, path) => (path.startsWith(`${root}/`) ? path.slice(root.length + 1) : null),
    registerPanel: () => ({ open: vi.fn(), close: vi.fn() }),
    elements: {
      panel: byId('panel'), splitter: byId('split'), toggle: byId('toggle'), appBody: document.querySelector('.app-body'),
      connectPanel: byId('connect'), connectBody: byId('connect-body'), connectClose: byId('connect-close'),
    },
    initialFile: { showAi: true, active: connections[0]?.id ?? null, connections },
    getProblems: () => [],
    getOutline: () => [],
    refreshPreview: vi.fn(),
    capturePreviewPage: async () => null,
    typstVersion: () => '0.15.1',
    ...deps,
  });
}

/** Lo que todo backend simulado responde igual. `disk`: ruta absoluta → contenido. */
export function baseBackend(disk = {}) {
  return {
    on: vi.fn(async () => () => {}),
    aiProviders: vi.fn(async () => ok([])),
    aiModelInfo: vi.fn(async () => ok(null)),
    aiProjectStateLoad: vi.fn(async () => ok({ version: 1, conversations: [{ id: 'c', title: 'C', createdAt: 1, entries: [] }], activeId: 'c', consents: ['acp:antigravity', 'acp:claude'] })),
    aiProjectStateSave: vi.fn(async () => ok(null)),
    aiRelease: vi.fn(async () => ok(null)),
    aiCancel: vi.fn(async () => ok(null)),
    aiCheckProposal: vi.fn(async () => ok({ diagnostics: [], missingPackages: [] })),
    docsExportDir: vi.fn(async () => ok('C:/docs')),
    docsSearch: vi.fn(async () => ok([])),
    listDirectory: vi.fn(async () => ok(Object.keys(disk).map((path) => ({ name: path.split('/').at(-1), path, isDir: false, isTypst: true, isEditable: true })))),
    readFile: vi.fn(async (path) => (path in disk ? ok({ content: disk[path] }) : { ok: false, error: { kind: 'notFound', message: path } })),
    writeFile: vi.fn(async (path, content) => {
      disk[path] = content;
      return ok({ contentHash: 'h' });
    }),
    fsTrash: vi.fn(async () => ok(null)),
    acpStop: vi.fn(async () => ok(null)),
    acpStart: vi.fn(async () => ok(null)),
    acpSnapshot: vi.fn(async () => ok(0)),
    acpChanges: vi.fn(async () => ok([])),
    acpNotify: vi.fn(async () => ok(null)),
    acpRespond: vi.fn(async () => ok(null)),
  };
}

/**
 * Una app con un agente cuyos turnos acaban cuando lo dice el test (o al cancelar).
 * `steering`: admite mensajes a mitad de turno; `configOptions`/`setModel`: lo que anuncia y si acepta el modelo.
 */
export async function appWithAgent({ agent = 'antigravity', steering = false, steerOutcome = 'injected', images = false, model, modes, configOptions, setModel, changes = [], disk = {}, backend: extraBackend = {}, workspace, deps } = {}) {
  const prompts = [];
  const steers = [];
  const responses = [];
  const turns = [];
  let emit = null;
  const backend = {
    ...baseBackend(disk),
    on: vi.fn(async (event, fn) => {
      if (event === 'acp-message') emit = fn;
      return () => {};
    }),
    acpChanges: vi.fn(async () => ok(changes)),
    acpRespond: vi.fn(async (_id, result, error) => responses.push(error ? { error } : result)),
    acpNotify: vi.fn(async (method) => method === 'session/cancel' && turns.at(-1)?.('cancelled')),
    acpRequest: vi.fn(async (method, params) => {
      let value = {};
      if (method === 'initialize') value = { agentCapabilities: { promptCapabilities: { image: images } }, ...(steering ? { _meta: { steering: { supported: true } } } : {}) };
      if (method === 'session/new') value = { sessionId: 's', ...(modes ? { modes } : {}), ...(configOptions ? { configOptions: configOptions() } : {}) };
      if (method === 'session/set_config_option' && params.configId === 'model' && setModel) return setModel(params.value);
      if (method === '_session/steering') {
        steers.push(params);
        value = { outcome: steerOutcome };
      }
      if (method === 'session/prompt') {
        prompts.push(params.prompt);
        value = { stopReason: await new Promise((resolve) => turns.push(resolve)) };
      }
      return ok(value);
    }),
    ...extraBackend,
  };
  const connection = { id: 'a', name: 'Antigravity', provider: 'agent', baseUrl: `acp:${agent}`, model: model ?? agent, reasoningEffort: 'high' };
  const app = createTestApp({ backend, connections: [connection], workspace, deps });
  await app.onProjectOpened({ root: ROOT });
  const update = (body) => emit({ kind: 'notification', method: 'session/update', params: { sessionId: 's', update: body } });
  return {
    app, backend, prompts, steers, responses, disk,
    /** Los textos de un mensaje enviado al agente. */
    sent: (index) => prompts[index].map((block) => block.text ?? '').join('\n'),
    emit: (message) => emit(message),
    update,
    end: (reason = 'end_turn') => turns.at(-1)(reason),
    say: (text) => update({ sessionUpdate: 'agent_message_chunk', content: { type: 'text', text } }),
    tool: (id, title = 'view_file') => update({ sessionUpdate: 'tool_call', toolCallId: id, title, kind: 'read' }),
    request: (id, toolCall, options = [{ optionId: 'si', kind: 'allow_once', name: 'Sí' }, { optionId: 'no', kind: 'reject_once', name: 'No' }]) =>
      emit({ kind: 'request', id, method: 'session/request_permission', params: { sessionId: 's', toolCall: { toolCallId: `t${id}`, title: 'x', ...toolCall }, options } }),
  };
}

/** Con un turno ya en marcha. */
export async function working(options) {
  const ctx = await appWithAgent(options);
  ctx.done = ctx.app.ask('Resume el documento');
  await vi.waitFor(() => { if (ctx.prompts.length !== 1) throw new Error('aún no ha empezado'); });
  return ctx;
}

const IMAGE_FILE = { kind: 'image', path: 'C:/refs/foto.png', name: 'foto.png', mime: 'image/png', base64: 'iVBORw==' };
const TEXT_FILE = { kind: 'text', path: 'C:/refs/brief.md', name: 'brief.md', content: 'Una idea de fuera', truncated: false };
export const SAMPLE_FILES = { image: IMAGE_FILE, text: TEXT_FILE };

/** El diálogo del sistema y la lectura de lo elegido, simulados. */
export function attachmentBackend(files = [IMAGE_FILE]) {
  return {
    pickAttachments: vi.fn(async () => files.map((f) => f.path)),
    aiReadAttachment: vi.fn(async (path) => ok(files.find((f) => f.path === path))),
    aiSaveClipboardImage: vi.fn(async (mime, base64, name) => ok({ ...IMAGE_FILE, path: `C:/tmp/${name}`, name, mime, base64 })),
  };
}

/** Una app con un modelo directo; cada respuesta del modelo la da el test con `reply`. */
export async function appWithModel({ connection = {}, disk = { [`${ROOT}/a.typ`]: '= A', [`${ROOT}/b.typ`]: '= B' }, backend: extraBackend = {}, deps } = {}) {
  let stream = null;
  const requests = [];
  const backend = {
    ...baseBackend(disk),
    on: vi.fn(async (event, fn) => {
      if (event === 'ai-stream') stream = fn;
      return () => {};
    }),
    aiChat: vi.fn(async (requestId, _id, request) => {
      requests.push({ requestId, messages: request.messages, tools: request.tools });
      return ok(null);
    }),
    ...extraBackend,
  };
  const app = createTestApp({ backend, deps, connections: [{ id: 'o', name: 'Ollama', provider: 'ollama', model: 'qwen3:8b', supportsTools: true, ...connection }] });
  await app.onProjectOpened({ root: ROOT });
  let answered = 0;
  const reply = async (events) => {
    await vi.waitFor(() => { if (requests.length <= answered) throw new Error('sin petición nueva'); });
    answered = requests.length;
    const { requestId } = requests.at(-1);
    for (const event of [...events, { type: 'done', stopReason: 'stop' }]) stream({ requestId, ...event });
  };
  return { app, backend, requests, reply };
}
