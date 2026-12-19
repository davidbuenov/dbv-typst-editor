// =============================================================================
// DBV Typst Editor — Tests de los flujos del espacio de trabajo (v0.11.0)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Hasta la 0.10.0, `createWorkspace` no se probaba montado: arrastra el editor,
// la barra, una docena de paneles y el backend. Aquí se monta de verdad con
// todo eso simulado, porque la lógica que más importa de la 0.11.0 vive en él:
// el cambio externo decidido por contenido (RF-68), su aplazamiento durante un
// guardado, la coherencia tras mover o borrar (RF-69) y la copia al historial
// antes de recargar (RF-73).

import { beforeEach, describe, expect, it, vi } from 'vitest';

/** Objeto que responde a cualquier método con un `vi.fn()` (salvo `then`, para no parecer una promesa). */
const stub = () =>
  new Proxy(
    {},
    {
      get(target, key) {
        if (key === 'then') return undefined;
        if (!(key in target)) target[key] = vi.fn();
        return target[key];
      },
    },
  );
const factory = () => vi.fn(() => stub());

vi.mock('@codemirror/search', () => ({ openSearchPanel: vi.fn() }));
vi.mock('../bibliography/bibEntryPanel.js', () => ({ createBibEntryPanel: factory() }));
vi.mock('../editor/citationPicker.js', () => ({ createCitationPicker: factory() }));
vi.mock('../editor/imagePicker.js', () => ({ createImagePicker: factory() }));
vi.mock('../editor/symbolPicker.js', () => ({ createSymbolPicker: factory() }));
vi.mock('../editor/tableDialog.js', () => ({ createTableDialog: factory() }));
vi.mock('../editor/cetzAssistant.js', () => ({ createCetzAssistant: factory() }));
vi.mock('../editor/diagramEditor.js', () => ({ createDiagramEditor: factory() }));
vi.mock('../editor/equationEditor.js', () => ({ createEquationEditor: factory() }));
vi.mock('../editor/sequenceEditor.js', () => ({ createSequenceEditor: factory() }));
vi.mock('../editor/ganttEditor.js', () => ({ createGanttEditor: factory() }));
vi.mock('../editor/kanbanEditor.js', () => ({ createKanbanEditor: factory() }));
vi.mock('../editor/dotEditor.js', () => ({ createDotEditor: factory() }));
vi.mock('../editor/toolbar.js', () => ({ createToolbar: factory() }));
vi.mock('../editor/toolbarActions.js', () => ({ figureActionForPath: vi.fn() }));
vi.mock('../editor/lspClient.js', () => ({ posFromLsp: vi.fn() }));
vi.mock('../editor/languageSupport.js', () => ({ detectLanguage: () => 'typst' }));
vi.mock('../editor/diagnosticsModel.js', () => ({ mergeDiagnostics: () => [], toEditorDiagnostics: () => [] }));
vi.mock('../editor/syncFlash.js', () => ({ revealAndFlash: vi.fn(), revealRangeAndFlash: vi.fn() }));

// ── Editor simulado: un texto, una ruta y un `view.dispatch` que aplica cambios ──
/** `EditorState` mínimo de una pestaña de fondo: su texto y `update({changes})`. */
function fakeState(content) {
  return {
    doc: { toString: () => content },
    update({ changes }) {
      let next = content;
      for (const change of [...changes].sort((a, b) => b.from - a.from)) {
        next = next.slice(0, change.from) + change.insert + next.slice(change.to ?? change.from);
      }
      return { state: fakeState(next) };
    },
  };
}
const fake = { content: '', path: null, options: null };
const fakeView = {
  get state() {
    return {
      doc: { length: fake.content.length, toString: () => fake.content },
      selection: { main: { from: 0, to: 0, empty: true } },
    };
  },
  dispatch({ changes }) {
    const list = Array.isArray(changes) ? changes : [changes];
    for (const change of [...list].sort((a, b) => b.from - a.from)) {
      fake.content = fake.content.slice(0, change.from) + change.insert + fake.content.slice(change.to ?? change.from);
    }
    fake.options.onChange?.(fake.content);
    fake.options.onModified?.();
  },
};
vi.mock('../editor/editor.js', () => ({
  formatCursorStatus: vi.fn(() => ''),
  formatVimModeBadge: vi.fn(() => ''),
  createEditor: (host, options) => {
    fake.options = options;
    const editor = stub();
    editor.setDocument = (content, path) => {
      fake.content = content;
      fake.path = path;
    };
    editor.setPath = vi.fn((path) => {
      fake.path = path;
    });
    editor.getContent = () => fake.content;
    editor.getPath = () => fake.path;
    // Pestañas (RF-79): el estado guardado es el texto de ese momento.
    editor.snapshot = () => ({ state: fakeState(fake.content) });
    editor.activate = (path, saved) => {
      fake.content = saved.state.doc.toString();
      fake.path = path;
    };
    editor.getView = () => fakeView;
    return editor;
  },
}));

