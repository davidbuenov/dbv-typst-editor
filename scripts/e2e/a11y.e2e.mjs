// =============================================================================
// DBV Typst Editor — Accesibilidad: WCAG 2.2 AA en cada pantalla y tema
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// axe-core en cada pantalla, panel y diálogo CON CONTENIDO y en los 10 temas; el
// foco de los diálogos con pulsaciones reales; y la ventana a 320 px, que equivale
// a ampliar al 400 % una de 1280 (WCAG 1.4.10).
//
// Los fallos conocidos están en `a11y-known.json`. El banco falla si aparece uno
// nuevo y también si uno conocido ya no está: la lista solo puede encoger, y nunca
// miente. `--update` la reescribe; `--report <fichero>` guarda el detalle.
//
// axe detecta una parte de los fallos. Lo demás se revisa a mano con la lista de
// `dbv-specs-ops/docs/ACCESSIBILITY.md`.
//
// @spec RF-137

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CURATED_THEMES } from '../../src/themes/theme.js';
import { fakeBackend } from './fakeBackend.mjs';
import { findBrowser, launch } from './harness.mjs';

if (!findBrowser()) {
  console.log('  OMITIDA  sin Edge ni Chrome en el sistema (define CHROME_PATH para ejecutarla)');
  process.exit(0);
}

const KNOWN_FILE = join(dirname(fileURLToPath(import.meta.url)), 'a11y-known.json');
const AXE = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const THEMES = CURATED_THEMES.map((theme) => theme.id);
const [update, reportIndex] = [process.argv.includes('--update'), process.argv.indexOf('--report')];
/** Para probar una sola pantalla mientras se arregla: `--only ayuda`. */
const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;

const click = (id) => `document.getElementById('${id}').click();`;
const menu = (button, item) => `${click(button)} await wait(60); ${click(item)} await wait(400);`;
const CLOSE_PANELS = `document.querySelectorAll('.floating-panel:not(.hidden), .modal:not(.hidden)').forEach((p) => p.classList.add('hidden'));`;
const visible = (id) => `(() => { const n = document.getElementById('${id}'); return n && n.checkVisibility() && n.textContent.trim().length > 0; })()`;
const panel = (name, id, open, extra = {}) => ({ name, open, close: CLOSE_PANELS, expect: visible(id), root: `#${id}`, ...extra });
const toolbar = (index) => `document.querySelectorAll('#editor-toolbar button')[${index}].click(); await wait(500);`;
const toolbarBy = (id) => `document.querySelector('[data-action="${id}"]').click(); await wait(500);`;

/**
 * Cada pantalla: cómo se abre, cómo se cierra y qué tiene que haber dentro para
 * darla por abierta. `root` limita la revisión a lo que esa pantalla añade.
 */
