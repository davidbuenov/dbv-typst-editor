// =============================================================================
// DBV Typst Editor — Tests de un turno con adjuntos
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Adaptado de `tests/ai/attachTurn.test.js` de dbv-tauri-starter.
//
// @spec RF-136

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { appWithAgent, appWithModel, attachmentBackend, panelButton, panelNode as $, SAMPLE_FILES, typeMessage } from './aiTestApp.js';
import { setLanguage } from '../i18n/i18n.js';
import tauriConfig from '../../src-tauri/tauri.conf.json';

beforeEach(() => {
  setLanguage('es');
  localStorage.clear();
  Element.prototype.scrollIntoView = vi.fn();
});

const chips = () => [...document.querySelectorAll('#panel .ai-panel__attachments .ai-chip')].map((n) => n.textContent);
function dispatch(target, name, data) {
  const event = new Event(name, { bubbles: true, cancelable: true });
  for (const [key, value] of Object.entries(data)) Object.defineProperty(event, key, { value });
  target.dispatchEvent(event);
  return event;
}

/** Una app con un modelo directo o un agente; cada turno acaba cuando lo dice `end`. */
async function start({ agent = false, sees = false, files, deps } = {}) {
  const backend = attachmentBackend(files);
  if (agent) return appWithAgent({ images: sees, backend, deps });
  const run = await appWithModel({ connection: { contextTokens: 32000, supportsImages: sees }, backend, deps });
  return { ...run, chats: run.requests, end: () => run.reply([{ type: 'text', text: 'Hecho.' }]) };
}
const pick = async (n = 1) => {
  $('.ai-panel__attach-files').click();
  await vi.waitFor(() => expect(chips()).toHaveLength(n));
};
const lastUser = (request) => request.messages.filter((m) => m.role === 'user').at(-1);

describe('adjuntar (RF-136)', () => {
  it('📎 adjunta con miniatura; el modelo con visión recibe la imagen y el adjunto vale para un turno', async () => {
    const run = await start({ sees: true, files: [SAMPLE_FILES.image, SAMPLE_FILES.text] });
    await pick(2);
    expect($('.ai-chip__thumb').getAttribute('src')).toBe('data:image/png;base64,iVBORw==');
    typeMessage('¿Qué ves?');
    await vi.waitFor(() => expect(run.chats).toHaveLength(1));
    expect(lastUser(run.chats[0]).images).toEqual([{ mime: 'image/png', base64: 'iVBORw==' }]);
    expect(JSON.stringify(run.chats[0].messages)).toContain('Una idea de fuera');
    run.end();
    await vi.waitFor(() => expect(chips()).toEqual([]));
  });

  it('a un modelo que no ve imágenes no se le envían, y se avisa', async () => {
    const run = await start({ sees: false });
    await pick();
    typeMessage('¿Qué ves?');
    await vi.waitFor(() => expect(run.chats).toHaveLength(1));
    expect(lastUser(run.chats[0]).images ?? []).toEqual([]);
    expect(lastUser(run.chats[0]).content).toContain('C:/refs/foto.png');
    expect($('.ai-panel__messages').textContent).toContain('no ve imágenes');
    run.end();
  });

  it('una imagen adjunta con la IA trabajando va con su mensaje, una sola vez', async () => {
    const run = await start({ agent: true, sees: true });
    typeMessage('Empieza');
    await vi.waitFor(() => expect(run.prompts).toHaveLength(1));
    await pick();
    typeMessage('Y mira esto');
    await vi.waitFor(() => expect($('.ai-queue__text')).not.toBeNull());
    expect(chips()).toEqual([]);
    await vi.waitFor(() => expect($('.ai-panel__queue').textContent).not.toContain('Enviando'));
    run.end();
    await vi.waitFor(() => expect(run.prompts).toHaveLength(2));
    expect(run.prompts[0].some((b) => b.type === 'image')).toBe(false);
    expect(run.prompts[1].filter((b) => b.type === 'image')).toEqual([{ type: 'image', mimeType: 'image/png', data: 'iVBORw==' }]);
    run.end();
    await vi.waitFor(() => expect(chips()).toEqual([]));
  });

  it('un agente que no anuncia imágenes recibe solo la ruta', async () => {
    const run = await start({ agent: true, sees: false });
    await pick();
    typeMessage('Mira');
    await vi.waitFor(() => expect(run.prompts).toHaveLength(1));
    expect(run.prompts[0].map((b) => b.type)).toEqual(['text']);
    expect(run.prompts[0][0].text).toContain('You cannot see it');
    run.end();
  });

  it('pegar una imagen la adjunta; pegar texto con su imagen (Excel) pega el texto', async () => {
    await start();
    const image = new File(['png'], 'captura.png', { type: 'image/png' });
    const paste = dispatch($('.ai-panel__input'), 'paste', { clipboardData: { files: [image], getData: () => '' } });
    expect(paste.defaultPrevented).toBe(true);
    await vi.waitFor(() => expect(chips()).toEqual(['captura.png×']));
    const excel = dispatch($('.ai-panel__input'), 'paste', { clipboardData: { files: [image], getData: () => 'A1\tB1' } });
    expect(excel.defaultPrevented).toBe(false);
  });

  it('cada adjunto se puede quitar por separado, también la página visible, que convive con ellos', async () => {
    const run = await start({ sees: true, files: [SAMPLE_FILES.image, SAMPLE_FILES.text], deps: { capturePreviewPage: async () => ({ mime: 'image/png', base64: 'PAGINA', page: 1 }) } });
    await pick(2);
    panelButton('Adjuntar la página visible').click();
    await vi.waitFor(() => expect(chips()).toEqual(['foto.png×', 'brief.md×', 'página de la vista previa×']));
    document.querySelectorAll('#panel .ai-panel__attachments .ai-chip__remove')[1].click();
    expect(chips()).toEqual(['foto.png×', 'página de la vista previa×']);
    typeMessage('Compara');
    await vi.waitFor(() => expect(run.chats).toHaveLength(1));
    expect(lastUser(run.chats[0]).images.map((i) => i.base64)).toEqual(['iVBORw==', 'PAGINA']);
    expect(lastUser(run.chats[0]).content).not.toContain('undefined');
    run.end();
    await vi.waitFor(() => expect(chips()).toEqual([]));
  });

  it('un fichero que no se puede adjuntar se explica y un texto recortado se avisa', async () => {
    const show = vi.fn();
    const run = await start({ files: [{ ...SAMPLE_FILES.text, truncated: true }], deps: { toast: { show } } });
    await pick();
    expect(show).toHaveBeenCalledWith(expect.stringContaining('solo se adjunta el principio'));
    run.backend.aiReadAttachment.mockResolvedValueOnce({ ok: false, error: { kind: 'config', message: 'brief.md: no es texto' } });
    $('.ai-panel__attach-files').click();
    await vi.waitFor(() => expect(show).toHaveBeenCalledWith('brief.md: no es texto', 'error'));
  });

  it('arrastrar a la ventana sigue abriendo documentos: `dragDropEnabled` no se toca (RF-136.4)', () => {
    expect(tauriConfig.app.windows[0].dragDropEnabled).not.toBe(false);
  });
});