// ── Backend simulado ───────────────────────────────────────────────────────────
const handlers = {};
const backend = {
  PROJECT_CHANGE_EVENT: 'project-file-changed',
  on: (event, handler) => {
    handlers[event] = handler;
    return () => {};
  },
  addRecentProject: vi.fn(async () => ({ ok: true })),
  copyAssetIntoProject: vi.fn(),
  exportPdf: vi.fn(),
  exportPng: vi.fn(),
  exportProjectArchive: vi.fn(),
  fileFingerprint: vi.fn(),
  fileModifiedMs: vi.fn(async () => ({ ok: true, value: 1 })),
  findProjectFolder: vi.fn(async () => ({ ok: true, value: { path: 'D:/libro', name: 'libro', reason: 'manifest', known: 'D:/libro' } })),
  historyConfigure: vi.fn(async () => ({ ok: true })),
  historySnapshot: vi.fn(async () => ({ ok: true, value: true })),
  openProject: vi.fn(),
  pickImageFile: vi.fn(),
  pickSaveTarget: vi.fn(),
  readFile: vi.fn(),
  revealInFileManager: vi.fn(),
  setProjectEntrypoint: vi.fn(async () => ({ ok: true, value: {} })),
  clearProjectEntrypoint: vi.fn(async () => ({ ok: true, value: null })),
  unwatchProject: vi.fn(async () => ({ ok: true })),
  watchProject: vi.fn(async () => ({ ok: true })),
  writeFile: vi.fn(),
};
vi.mock('../services/backend.js', () => backend);

const { createWorkspace } = await import('./workspace.js');
const { setPref } = await import('./prefs.js');

const ROOT = 'D:/libro';
const MAIN = `${ROOT}/main.typ`;
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
const onDisk = (contentHash) => ({ ok: true, value: { missing: false, modifiedMs: 5, contentHash } });

function mount({ lspClient } = {}) {
  const elements = new Proxy(
    { projectMenuItems: [], documentMenuItems: [] },
    {
      get(target, key) {
        if (!(key in target)) target[key] = document.createElement('div');
        return target[key];
      },
    },
  );
  const tree = stub();
  tree.getKnownFiles = () => [];
  const dialog = { ask: vi.fn(async () => 'keep') };
  const notify = vi.fn();
  const workspace = createWorkspace({ tree, elements, notify, dialog, lspClient });
  return { workspace, tree, dialog, notify, elements };
}

/** Workspace con `main.typ` abierto, cuya huella en disco es `h1`. */
async function openedWorkspace(options) {
  const mounted = mount(options);
  backend.openProject.mockResolvedValue({
    ok: true,
    value: { root: ROOT, name: 'libro', entrypoint: 'main.typ', isSingleFile: false, hasManifest: false },
  });
  backend.readFile.mockResolvedValue({
    ok: true,
    value: { path: MAIN, fileName: 'main.typ', content: '= Libro', modifiedMs: 1, contentHash: 'h1' },
  });
  await mounted.workspace.openProjectAt(ROOT);
  return mounted;
}

/** Simula un aviso del observador sobre el documento abierto. */
async function watcherEvent() {
  handlers['project-file-changed']({ path: MAIN, isOpenDocument: true });
  await settle();
}

beforeEach(() => {
  for (const value of Object.values(backend)) if (typeof value === 'function' && 'mockClear' in value) value.mockClear();
  localStorage.clear();
  setPref('autoSave', false);
  setPref('localHistory', true);
});

describe('«Cerrar pestaña» del menú Archivo (RF-125.7)', () => {
  it('se enciende con un documento abierto y se apaga al cerrarlo con closeDocument()', async () => {
    const { workspace, elements } = await openedWorkspace();
    const closeTab = document.createElement('button');
    elements.documentMenuItems.push(closeTab);

    workspace.renderDocumentBar();
    expect(closeTab.disabled).toBe(false);

    expect(await workspace.closeDocument()).toBe(true);
    expect(workspace.state.document).toBeNull();
    expect(closeTab.disabled).toBe(true);
  });
});