const SCREENS = [
  { name: 'editor y vista previa', open: '', close: '', expect: `document.querySelector('.cm-line') && document.querySelector('#preview-pages svg')`, reflow: true },
  { name: 'panel Esquema', open: click('tab-outline'), close: '', expect: visible('outline-panel'), root: '#outline-panel' },
  { name: 'panel Buscar', open: `${click('tab-search')} await wait(200); const q = document.querySelector('#search-panel input'); q.value = 'texto'; q.dispatchEvent(new Event('input', { bubbles: true })); await wait(900);`, close: '', expect: visible('search-panel'), root: '#search-panel' },
  { name: 'panel Problemas', open: click('tab-problems'), close: click('tab-files'), expect: `document.querySelector('#problems-panel .problem, #problems-panel li, #problems-panel button')`, root: '#problems-panel' },
  panel('menú Archivo', 'file-menu', click('btn-file-menu')),
  panel('menú Herramientas', 'tools-menu', click('btn-tools-menu')),
  panel('menú Preferencias', 'preferences-menu', click('btn-preferences-menu')),
  panel('temas y colores', 'theme-panel', menu('btn-preferences-menu', 'pref-theme-dialog')),
  panel('fuente del editor', 'font-panel', menu('btn-preferences-menu', 'pref-editor-font')),
  panel('git', 'git-popover', `${click('git-btn')} await wait(400);`),
  panel('terminal', 'terminal-panel', menu('btn-tools-menu', 'btn-terminal')),
  panel('Python', 'python-panel', menu('btn-tools-menu', 'btn-python')),
  panel('editor de diagramas', 'diagram-panel', menu('btn-tools-menu', 'btn-tools-diagram')),
  panel('editor de ecuaciones', 'equation-panel', menu('btn-tools-menu', 'btn-tools-equation')),
  panel('editor de secuencias', 'sequence-panel', menu('btn-tools-menu', 'btn-tools-sequence')),
  panel('editor de Gantt', 'gantt-panel', menu('btn-tools-menu', 'btn-tools-gantt')),
  panel('editor Kanban', 'kanban-panel', menu('btn-tools-menu', 'btn-tools-kanban')),
  panel('editor DOT', 'dot-panel', menu('btn-tools-menu', 'btn-tools-dot')),
  panel('símbolos', 'symbol-panel', toolbarBy('symbols')),
  panel('tabla', 'table-panel', toolbarBy('table')),
  panel('CeTZ', 'cetz-panel', toolbarBy('cetz')),
  panel('citas', 'citation-panel', toolbarBy('citation')),
  panel('imágenes', 'image-panel', toolbarBy('figure')),
  panel('Universe', 'universe-panel', `${click('btn-universe')} await wait(900);`),
  panel('ayuda', 'help-panel', `${click('btn-help')} await wait(500);`),
  panel('acerca de', 'about-panel', `${click('btn-about')} await wait(300);`),
  panel('documentación de Typst', 'docs-panel', `${click('btn-help')} await wait(200); ${click('btn-help-docs')} await wait(700);`),
  panel('servidor MCP', 'mcp-panel', menu('btn-tools-menu', 'btn-mcp-server')),
  panel('conectar una IA', 'ai-connect-panel', `${menu('btn-tools-menu', 'btn-ai-connect')} await wait(600);`),
  panel('asistente de proyecto nuevo', 'wizard-dialog', menu('btn-file-menu', 'btn-new-blank-project'), { focus: ['btn-file-menu', 'btn-new-blank-project'] }),
  panel('visor de datos', 'data-panel', menu('btn-tools-menu', 'btn-tools-data')),
  panel('historial de versiones', 'history-dialog', `const row = [...document.querySelectorAll('#project-tree *')].find((n) => n.childElementCount === 0 && n.textContent.trim() === 'main.typ');
    row.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: 60, clientY: 240 })); await wait(200);
    [...document.querySelectorAll('.tree-context-menu .menu-item')].find((n) => /istorial/.test(n.textContent)).click(); await wait(500);`),
  panel('cambios sin guardar', 'choice-dialog', `const editor = document.querySelector('.cm-content'); editor.focus(); document.execCommand('insertText', false, 'x'); await wait(200); ${menu('btn-file-menu', 'btn-close-project')}`, {
    focus: ['btn-file-menu', 'btn-close-project', `const editor = document.querySelector('.cm-content'); editor.focus(); document.execCommand('insertText', false, 'x'); await wait(200);`, `document.querySelector('.cm-content').focus(); document.execCommand('undo');`],
    close: `[...document.querySelectorAll('#choice-actions button')][0].click(); await wait(100); document.querySelector('.cm-content').focus(); document.execCommand('undo');`,
  }),
  panel('nuevo capítulo', 'chapter-dialog', menu('btn-file-menu', 'btn-new-chapter'), { focus: ['btn-file-menu', 'btn-new-chapter'] }),
  {
    name: 'asistente de IA con una propuesta por revisar',
    open: `${click('btn-ai-panel')} await wait(700);
      const box = document.querySelector('#ai-panel textarea');
      box.value = 'Corrige el texto'; box.dispatchEvent(new Event('input', { bubbles: true }));
      [...document.querySelectorAll('#ai-panel .button--primary')].find((b) => b.checkVisibility()).click();
      await wait(2000);`,
    close: click('btn-ai-panel'),
    expect: `document.querySelector('#ai-panel .ai-review') && document.querySelector('#ai-panel pre') && document.querySelector('#ai-panel table')`,
    root: '#ai-panel',
  },
  { name: 'lanzador', open: `${click('btn-close-project')} await wait(400); const discard = document.querySelector('#choice-actions .button--danger'); if (discard?.checkVisibility()) discard.click(); await wait(500);`, close: '', expect: `document.querySelector('.launcher__heading')?.checkVisibility()`, reflow: true },
  panel('galería de plantillas', 'template-gallery-dialog', `${click('btn-launcher-new')} await wait(800);`, { focus: ['btn-launcher-new'] }),
];

