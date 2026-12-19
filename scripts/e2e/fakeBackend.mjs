// =============================================================================
// DBV Typst Editor — Backend simulado para los bancos e2e
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Un proyecto de ejemplo con contenido en cada panel: una pantalla vacía pasa
// cualquier comprobación de accesibilidad y no dice nada.
//
// @spec RF-137

const PROJECT = 'C:/demo/tesis';
const MAIN = [
  '#set text(lang: "es")',
  '= Introducción <intro>',
  '',
  'Un texto con *negrita*, `código` y una cita @knuth1984. // comentario',
  '',
  '#figure(image("foto.png"), caption: [Una figura])',
  '',
  '```vhdl',
  'if a <= b and c >= d then',
  '  q <= d;',
  'end if;',
  '```',
  '',
  '$ sum_(i=1)^n i = (n(n+1))/2 $',
].join('\n');
const entry = (name, isDir = false) => ({ name, path: `${PROJECT}/${name}`, isDir, isTypst: name.endsWith('.typ'), isEditable: !isDir });
const pageSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="595pt" height="842pt" viewBox="0 0 595 842"><rect width="595" height="842" fill="#ffffff"/><text x="70" y="90" font-size="18" fill="#000000">Introducción</text></svg>';
const template = (name, label, category) => ({
  id: name,
  name,
  version: '1.0.0',
  authors: ['DBV'],
  description: label,
  categories: [category],
  entrypoint: 'main.typ',
  thumbnail: null,
  dbv: {
    dbv_category: category,
    localization: { es: { name: label, description: `Plantilla de ${label}` }, en: { name: label, description: `${label} template` } },
    screenshots: [],
    fields: [{ key: 'titulo', label: 'Título', type: 'text', default: null, placeholder: 'Mi trabajo', validation: { required: true, maxLength: 120 }, localization: {} }],
  },
});
const connection = { id: 'c1', name: 'Ollama · qwen3:8b', provider: 'ollama', baseUrl: 'http://localhost:11434', model: 'qwen3:8b', hasKey: false, contextTokens: 16384, supportsTools: true, supportsImages: false, reasoning: false, reasoningEffort: null, maxOutputTokens: null };
const universe = (name, isTemplate) => ({ name, version: '1.2.0', description: `Ejemplo ${name}`, authors: ['Ana'], license: 'MIT', categories: ['paper'], keywords: ['demo'], disciplines: [], compiler: null, repository: null, updatedAt: 1760000000, isTemplate, template: isTemplate ? { path: 'template', entrypoint: 'main.typ' } : null });

/** Respuestas fijas por comando. */
const RESPONSES = {
  app_info: { version: '0.16.0', platform: 'windows' },
  typst_version: 'typst 0.15.1',
  is_packaged_app: true,
  startup_document: PROJECT,
  get_recent_projects: [
    { path: PROJECT, name: 'tesis', entrypoint: 'main.typ', isSingleFile: false, lastOpened: 1760000000 },
    { path: 'C:/demo/nota.typ', name: 'nota.typ', entrypoint: 'nota.typ', isSingleFile: true, lastOpened: 1750000000 },
  ],
  add_recent_project: [],
  list_templates: [template('dbv-blank', 'Proyecto en blanco', 'general'), template('dbv-tfg', 'TFG', 'academico'), template('dbv-cv', 'Currículum', 'profesional')],
  fetch_universe_index: [universe('charged-ieee', true), universe('cetz', false), universe('fletcher', false)],
  file_modified_ms: 1,
  write_file: { modifiedMs: 2, contentHash: 'b' },
  file_fingerprint: { missing: false, modifiedMs: 1, contentHash: 'a' },
  open_project: { root: PROJECT, name: 'tesis', entrypoint: 'main.typ', isSingleFile: false, hasManifest: true, manifest: null, entrypointSource: 'manifest' },
  typst_compile_preview: { generation: 1, geometry: [{ widthPt: 595, heightPt: 842 }], pages: [{ index: 0, svg: pageSvg }], warnings: '', stale: false, engine: 'inproc', diagnostics: [], fallbackReason: null, outline: [{ level: 1, text: 'Introducción', page: 1, yPt: 80 }, { level: 2, text: 'Contexto', page: 1, yPt: 200 }] },
  typst_outline: [{ level: 1, text: 'Introducción', page: 1, yPt: 80 }],
  engine_diagnostics: {
    generation: 1,
    diagnostics: [
      { level: 'error', message: 'unknown variable: foo', hints: ['¿falta un import?'], file: 'main.typ', startLine: 4, startColumn: 4, endLine: 4, endColumn: 9 },
      { level: 'warning', message: 'unknown font family', hints: [], file: 'main.typ', startLine: 1, startColumn: 1, endLine: 1, endColumn: 5 },
    ],
  },
  engine_status: { mode: 'inproc' },
  engine_links: [],
  engine_search: [],
  bibliography_keys: { keys: ['knuth1984'] },
  bibliography_entries: [{ key: 'knuth1984', entryType: 'article', title: 'Literate Programming', authors: ['Knuth'], year: 1984, duplicate: false, missingRequired: false }],
  git_status: { isRepo: true, branch: 'main', ahead: 1, behind: 0, modifiedFiles: ['main.typ'], untrackedFiles: ['foto.png'], conflictedFiles: [] },
  history_list: [{ id: 1760000000000, reason: 'save', size: 900, hash: 'x' }, { id: 1750000000000, reason: 'ai', size: 800, hash: 'y' }],
  history_read: '= Introducción\n\nVersión anterior.',
  find_project_folder: { path: PROJECT, name: 'tesis', reason: 'manifest', known: PROJECT },
  list_editor_fonts: [{ name: 'Arial', monospace: false }, { name: 'Cascadia Code', monospace: true }, { name: 'Consolas', monospace: true }],
  project_images: [{ path: '/foto.png', name: 'foto.png' }],
  supported_asset_extensions: { images: ['png'], fonts: ['ttf'] },
  check_python_status: { installed: true, version: '3.12', interpreterPath: 'python', interpreterKind: 'system', hasMatplotlib: false, os: 'windows' },
  pick_data_file_dialog: `${PROJECT}/datos.csv`,
  snippets_project_files: [],
  snippets_keybindings_paths: [],
  docs_info: { typstVersion: '0.15.1', license: 'Apache-2.0', pages: 2 },
  docs_search: [{ path: 'reference/table.md', title: 'table', heading: 'Parameters', anchor: null, snippet: 'A table of items.', score: 1 }],
  docs_page: { path: 'reference/table.md', title: 'table', markdown: '# table\n\nA table of items.\n\n```typ\n#table(columns: 2)\n```' },
  mcp_launch_info: { command: 'C:/app/dbv-typst-editor.exe', store: false, appimage: false },
  ai_connections: { connections: [connection], active: 'c1', showAi: true },
  ai_providers: [
    { provider: 'ollama', baseUrl: 'http://localhost:11434', cloud: false, contextTokens: 8192, maxOutputTokens: 4096 },
    { provider: 'openAi', baseUrl: 'https://api.openai.com/v1', cloud: true, contextTokens: 128000, maxOutputTokens: 4096 },
  ],
  ai_detect: { servers: [{ provider: 'ollama', running: true, models: ['qwen3:8b'] }], tools: [] },
  ai_check_project: { diagnostics: [] },
  ai_universe_search: [],
  ai_bibliography: { references: [], total: 0, files: [] },
  ai_citation_styles: [],
  execute_python_script: { success: true, stdout: 'ok', stderr: '' },
  search_project_cmd: { files: [{ path: `${PROJECT}/main.typ`, relative: 'main.typ', matches: [{ start: { line: 4, character: 3 }, end: { line: 4, character: 8 }, preview: 'Un texto con *negrita*', previewStart: 3, previewEnd: 8, replacement: null }] }], total: 1, truncated: false, cancelled: false },
};
const FILES = {
  [`${PROJECT}/datos.csv`]: 'curso,nota\nA,7\nB,9',
  [`${PROJECT}/main.typ`]: MAIN, [`${PROJECT}/refs.bib`]: '@article{knuth1984,\n  title = {Literate Programming},\n  author = {Knuth},\n  year = {1984}\n}' };