describe('de documento suelto a su carpeta (@spec RF-140)', () => {
  const CHAPTER = `${ROOT}/cap/01.typ`;
  const TABS = 'dbv-typst-tabs:D:/libro';
  const storeTabs = (tabs, active) => localStorage.setItem(TABS, JSON.stringify({ tabs, active }));

  /** Workspace con `cap/01.typ` abierto como documento suelto. */
  async function openedChapter() {
    const lspClient = stub();
    lspClient.setProjectRoot = vi.fn(async () => {});
    const mounted = mount({ lspClient });
    backend.openProject.mockImplementation(async (path) =>
      path.endsWith('.typ')
        ? { ok: true, value: { root: `${ROOT}/cap`, name: '01.typ', entrypoint: '01.typ', isSingleFile: true, hasManifest: false } }
        : { ok: true, value: { root: ROOT, name: 'libro', entrypoint: 'main.typ', isSingleFile: false, hasManifest: true, entrypointSource: 'manifest' } },
    );
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: path.split('/').at(-1), content: `= ${path}`, modifiedMs: 1, contentHash: 'h1' },
    }));
    await mounted.workspace.openProjectAt(CHAPTER);
    return { ...mounted, lspClient };
  }

  it('enseña el botón con el nombre de la carpeta solo con un documento suelto', async () => {
    const { workspace, elements } = await openedChapter();
    expect(elements.openFolderButton.textContent).toContain('libro');
    expect(elements.openFolderButton.title).toContain('D:/libro');
    expect(elements.openFolderMenuItem.disabled).toBe(false);

    await workspace.openContainingFolder();
    expect(elements.openFolderButton.classList.contains('hidden')).toBe(true);
    expect(elements.openFolderMenuItem.disabled).toBe(true);
  });

  it('conserva el documento y sus cambios sin guardar, sin releerlo ni preguntar', async () => {
    const { workspace, dialog, lspClient } = await openedChapter();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'NUEVO ' } });
    backend.readFile.mockClear();

    expect(await workspace.openContainingFolder()).toBe(true);

    expect(workspace.getRoot()).toBe(ROOT);
    expect(workspace.getEntrypoint()).toBe('main.typ');
    expect(workspace.getDocumentPath()).toBe(CHAPTER);
    expect(fake.content).toBe(`NUEVO = ${CHAPTER}`);
    expect(workspace.isDirty()).toBe(true);
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(backend.readFile).not.toHaveBeenCalled();
    // Tinymist pasa a la raíz nueva y recibe el texto sin guardar.
    expect(lspClient.setProjectRoot).toHaveBeenLastCalledWith(ROOT);
    expect(lspClient.openDocument).toHaveBeenLastCalledWith(CHAPTER, fake.content);
    expect(backend.watchProject).toHaveBeenLastCalledWith(ROOT, expect.arrayContaining([CHAPTER]));
  });

  it('suma las pestañas que el proyecto tenía, sin repetir la del documento', async () => {
    storeTabs(['main.typ', 'cap/01.typ', 'cap/02.typ'], 'main.typ');
    const { workspace } = await openedChapter();
    await workspace.openContainingFolder();
    expect(workspace.getTabs().map((tab) => tab.path)).toEqual([MAIN, `${ROOT}/cap/02.typ`, CHAPTER]);
    expect(workspace.getTabs().find((tab) => tab.active).path).toBe(CHAPTER);
    // Y se pueden activar: se leen del disco entonces.
    expect(await workspace.activateTab(MAIN)).toBe(true);
    expect(fake.content).toBe(`= ${MAIN}`);
  });

  it('un documento suelto abre el pedido, no las pestañas guardadas de esa carpeta, y no las pisa', async () => {
    localStorage.setItem('dbv-typst-tabs:D:/libro/cap', JSON.stringify({ tabs: ['99.typ'], active: '99.typ' }));
    const { workspace } = await openedChapter();
    expect(workspace.getDocumentPath()).toBe(CHAPTER);
    expect(JSON.parse(localStorage.getItem('dbv-typst-tabs:D:/libro/cap')).tabs).toEqual(['99.typ']);
  });

  it('si la carpeta no se puede abrir, avisa y el documento sigue como estaba', async () => {
    const { workspace, notify } = await openedChapter();
    backend.openProject.mockResolvedValue({ ok: false, error: { message: 'sin permiso' } });
    expect(await workspace.openContainingFolder()).toBe(false);
    expect(notify).toHaveBeenCalledWith(expect.stringContaining('sin permiso'), 'error');
    expect(workspace.state.project.isSingleFile).toBe(true);
    expect(workspace.getDocumentPath()).toBe(CHAPTER);
  });

  it('abrir un proyecto con un documento delante conserva sus demás pestañas', async () => {
    storeTabs(['main.typ'], 'main.typ');
    const { workspace } = await openedChapter();
    await workspace.openProjectAt(ROOT, { activate: CHAPTER });
    expect(workspace.getDocumentPath()).toBe(CHAPTER);
    expect(workspace.getTabs().map((tab) => tab.path).sort()).toEqual([CHAPTER, MAIN].sort());
  });
});