const failures = [];
const check = (name, passed, detail = '') => {
  console.log(`${passed ? '  OK    ' : '  FALLA '} ${name}${passed || !detail ? '' : `\n         ${detail}`}`);
  if (!passed) failures.push(name);
};

const audit = (page, root) =>
  page.eval(`const r = await axe.run(${JSON.stringify(root ?? 'body')}, { runOnly: { type: 'tag', values: ${JSON.stringify(TAGS)} }, rules: { 'target-size': { enabled: true } } });
    return r.violations.flatMap((v) => v.nodes.map((n) => ({ rule: v.id, impact: v.impact, target: n.target.flat().join(' '), why: (n.any[0] ?? n.all[0] ?? n.none[0])?.message ?? v.help })));`);

const page = await launch({ backend: fakeBackend(), storage: { 'dbv-typst-lang': 'es' } });
/** `pantalla | regla | elemento` → `{why, impact, themes}`. */
const found = new Map();
const report = [];
/** Un problema que no detecta axe entra en la misma lista que los demás. */
const addFinding = (screen, rule, target, why) => found.set(`${screen} | ${rule} | ${target}`, { screen, rule, target, why, impact: 'serious', themes: THEMES });

/**
 * `focus` en una pantalla: `[botón, elemento de su menú, antes, después]`. Con el
 * teclado se abre el menú, se elige el elemento y, al cerrar, el foco tiene que
 * volver al botón.
 */
/** Con el teclado: el foco entra, no se escapa con Tab, Escape cierra y vuelve a quien lo abrió (2.4.3, 2.1.2). */
async function checkFocus(name, dialog, [opener, item, before, after]) {
  const inside = `document.getElementById('${dialog}').contains(document.activeElement)`;
  if (before) await page.eval(before);
  await page.eval(`document.getElementById('${opener}').focus()`);
  await page.key('Enter', 'Enter', 13);
  if (item) {
    await page.sleep(100);
    await page.eval(`document.getElementById('${item}').focus()`);
    await page.key('Enter', 'Enter', 13);
  }
  await page.sleep(700);
  if (!(await page.eval(`return ${inside}`))) addFinding(name, 'foco-no-entra', dialog, 'el foco se queda detrás al abrir');
  let escaped = false;
  for (let i = 0; i < 60 && !escaped; i += 1) {
    await page.key('Tab', 'Tab', 9);
    escaped = !(await page.eval(`return ${inside}`));
  }
  if (escaped) addFinding(name, 'foco-se-escapa', dialog, 'Tab sale del diálogo');
  await page.key('Escape', 'Escape', 27);
  await page.sleep(300);
  if (await page.eval(`return !document.getElementById('${dialog}').classList.contains('hidden')`)) addFinding(name, 'escape-no-cierra', dialog, 'Escape no cierra');
  if (!(await page.eval(`return document.activeElement?.id === '${opener}'`))) addFinding(name, 'foco-no-vuelve', dialog, 'al cerrar, el foco no vuelve al control que abrió');
  await page.eval(CLOSE_PANELS);
  if (after) await page.eval(after);
}

