// =============================================================================
// DBV Typst Editor — Adjuntos de la conversación: imágenes y documentos de referencia
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Una imagen solo se envía a un modelo que la ve: uno local sin visión falla si le llega. Los demás reciben su nombre y
// su ruta, que les sirve para pasarla a una herramienta. Un adjunto es `{kind: 'image', path, name, mime, base64}` o
// `{kind: 'text', path, name, content, truncated}`, como los devuelve `attachments.rs`.

import { t } from './i18nBridge.js';

/** Extensiones que admite como imagen `attachments.rs`. */
export const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];
const PASTABLE_IMAGE = /^image\/(png|jpe?g|webp)$/i;
/** Tope de un documento soltado: el mismo que `MAX_TEXT_BYTES` de `attachments.rs`. */
export const MAX_DROPPED_TEXT = 256 * 1024;

/** ¿Es una imagen que se puede adjuntar? */
export const isAttachableImage = (file) => PASTABLE_IMAGE.test(file.type);

/** ¿Ve imágenes este modelo? Si la conexión no lo dice, los de nube sí y los locales no. */
export function canSeeImages(connection, providerInfo = []) {
  const cloud = providerInfo.find((p) => p.provider === connection.provider)?.cloud === true;
  return connection.supportsImages === true || (connection.supportsImages == null && cloud);
}

/** Lo que la IA sabe de cada imagen adjunta, la vea o no: su nombre y su ruta local. */
export function imageNotes(images, seen) {
  return images.map((image) => `Attached image "${image.name}" (local file: ${image.path}). ${seen ? 'It is included in this message.' : 'You cannot see it: only its name and path are given.'} Use the local path if a tool needs the file.`).join('\n');
}

/** El mensaje del usuario con sus imágenes: dentro si el modelo las ve; si no, solo su nota. */
export function userMessage(text, images, seen) {
  const content = images.length ? `${text}\n\n${imageNotes(images, seen)}` : text;
  return { role: 'user', content, ...(seen && images.length ? { images: images.map((image) => ({ mime: image.mime, base64: image.base64 })) } : {}) };
}

/** Bloques de imagen de ACP; ninguno si el agente no anuncia que las admite (`promptCapabilities.image`). */
export function imageBlocks(images, seen) {
  return seen ? images.map((image) => ({ type: 'image', mimeType: image.mime, data: image.base64 })) : [];
}

/** Contenido en base64 (sin el prefijo `data:…;base64,`) de un fichero; `''` si no se pudo leer. */
function readBase64(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? '').split(';base64,')[1] ?? '');
    reader.onerror = () => resolve('');
    reader.readAsDataURL(file);
  });
}

/**
 * Adjuntos de los ficheros pegados (Ctrl+V) o soltados en la conversación: cada imagen se guarda en disco con
 * `saveImage`, para que tenga ruta, y cada documento de texto se lee aquí. Lo demás se descarta avisando con `onError`.
 * @param {Iterable<File>} files
 * @param {{saveImage: Function, onError: (message: string) => void}} deps `saveImage` es `backend.aiSaveClipboardImage`.
 */
export async function pastedAttachments(files, { saveImage, onError }) {
  const results = [];
  for (const file of files ?? []) {
    const name = file.name || 'documento.txt';
    if (isAttachableImage(file)) {
      const saved = await saveImage(file.type, await readBase64(file), file.name || null);
      if (saved.ok) results.push(saved.value);
      else onError(saved.error.message);
    } else {
      const content = await file.slice(0, MAX_DROPPED_TEXT).text().catch(() => '');
      // Un cero en el primer bloque es un binario; vacío, una carpeta o un fichero sin nada que leer.
      if (!content || content.slice(0, 8192).includes('\0')) onError(t('ai.dropNotText').replace('{name}', () => name));
      else results.push({ kind: 'text', path: name, name, content, truncated: file.size > MAX_DROPPED_TEXT });
    }
  }
  return results;
}

/** Lee los ficheros elegidos en el diálogo del sistema; los que fallan se avisan con `onError`. */
export async function pickedAttachments(paths, { readAttachment, onError }) {
  const read = await Promise.all([paths ?? []].flat().map((path) => readAttachment(String(path))));
  for (const failed of read.filter((r) => !r.ok)) onError(failed.error.message);
  return read.filter((r) => r.ok).map((r) => r.value);
}