describe('cambio externo decidido por contenido (RF-68)', () => {
  it('un aviso con el mismo contenido no pregunta ni recarga, aunque haya cambios sin guardar', async () => {
    const { dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 7, to: 7, insert: ' nuevo' } });
    backend.readFile.mockClear();
    backend.fileFingerprint.mockResolvedValue(onDisk('h1'));

    await watcherEvent();

    expect(dialog.ask).not.toHaveBeenCalled();
    expect(backend.readFile).not.toHaveBeenCalled();
  });

  it('un cambio real con cambios locales pregunta UNA vez, aunque lleguen más avisos con el diálogo abierto', async () => {
    const { dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'x' } });
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    let answer;
    dialog.ask.mockImplementationOnce(() => new Promise((resolve) => (answer = resolve)));

    await watcherEvent();
    await watcherEvent();
    await watcherEvent();
    expect(dialog.ask).toHaveBeenCalledTimes(1);

    answer('keep');
    await settle();
    // «Conservar lo mío»: el mismo cambio ya visto no vuelve a preguntar.
    await watcherEvent();
    expect(dialog.ask).toHaveBeenCalledTimes(1);
  });

  it('un cambio real sin cambios locales recarga en silencio', async () => {
    const { dialog } = await openedWorkspace();
    backend.readFile.mockClear();
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    await watcherEvent();
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(backend.readFile).toHaveBeenCalledWith(MAIN);
  });

  it('un aviso que llega en pleno guardado se aplaza y, si era el eco de ese guardado, no pregunta (R-C1)', async () => {
    const { workspace, dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'x' } });
    backend.fileFingerprint.mockResolvedValueOnce(onDisk('h1'));
    let finishWrite;
    backend.writeFile.mockImplementationOnce(() => new Promise((resolve) => (finishWrite = resolve)));

    const saving = workspace.save();
    await settle();
    // El disco ya tiene lo nuevo (h2) y aún no conocemos esa huella.
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    await watcherEvent();
    expect(dialog.ask).not.toHaveBeenCalled();

    finishWrite({ ok: true, value: { modifiedMs: 9, contentHash: 'h2' } });
    await saving;
    await settle();
    expect(dialog.ask).not.toHaveBeenCalled();
  });

  it('si el fichero desaparece, avisa una vez y deja el texto como modificado', async () => {
    const { notify, dialog } = await openedWorkspace();
    backend.fileFingerprint.mockResolvedValue({ ok: true, value: { missing: true, modifiedMs: 0, contentHash: null } });
    await watcherEvent();
    await watcherEvent();
    expect(notify.mock.calls.filter(([, tone]) => tone === 'error')).toHaveLength(1);
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(fake.content).toBe('= Libro');
  });

  it('Guardar no pregunta si solo cambió la fecha, y dice al historial si es automático', async () => {
    const { workspace, dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'x' } });
    backend.fileFingerprint.mockResolvedValue({ ok: true, value: { missing: false, modifiedMs: 999, contentHash: 'h1' } });
    backend.writeFile.mockResolvedValue({ ok: true, value: { modifiedMs: 10, contentHash: 'h3' } });

    await workspace.save();
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(backend.writeFile).toHaveBeenLastCalledWith(MAIN, 'x= Libro', 'save');

    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'y' } });
    backend.fileFingerprint.mockResolvedValue(onDisk('h3'));
    await workspace.save({ auto: true });
    expect(backend.writeFile).toHaveBeenLastCalledWith(MAIN, 'yx= Libro', 'auto');
  });
});

describe('coherencia tras mover o borrar (RF-69)', () => {
  it('mover el documento abierto (y principal) cambia su ruta sin recargarlo ni perder los cambios', async () => {
    const { workspace, tree } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'sin guardar ' } });
    backend.readFile.mockClear();
    const moved = [{ from: MAIN, to: `${ROOT}/libro.typ` }];

    await workspace.applyPathMoves(moved);

    expect(workspace.getDocumentPath()).toBe(`${ROOT}/libro.typ`);
    expect(fake.path).toBe(`${ROOT}/libro.typ`);
    expect(fake.content).toBe('sin guardar = Libro');
    expect(workspace.isDirty()).toBe(true);
    expect(backend.readFile).not.toHaveBeenCalled();
    expect(backend.watchProject).toHaveBeenLastCalledWith(ROOT, [`${ROOT}/libro.typ`]);
    expect(workspace.getEntrypoint()).toBe('libro.typ');
    expect(tree.setEntrypointPath).toHaveBeenLastCalledWith(`${ROOT}/libro.typ`);
  });

  it('el aviso del observador por la ruta vieja, tras mover, no es un cambio externo', async () => {
    const { workspace, dialog, notify } = await openedWorkspace();
    await workspace.applyPathMoves([{ from: MAIN, to: `${ROOT}/libro.typ` }]);
    backend.fileFingerprint.mockResolvedValue(onDisk('h1'));
    await watcherEvent();
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(notify.mock.calls.filter(([, tone]) => tone === 'error')).toHaveLength(0);
  });

  it('una operación propia en curso silencia el «ya no existe»', async () => {
    const { workspace, notify } = await openedWorkspace();
    backend.fileFingerprint.mockResolvedValue({ ok: true, value: { missing: true, modifiedMs: 0, contentHash: null } });
    await workspace.runOwnOperation([MAIN], async () => {
      await watcherEvent();
    });
    expect(notify.mock.calls.filter(([, tone]) => tone === 'error')).toHaveLength(0);
  });

  it('borrar la carpeta que contiene el documento abierto lo cierra y quita la marca de principal', async () => {
    const { workspace, tree } = await openedWorkspace();
    await workspace.handleDeletedPaths([ROOT + '/']);
    expect(workspace.getDocumentPath()).toBe(null);
    expect(workspace.getEntrypoint()).toBe(null);
    expect(tree.setEntrypointPath).toHaveBeenLastCalledWith(null);
  });
});

