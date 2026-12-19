// =============================================================================
// DBV Typst Editor — Qué hacer con un fichero abierto desde el sistema (RF-140)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// @spec RF-140

import { isWithinAny } from './externalChange.js';
import { isTypstPath, remapMovedPath, samePath } from './paths.js';

/**
 * Qué se hace al abrir `path` desde el sistema (doble clic, «Abrir con», consola).
 *
 * - `tab`: es del proyecto abierto; se añade una pestaña y no se cierra nada.
 * - `folder`: es de un proyecto conocido; se abre su carpeta con el fichero activo.
 * - `open`: se abre tal cual (una carpeta, o un fichero suelto).
 * @param {object} input
 * @param {string} input.path
 * @param {null | {root: string, isSingleFile: boolean}} input.project Proyecto abierto.
 * @param {string | null} input.documentPath Documento activo.
 * @param {string | null} input.known Carpeta conocida que contiene a `path`.
 * @param {boolean} input.openKnownAsFolder La preferencia.
 * @returns {{action: 'tab' | 'open', path: string} | {action: 'folder', path: string, folder: string}}
 */
export function decideSystemOpen({ path, project, documentPath, known, openKnownAsFolder }) {
  if (!isTypstPath(path)) return { action: 'open', path };
  const insideOpenFolder = Boolean(project) && !project.isSingleFile && isWithinAny(path, [project.root]);
  let decision = { action: 'open', path };
  // Con la raíz escrita como la del proyecto: el sistema puede entregarla con otras
  // mayúsculas u otro separador.
  if (insideOpenFolder) decision = { action: 'tab', path: remapMovedPath(path, [{ from: project.root, to: project.root }]) };
  else if (known && openKnownAsFolder) decision = { action: 'folder', path, folder: known };
  else if (samePath(path, documentPath)) decision = { action: 'tab', path: documentPath };
  return decision;
}