/** Primera respuesta de la IA: propone un cambio (tarjeta de revisión). Segunda: Markdown con de todo. */
const ANSWER = ['### Resumen', '', 'Corregido, con un [enlace](https://example.com) y `código`.', '', '```typ', '#let total = 1 + 2', '```', '', '| A | B |', '| --- | --- |', '| 1 | 2 |'].join('\n');
const PROPOSAL = JSON.stringify({ summary: 'Corrige el texto', changes: [{ path: 'main.typ', action: 'edit', search: 'Un texto con', replace: 'Texto con' }] });

/**
 * Código de la función `(cmd, args)` que corre en la página.
 * @param {Record<string, unknown>} [overrides] Respuestas que sustituyen a las de siempre.
 */
export function fakeBackend(overrides = {}) {
  return `(() => {
    const responses = ${JSON.stringify({ ...RESPONSES, ...overrides })};
    const files = ${JSON.stringify(FILES)};
    const tree = ${JSON.stringify([entry('capitulos', true), entry('foto.png'), entry('main.typ'), entry('refs.bib')])};
    let chats = 0;
    return (cmd, args) => {
      if (cmd === 'read_file') {
        const path = args.path.replaceAll('\\\\', '/');
        return { path, content: files[path] ?? '= Nota\\n', dirPath: path.split('/').slice(0, -1).join('/'), fileName: path.split('/').at(-1), modifiedMs: 1, contentHash: 'a' };
      }
      if (cmd === 'list_directory') return args.path.replaceAll('\\\\', '/') === ${JSON.stringify(PROJECT)} ? tree : [];
      if (cmd === 'open_project' && /\\.typ$/.test(args.path)) return { ...responses.open_project, name: args.path.split('/').at(-1), entrypoint: args.path.split('/').at(-1), isSingleFile: true, hasManifest: false, entrypointSource: 'heuristic' };
      if (cmd === 'typst_preview_page') return responses.typst_compile_preview.pages[0];
      if (cmd === 'ai_chat') {
        chats += 1;
        const events = chats === 1
          ? [{ type: 'toolCall', id: 't1', name: 'propose_changes', arguments: ${JSON.stringify(PROPOSAL)} }, { type: 'done', stopReason: 'tool_use' }]
          : [{ type: 'text', text: ${JSON.stringify(ANSWER)} }, { type: 'done', stopReason: 'end_turn' }];
        events.forEach((event, i) => setTimeout(() => window.__emit('ai-stream', { requestId: args.requestId, ...event }), 20 + i * 10));
        return null;
      }
      return responses[cmd];
    };
  })()`;
}