describe('historial local (RF-73)', () => {
  it('«Recargar desde disco» con cambios guarda antes el contenido del editor', async () => {
    const { dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'mío ' } });
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    dialog.ask.mockResolvedValueOnce('reload');

    await watcherEvent();
    await settle();

    expect(backend.historySnapshot).toHaveBeenCalledWith(MAIN, 'mío = Libro', 'reload');
    expect(backend.historySnapshot.mock.invocationCallOrder[0]).toBeLessThan(backend.readFile.mock.invocationCallOrder.at(-1));
  });

  it('con el historial apagado no se guarda nada antes de recargar', async () => {
    setPref('localHistory', false);
    const { dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'mío ' } });
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    dialog.ask.mockResolvedValueOnce('reload');
    await watcherEvent();
    await settle();
    expect(backend.historySnapshot).not.toHaveBeenCalled();
  });

  it('abrir un proyecto le dice al historial cuál es y si está activo', async () => {
    await openedWorkspace();
    expect(backend.historyConfigure).toHaveBeenCalledWith(ROOT, true);
  });

  it('restaurar una versión la pone en el editor como cambio sin guardar, sin escribir', async () => {
    const { workspace } = await openedWorkspace();
    await workspace.restoreVersion(MAIN, '= Versión antigua');
    expect(fake.content).toBe('= Versión antigua');
    expect(workspace.isDirty()).toBe(true);
    expect(backend.writeFile).not.toHaveBeenCalled();
  });
});

describe('diagnósticos de Tinymist en su fichero (RF-85)', () => {
  // Respuesta capturada de Tinymist 0.15.8 (sonda 5): con solo `main.typ`
  // abierto, publica el error de `cap/uno.typ`.
  const CAP = `${ROOT}/cap/uno.typ`;
  const capDiagnostic = { message: 'unexpected argument: widht', range: { start: { line: 2, character: 5 }, end: { line: 2, character: 15 } }, severity: 1, source: 'typst' };

  function fakeLsp() {
    const byPath = new Map();
    const lsp = stub();
    lsp.setProjectRoot = vi.fn(async () => {});
    lsp.getDiagnostics = (path) => byPath.get(path) ?? [];
    lsp.setDiagnosticsHandler = (handler) => {
      lsp.publish = (path, diagnostics) => {
        byPath.set(path, diagnostics);
        handler();
      };
    };
    return lsp;
  }

  it('un error de otro fichero no se pinta ni se cuenta en el documento abierto', async () => {
    const lspClient = fakeLsp();
    const { workspace } = await openedWorkspace({ lspClient });
    const counts = [];
    workspace.setListener('diagnosticsUpdated', (list) => counts.push(list.length));

    lspClient.publish(CAP, [capDiagnostic]);
    expect(counts.at(-1)).toBe(0);

    backend.readFile.mockResolvedValueOnce({
      ok: true,
      value: { path: CAP, fileName: 'uno.typ', content: '= Uno\nTexto.\n#box(widht: 1cm)[x]\n', modifiedMs: 1, contentHash: 'c1' },
    });
    await workspace.openDocument(CAP);
    expect(counts.at(-1)).toBe(1);
  });
});