/** A 320 px nada se sale por la derecha, salvo lo que tiene su propio desplazamiento (1.4.10). */
async function checkReflow(screen) {
  await page.viewport(320, 640);
  await page.sleep(500);
  const wide = await page.eval(`return [...document.querySelectorAll('body *')].filter((n) => n.checkVisibility() && n.getBoundingClientRect().right > innerWidth + 1
    && !(function scrolls(p) { return p && p !== document.body && (/auto|scroll/.test(getComputedStyle(p).overflowX) || scrolls(p.parentElement)); })(n))
    .filter((n, _, all) => !all.includes(n.parentElement)).map((n) => n.id ? '#' + n.id : '.' + [...n.classList].join('.'))`);
  for (const target of new Set(wide)) addFinding(`${screen} a 320 px`, 'se-sale-por-la-derecha', target, 'hay que desplazarse en horizontal');
  // Y el editor sigue teniendo sitio para escribir.
  const editor = await page.eval(`const box = document.querySelector('.cm-content'); return box?.checkVisibility() ? box.getBoundingClientRect().width : null`);
  if (editor !== null && editor < 200) addFinding(`${screen} a 320 px`, 'editor-sin-sitio', '.cm-content', `${editor} px de ancho`);
  await page.viewport(1400, 900);
}

try {
  await page.eval(`${AXE}\n;window.axe = window.axe ?? axe; const s = document.createElement('style'); s.textContent = '*{transition:none!important;animation:none!important}'; document.head.append(s);`);
  for (const screen of SCREENS.filter((item) => !only || item.name.includes(only))) {
    let opened = false;
    try {
      await page.eval(screen.open);
      await page.sleep(200);
      opened = await page.eval(`return Boolean(${screen.expect})`);
    } catch (error) {
      console.log(`         ${String(error).split('\n')[0]}`);
    }
    check(`${screen.name}: se abre con contenido`, opened);
    if (opened) {
      for (const theme of THEMES) {
        await page.eval(`document.documentElement.dataset.theme = ${JSON.stringify(theme)}`);
        for (const item of await audit(page, screen.root)) {
          const key = `${screen.name} | ${item.rule} | ${item.target}`;
          const entry = found.get(key) ?? { ...item, screen: screen.name, themes: [] };
          entry.themes.push(theme);
          found.set(key, entry);
        }
      }
      await page.eval(`document.documentElement.dataset.theme = 'dark'`);
    }
    await page.eval(screen.close);
    await page.sleep(100);
    if (screen.reflow) await checkReflow(screen.name);
    if (screen.focus) await checkFocus(screen.name, screen.root.slice(1), screen.focus);
  }
  const errors = page.errors();
  check('sin excepciones en la página', errors.length === 0, errors.slice(0, 3).join('\n'));
} finally {
  await page.close();
}

report.push(...found.values());
if (reportIndex > 0) writeFileSync(process.argv[reportIndex + 1], JSON.stringify(report, null, 1));
const known = existsSync(KNOWN_FILE) ? JSON.parse(readFileSync(KNOWN_FILE, 'utf8')) : [];
const current = [...found.keys()].sort();
if (update) {
  writeFileSync(KNOWN_FILE, `${JSON.stringify(current, null, 2)}\n`);
  console.log(`\n  ${current.length} fallo(s) conocidos guardados`);
} else {
  const fresh = current.filter((key) => !known.includes(key));
  const gone = known.filter((key) => !current.includes(key) && (!only || key.split(' | ')[0].includes(only)));
  check('ningún fallo de accesibilidad nuevo', fresh.length === 0, fresh.map((key) => `${key} [${found.get(key).themes.join(', ')}] ${found.get(key).why}`).join('\n         '));
  check('la lista de fallos conocidos está al día', gone.length === 0, `ya no están (ejecuta con --update): ${gone.join('\n         ')}`);
}
console.log(`\n  ${found.size} fallo(s) en total`);
process.exit(failures.length ? 1 : 0);
