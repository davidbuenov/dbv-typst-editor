// =============================================================================
// DBV Typst Editor — El editor en un navegador real
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Lo que jsdom no puede ver: qué se pinta de verdad. Las ligaduras se comprueban
// comparando imágenes con Cascadia Code, que viene con Windows 11; si no está
// instalada, esa comprobación se omite y se dice.
//
// @spec RF-130, RF-131

import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fakeBackend } from './fakeBackend.mjs';
import { findBrowser, launch } from './harness.mjs';

if (!findBrowser()) {
  console.log('  OMITIDA  sin Edge ni Chrome en el sistema (define CHROME_PATH para ejecutarla)');
  process.exit(0);
}

const failures = [];
const check = (name, passed, detail = '') => {
  console.log(`${passed ? '  OK    ' : '  FALLA '} ${name}${passed || !detail ? '' : `\n         ${detail}`}`);
  if (!passed) failures.push(name);
};

const shots = mkdtempSync(join(tmpdir(), 'dbv-e2e-shots-'));
const page = await launch({
  backend: fakeBackend(),
  storage: { 'dbv-typst-lang': 'es', 'dbv-typst-prefs': JSON.stringify({ editorFont: 'Cascadia Code' }) },
});

const picture = async (name) => {
  await page.sleep(300);
  await page.screenshot(join(shots, `${name}.png`));
  return readFileSync(join(shots, `${name}.png`));
};
const editorStyle = (property) => page.eval(`return getComputedStyle(document.querySelector('.cm-line')).${property}`);
const toggleLigatures = () => page.eval(`document.getElementById('pref-ligatures').click(); document.activeElement.blur();`);

try {
  // RF-130.1 y RF-130.2: de fábrica, sin ligaduras; con la preferencia, con ellas.
  check('las ligaduras vienen desactivadas', (await editorStyle('fontVariantLigatures')) === 'none');
  const installed = await page.eval(`const c = document.createElement('canvas').getContext('2d');
    const width = (font) => { c.font = '40px ' + font; return c.measureText('wiW').width; };
    return width('"Cascadia Code", serif') !== width('serif')`);
  const off = await picture('off');
  await toggleLigatures();
  check('la preferencia las activa', (await editorStyle('fontVariantLigatures')) === 'normal');
  const on = await picture('on');
  await toggleLigatures();
  const offAgain = await picture('off-again');
  if (installed) {
    check('desactivadas, `<=` se pinta como dos signos', off.equals(offAgain) && !off.equals(on), 'las imágenes no cambian al activar las ligaduras');
  } else {
    console.log('  OMITIDA  Cascadia Code no está instalada: no se compara lo que se pinta');
  }
  check('tampoco hay ligaduras fuera del editor', await page.eval(`const pre = document.createElement('pre'); const area = document.createElement('textarea'); document.body.append(pre, area);
    const none = [pre, area].every((n) => getComputedStyle(n).fontVariantLigatures === 'none'); pre.remove(); area.remove(); return none`));

  // RF-130.3: elegir la fuente en el diálogo.
  await page.eval(`document.getElementById('btn-preferences-menu').click(); await wait(60); document.getElementById('pref-editor-font').click(); await wait(400);`);
  check('el diálogo marca la fuente elegida', await page.eval(`return document.querySelector('.font-option[aria-pressed="true"]')?.dataset.font === 'Cascadia Code'`));
  await page.eval(`document.querySelector('.font-option[data-font="Arial"]').click(); await wait(300);`);
  check('la fuente elegida llega al editor', (await editorStyle('fontFamily')).startsWith('Arial'), await editorStyle('fontFamily'));
  check('la interfaz conserva la suya', !(await page.eval(`return getComputedStyle(document.getElementById('btn-file-menu')).fontFamily`)).startsWith('Arial'));
  // Con otro ancho de letra, el cursor tiene que caer donde está el texto.
  const drift = await page.eval(`document.getElementById('btn-font-close').click();
    const content = document.querySelector('.cm-content'); content.focus(); await wait(100);
    const line = [...document.querySelectorAll('.cm-line')].find((n) => n.textContent.includes('Un texto con'));
    const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    let last; while (walker.nextNode()) last = walker.currentNode;
    getSelection().collapse(last, last.length); await wait(400);
    const letter = document.createRange(); letter.setStart(last, last.length - 1); letter.setEnd(last, last.length);
    const cursor = document.querySelector('.cm-cursor-primary')?.getBoundingClientRect();
    return cursor?.height ? Math.abs(cursor.left - letter.getBoundingClientRect().right) : null`);
  check('el cursor cae donde está el texto', drift !== null && drift < 3, `desvío: ${drift} px`);

  // RF-131: Ctrl+Q con Vim activado y el cursor en el editor, y Archivo ▸ Salir.
  const destroyed = () => page.eval(`return window.__calls.filter(([cmd]) => cmd === 'plugin:window|destroy').length`);
  await page.eval(`document.getElementById('pref-vim-mode').click(); document.querySelector('.cm-content').focus(); await wait(200);`);
  await page.key('q', 'KeyQ', 81, 2);
  await page.sleep(200);
  check('Ctrl+Q sale también con el modo Vim', (await destroyed()) === 1);
  await page.eval(`document.getElementById('pref-vim-mode').click(); document.querySelector('.cm-content').focus(); document.execCommand('insertText', false, 'x'); await wait(200); document.getElementById('btn-file-menu').click(); document.getElementById('btn-quit').click(); await wait(300);`);
  check('con cambios sin guardar, Archivo ▸ Salir pregunta', (await destroyed()) === 1 && (await page.eval(`return document.getElementById('choice-dialog').checkVisibility()`)));
  await page.eval(`document.querySelector('#choice-actions button').click(); await wait(200);`);
  check('cancelar no cierra nada', (await destroyed()) === 1);

  const errors = page.errors();
  check('sin excepciones en la página', errors.length === 0, errors.slice(0, 3).join('\n'));
} finally {
  await page.close();
  rmSync(shots, { recursive: true, force: true });
}
process.exit(failures.length ? 1 : 0);