describe('documento principal en el manifiesto (RF-83)', () => {
  const LIBRO = `${ROOT}/libro.typ`;

  /** Abre el proyecto con el principal y su origen que devolvería el backend. */
  async function openWith(entrypoint, entrypointSource) {
    const mounted = mount();
    backend.openProject.mockResolvedValue({
      ok: true,
      value: { root: ROOT, name: 'libro', entrypoint, entrypointSource, isSingleFile: false, hasManifest: entrypointSource === 'manifest' },
    });
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: path.split('/').pop(), content: '= x', modifiedMs: 1, contentHash: 'h1' },
    }));
    await mounted.workspace.openProjectAt(ROOT);
    return mounted;
  }

  it('al abrir, el principal del manifiesto manda sobre la elección guardada en este equipo', async () => {
    localStorage.setItem(`dbv-typst-entrypoint:${ROOT}`, 'otro.typ');
    const { workspace } = await openWith('libro.typ', 'manifest');
    expect(workspace.getEntrypoint()).toBe('libro.typ');
    expect(workspace.getDocumentPath()).toBe(LIBRO);
  });

  it('sin principal en el manifiesto, la elección guardada en este equipo manda sobre la heurística', async () => {
    localStorage.setItem(`dbv-typst-entrypoint:${ROOT}`, 'libro.typ');
    const { workspace } = await openWith('main.typ', 'heuristic');
    expect(workspace.getEntrypoint()).toBe('libro.typ');
  });

  it('marcar el principal lo escribe en el manifiesto y en este equipo', async () => {
    const { workspace, notify } = await openWith('main.typ', 'heuristic');
    expect(workspace.setEntrypoint(LIBRO)).toBe('libro.typ');
    await workspace.whenEntrypointSaved();
    expect(backend.setProjectEntrypoint).toHaveBeenCalledWith(ROOT, 'libro.typ');
    expect(localStorage.getItem(`dbv-typst-entrypoint:${ROOT}`)).toBe('libro.typ');
    expect(notify.mock.calls.filter(([, tone]) => tone === 'error')).toHaveLength(0);
  });

  it('si el manifiesto no se puede escribir, avisa una sola vez y queda recordado en este equipo', async () => {
    const { workspace, notify } = await openWith('main.typ', 'heuristic');
    backend.setProjectEntrypoint.mockResolvedValue({ ok: false, error: { kind: 'denied', message: 'settings' } });
    workspace.setEntrypoint(LIBRO);
    await workspace.whenEntrypointSaved();
    workspace.setEntrypoint(MAIN);
    await workspace.whenEntrypointSaved();
    expect(notify.mock.calls.filter(([, tone]) => tone === 'error')).toHaveLength(1);
    expect(workspace.getEntrypoint()).toBe('main.typ');
    expect(localStorage.getItem(`dbv-typst-entrypoint:${ROOT}`)).toBe('main.typ');
    backend.setProjectEntrypoint.mockResolvedValue({ ok: true, value: {} });
  });

  it('renombrar el principal declarado en el manifiesto lo actualiza allí', async () => {
    const { workspace } = await openWith('libro.typ', 'manifest');
    await workspace.applyPathMoves([{ from: LIBRO, to: `${ROOT}/tomo.typ` }]);
    expect(backend.setProjectEntrypoint).toHaveBeenCalledWith(ROOT, 'tomo.typ');
  });

  it('renombrar un principal que solo era heurístico no crea manifiesto', async () => {
    const { workspace } = await openWith('main.typ', 'heuristic');
    await workspace.applyPathMoves([{ from: MAIN, to: LIBRO }]);
    expect(workspace.getEntrypoint()).toBe('libro.typ');
    expect(backend.setProjectEntrypoint).not.toHaveBeenCalled();
  });

  it('eliminar el principal declarado en el manifiesto lo quita de allí', async () => {
    const { workspace } = await openWith('libro.typ', 'manifest');
    await workspace.handleDeletedPaths([LIBRO]);
    expect(backend.clearProjectEntrypoint).toHaveBeenCalledWith(ROOT);
    expect(workspace.getEntrypoint()).toBe(null);
  });
});

describe('cerrar el documento (Cmd+W en macOS, R-T7)', () => {
  it('con cambios sin guardar pregunta y, si se cancela, no cierra', async () => {
    const { workspace, dialog } = await openedWorkspace();
    fakeView.dispatch({ changes: { from: 0, to: 0, insert: 'x' } });
    dialog.ask.mockResolvedValueOnce('cancel');
    expect(await workspace.closeDocument()).toBe(false);
    expect(workspace.getDocumentPath()).toBe(MAIN);
  });

  it('sin cambios cierra sin preguntar y deja el editor vacío', async () => {
    const { workspace, dialog } = await openedWorkspace();
    expect(await workspace.closeDocument()).toBe(true);
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(workspace.getDocumentPath()).toBe(null);
    expect(fake.content).toBe('');
  });
});

