// =============================================================================
// DBV Typst Editor — Tests de los adjuntos de la conversación
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Lo que se protege: un modelo que ve imágenes las recibe; a uno que no, solo le llegan el nombre y la ruta (un modelo
// local sin visión falla si recibe una imagen). Es canónico: solo prueba `attachments.js`.

import { describe, expect, it, vi } from 'vitest';
import { canSeeImages, imageBlocks, MAX_DROPPED_TEXT, pastedAttachments, pickedAttachments, userMessage } from '../../src/ai/attachments.js';

const IMAGE = { kind: 'image', path: 'C:/refs/foto.png', name: 'foto.png', mime: 'image/png', base64: 'iVBORw==' };
const PROVIDERS = [{ provider: 'anthropic', cloud: true }, { provider: 'ollama', cloud: false }];

describe('adjuntos de la conversación', () => {
  it('decide quién ve imágenes: lo que diga la conexión y, si no dice nada, solo los modelos de nube', () => {
    expect(canSeeImages({ provider: 'ollama', supportsImages: true }, PROVIDERS)).toBe(true);
    expect(canSeeImages({ provider: 'ollama', supportsImages: null }, PROVIDERS)).toBe(false);
    expect(canSeeImages({ provider: 'anthropic', supportsImages: null }, PROVIDERS)).toBe(true);
    expect(canSeeImages({ provider: 'anthropic', supportsImages: false }, PROVIDERS)).toBe(false);
  });

  it('con visión la imagen va dentro; sin ella, solo su nota; la ruta va siempre', () => {
    const seen = userMessage('¿Qué ves?', [IMAGE], true);
    expect(seen.images).toEqual([{ mime: 'image/png', base64: 'iVBORw==' }]);
    expect(seen.content).toContain('local file: C:/refs/foto.png');
    const blind = userMessage('¿Qué ves?', [IMAGE], false);
    expect(blind.images).toBeUndefined();
    expect(blind.content).toContain('You cannot see it');
    expect(userMessage('Hola', [], true)).toEqual({ role: 'user', content: 'Hola' });
    expect(imageBlocks([IMAGE], true)).toEqual([{ type: 'image', mimeType: 'image/png', data: 'iVBORw==' }]);
    expect(imageBlocks([IMAGE], false)).toEqual([]);
  });

  it('de lo pegado o soltado, la imagen se guarda en disco, el texto se lee y lo demás se rechaza avisando', async () => {
    const saveImage = vi.fn(async (mime, data, name) => ({ ok: true, value: { kind: 'image', path: `C:/tmp/${name}`, name, mime, base64: data } }));
    const onError = vi.fn();
    const files = [
      new File([new Uint8Array([0x89, 0x50, 0x4e, 0x47])], 'captura.png', { type: 'image/png' }),
      new File(['Una idea'], 'brief.md', { type: 'text/markdown' }),
      new File([new Uint8Array([0x47, 0x49, 0x46, 0x00])], 'anim.gif', { type: 'image/gif' }),
      new File([], 'vacio.txt'),
      new File(['a'.repeat(MAX_DROPPED_TEXT + 5)], 'largo.txt'),
    ];
    const attached = await pastedAttachments(files, { saveImage, onError });
    expect(saveImage).toHaveBeenCalledWith('image/png', 'iVBORw==', 'captura.png');
    expect(attached.map((a) => [a.kind, a.name, a.truncated])).toEqual([['image', 'captura.png', undefined], ['text', 'brief.md', false], ['text', 'largo.txt', true]]);
    expect(attached[1].content).toBe('Una idea');
    expect(attached[2].content).toHaveLength(MAX_DROPPED_TEXT);
    expect(onError).toHaveBeenCalledTimes(2);
  });

  it('lo elegido en el diálogo: lo que no se puede leer se avisa, el resto se adjunta, y cancelar no hace nada', async () => {
    const onError = vi.fn();
    const readAttachment = vi.fn(async (path) => (path.endsWith('.zip') ? { ok: false, error: { message: 'no es texto' } } : { ok: true, value: IMAGE }));
    expect(await pickedAttachments(['a.zip', 'foto.png'], { readAttachment, onError })).toEqual([IMAGE]);
    expect(onError).toHaveBeenCalledWith('no es texto');
    expect(await pickedAttachments(null, { readAttachment, onError })).toEqual([]);
  });
});