describe('pestañas: núcleo del workspace (RF-79)', () => {
  const CAP = `${ROOT}/cap/uno.typ`;
  const DOS = `${ROOT}/cap/dos.typ`;
  const files = { [MAIN]: '= Libro', [CAP]: '= Uno', [DOS]: '= Dos' };

  async function withThreeFiles() {
    const mounted = await openedWorkspace();
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: path.split('/').pop(), content: files[path], modifiedMs: 1, contentHash: 'h1' },
    }));
    backend.fileFingerprint.mockResolvedValue(onDisk('h1'));
    backend.writeFile.mockResolvedValue({ ok: true, value: { modifiedMs: 2, contentHash: 'h2' } });
    return mounted;
  }

  it('abrir otro fichero lo abre en otra pestaña sin preguntar y conserva los cambios de la anterior', async () => {
    const { workspace, dialog } = await withThreeFiles();
    fakeView.dispatch({ changes: { from: 7, to: 7, insert: ' sin guardar' } });

    await workspace.openDocument(CAP);
    expect(dialog.ask).not.toHaveBeenCalled();
    expect(workspace.getTabs().map((tab) => [tab.fileName, tab.active, tab.dirty])).toEqual([
      ['main.typ', false, true],
      ['uno.typ', true, false],
    ]);

    await workspace.activateTab(MAIN);
    expect(fake.content).toBe('= Libro sin guardar');
    expect(workspace.isDirty()).toBe(true);
  });

  it('abrir un fichero ya abierto solo activa su pestaña, sin volver a leerlo', async () => {
    const { workspace } = await withThreeFiles();
    await workspace.openDocument(CAP);
    backend.readFile.mockClear();
    await workspace.openDocument(MAIN);
    expect(backend.readFile).not.toHaveBeenCalled();
    expect(workspace.getDocumentPath()).toBe(MAIN);
  });

  it('la vista previa compila también los cambios sin guardar de las pestañas de fondo', async () => {
    const { workspace } = await withThreeFiles();
    await workspace.openDocument(CAP);
    fakeView.dispatch({ changes: { from: 5, to: 5, insert: ' editado' } });
    await workspace.openDocument(DOS);
    expect(workspace.getCompileTarget().otherDirty).toEqual([{ path: CAP, content: '= Uno editado' }]);
  });

  it('el guardado automático guarda también la pestaña de fondo modificada (R-T5)', async () => {
    setPref('autoSave', true);
    const { workspace } = await withThreeFiles();
    await workspace.openDocument(CAP);
    fakeView.dispatch({ changes: { from: 5, to: 5, insert: ' editado' } });
    await workspace.openDocument(DOS);
    await settle();
    await settle();
    expect(backend.writeFile).toHaveBeenCalledWith(CAP, '= Uno editado', 'auto');
    expect(workspace.hasUnsavedChanges()).toBe(false);
  });

  it('cerrar la ventana o el proyecto con una pestaña de fondo modificada pregunta, nombrándola (R-T5)', async () => {
    const { workspace, dialog } = await withThreeFiles();
    await workspace.openDocument(CAP);
    fakeView.dispatch({ changes: { from: 5, to: 5, insert: ' editado' } });
    await workspace.openDocument(DOS);
    expect(workspace.isDirty()).toBe(false);
    expect(workspace.hasUnsavedChanges()).toBe(true);

    dialog.ask.mockResolvedValueOnce('cancel');
    expect(await workspace.closeProject()).toBe(false);
    expect(dialog.ask).toHaveBeenCalledWith(expect.objectContaining({ text: 'uno.typ' }));
  });

  it('cerrar una pestaña de fondo con cambios pregunta; la activa no cambia', async () => {
    const { workspace, dialog } = await withThreeFiles();
    await workspace.openDocument(CAP);
    fakeView.dispatch({ changes: { from: 5, to: 5, insert: ' editado' } });
    await workspace.openDocument(DOS);

    dialog.ask.mockResolvedValueOnce('cancel');
    expect(await workspace.closeTab(CAP)).toBe(false);
    dialog.ask.mockResolvedValueOnce('discard');
    expect(await workspace.closeTab(CAP)).toBe(true);
    expect(workspace.getTabs().map((tab) => tab.fileName)).toEqual(['main.typ', 'dos.typ']);
    expect(workspace.getDocumentPath()).toBe(DOS);
  });

  it('cerrar la pestaña activa activa su vecina de la derecha, o la de la izquierda', async () => {
    const { workspace } = await withThreeFiles();
    await workspace.openDocument(CAP);
    await workspace.openDocument(DOS);
    await workspace.activateTab(CAP);
    await workspace.closeTab(CAP);
    expect(workspace.getDocumentPath()).toBe(DOS);
    await workspace.closeTab(DOS);
    expect(workspace.getDocumentPath()).toBe(MAIN);
    expect(fake.content).toBe('= Libro');
  });

  it('Ctrl+Tab recorre las pestañas en círculo', async () => {
    const { workspace } = await withThreeFiles();
    await workspace.openDocument(CAP);
    await workspace.cycleTab(1);
    expect(workspace.getDocumentPath()).toBe(MAIN);
    await workspace.cycleTab(-1);
    expect(workspace.getDocumentPath()).toBe(CAP);
  });

  it('al reabrir el proyecto se restauran las pestañas; solo se lee la activa', async () => {
    const first = await withThreeFiles();
    await first.workspace.openDocument(CAP);
    await first.workspace.openDocument(DOS);
    await first.workspace.activateTab(CAP);

    const second = mount();
    backend.readFile.mockClear();
    await second.workspace.openProjectAt(ROOT);
    expect(second.workspace.getTabs().map((tab) => [tab.fileName, tab.active])).toEqual([
      ['main.typ', false],
      ['uno.typ', true],
      ['dos.typ', false],
    ]);
    expect(backend.readFile.mock.calls.map(([path]) => path)).toEqual([CAP]);

    await second.workspace.activateTab(DOS);
    expect(fake.content).toBe('= Dos');
  });
});

describe('pestañas de fondo: observador y referencias (RF-79, R-T3, R-T4)', () => {
  const CAP = `${ROOT}/cap/uno.typ`;
  const disk = { [MAIN]: '= Libro', [CAP]: '= Uno' };

  async function withBackgroundCap({ edited = false } = {}) {
    const mounted = await openedWorkspace();
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: path.split('/').pop(), content: disk[path], modifiedMs: 1, contentHash: 'h1' },
    }));
    await mounted.workspace.openDocument(CAP);
    if (edited) fakeView.dispatch({ changes: { from: 5, to: 5, insert: ' mío' } });
    await mounted.workspace.activateTab(MAIN);
    return mounted;
  }

  it('el observador vigila todas las pestañas abiertas', async () => {
    await withBackgroundCap();
    expect(backend.watchProject).toHaveBeenLastCalledWith(ROOT, [MAIN, CAP]);
  });

  it('un cambio externo en una pestaña de fondo sin cambios la recarga en silencio', async () => {
    const { workspace, dialog } = await withBackgroundCap();
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    disk[CAP] = '= Uno (git pull)';
    handlers['project-file-changed']({ path: CAP, isOpenDocument: true });
    await settle();
    expect(dialog.ask).not.toHaveBeenCalled();

    await workspace.activateTab(CAP);
    expect(fake.content).toBe('= Uno (git pull)');
    disk[CAP] = '= Uno';
  });

  it('un cambio externo en una pestaña de fondo con cambios pregunta, nombrándola', async () => {
    const { workspace, dialog } = await withBackgroundCap({ edited: true });
    backend.fileFingerprint.mockResolvedValue(onDisk('h2'));
    dialog.ask.mockResolvedValueOnce('keep');
    handlers['project-file-changed']({ path: CAP, isOpenDocument: true });
    await settle();
    expect(dialog.ask).toHaveBeenCalledWith(expect.objectContaining({ titleKey: 'conflict.title', text: CAP }));

    await workspace.activateTab(CAP);
    expect(fake.content).toBe('= Uno mío');
  });

  it('las ediciones de referencias a una pestaña de fondo cambian su texto, no su disco (R-T3)', async () => {
    const { workspace } = await withBackgroundCap({ edited: true });
    const snapshot = workspace.getOpenDocumentsSnapshot();
    expect(snapshot).toEqual([
      { path: MAIN, content: '= Libro' },
      { path: CAP, content: '= Uno mío' },
    ]);
    backend.writeFile.mockClear();

    workspace.applyBufferEdits([{ from: 0, to: 1, insert: '==' }], CAP);

    expect(backend.writeFile).not.toHaveBeenCalled();
    expect(workspace.getTabs().find((tab) => tab.path === CAP).dirty).toBe(true);
    await workspace.activateTab(CAP);
    expect(fake.content).toBe('== Uno mío');
  });
});

describe('barra de pestañas en el workspace (RF-79, RF-65)', () => {
  it('pinta las pestañas y desambigua dos ficheros con el mismo nombre', async () => {
    const mounted = await openedWorkspace();
    const A = `${ROOT}/cap1/intro.typ`;
    const B = `${ROOT}/cap2/intro.typ`;
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: 'intro.typ', content: '=', modifiedMs: 1, contentHash: 'h1' },
    }));
    await mounted.workspace.openDocument(A);
    await mounted.workspace.openDocument(B);

    const names = [...mounted.elements.documentTabs.querySelectorAll('.tab__name')].map((node) => node.textContent);
    expect(names[0]).toBe('main.typ');
    expect(names[1]).not.toBe(names[2]);
    expect(names[1]).toContain('cap1');
    expect(mounted.elements.documentTabs.querySelector('.tab--active .tab__name').textContent).toBe(names[2]);
  });

  it('reordenar desde la barra cambia el orden y se recuerda', async () => {
    const mounted = await openedWorkspace();
    const CAP = `${ROOT}/cap.typ`;
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: path.split('/').pop(), content: '=', modifiedMs: 1, contentHash: 'h1' },
    }));
    await mounted.workspace.openDocument(CAP);
    mounted.workspace.moveTab(CAP, 0);
    expect(mounted.workspace.getTabs().map((tab) => tab.path)).toEqual([CAP, MAIN]);
    expect(JSON.parse(localStorage.getItem(`dbv-typst-tabs:${ROOT}`)).tabs).toEqual(['cap.typ', 'main.typ']);
  });
});

describe('hallazgos de /code-simplify (v0.12.0)', () => {
  it('una pestaña restaurada cuyo fichero ya no se puede leer se quita y se vuelve a la anterior', async () => {
    const CAP = `${ROOT}/cap.typ`;
    const first = await openedWorkspace();
    backend.readFile.mockImplementation(async (path) => ({
      ok: true,
      value: { path, fileName: path.split('/').pop(), content: path === MAIN ? '= Libro' : '= Cap', modifiedMs: 1, contentHash: 'h1' },
    }));
    await first.workspace.openDocument(CAP);
    await first.workspace.activateTab(MAIN);

    const second = mount();
    await second.workspace.openProjectAt(ROOT);
    backend.readFile.mockResolvedValue({ ok: false, error: { message: 'no existe' } });
    expect(await second.workspace.activateTab(CAP)).toBe(true);

    expect(second.workspace.getDocumentPath()).toBe(MAIN);
    expect(fake.content).toBe('= Libro');
    expect(second.workspace.getTabs().map((tab) => tab.path)).toEqual([MAIN]);
  });

  it('un .typ de fuera del proyecto (un paquete) no pasa a ser lo que compila la vista previa', async () => {
    const { workspace } = await openedWorkspace();
    const pkg = 'C:/Users/x/AppData/typst/packages/cetz/canvas.typ';
    backend.readFile.mockResolvedValue({ ok: true, value: { path: pkg, fileName: 'canvas.typ', content: '#let x = 1', modifiedMs: 1, contentHash: 'p' } });
    await workspace.openDocument(pkg, { readOnly: true });
    expect(workspace.state.previewDocument).toBe(MAIN);
    expect(workspace.getTabs().find((tab) => tab.path === pkg).readOnly).toBe(true);
  });
});
