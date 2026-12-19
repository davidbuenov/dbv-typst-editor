// =============================================================================
// DBV Typst Editor — Nivel de autonomía: cuánto puede hacer un agente sin preguntar (RF-132)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Un agente pide permiso por ACP para cada acción, también para leer: muchas tarjetas seguidas. La persona elige en el
// panel cuánto quiere que le pregunten. Los niveles vienen de DBV Unreal AI (REQ-115) y las defensas de «Solo lectura»,
// de dbv-md-reader (RF-58).
//
// Traído de dbv-tauri-starter (template-v0.9.0) con sus cinco niveles, por decisión del usuario (ADR-V0160-001). Instalar
// un paquete o una fuente no pasa por aquí: DBV lo pregunta en su propia ventana, también en Total.
//
// @spec RF-132
//
// Fallo seguro: lo que no se reconoce cuenta como «ejecutar», que solo el nivel Total concede sin preguntar. Solo decide
// sobre lo que el agente PREGUNTA, así que hace falta abrir la sesión en un modo que pregunte (`pickPermissionMode`).

/** De más a menos preguntas. `read` no pregunta para modificar: lo rechaza. */
export const AUTONOMY_LEVELS = ['ask', 'read', 'edit', 'auto', 'full'];
export const DEFAULT_AUTONOMY = 'edit';
/** Niveles que conceden cambios sin preguntar: la interfaz los marca como aviso. */
export const RISKY_LEVELS = ['auto', 'full'];
const AUTONOMY_KEY = 'dbv-typst-ai-autonomy';

const DECISIONS = {
  ask: { read: 'ask', modify: 'ask', execute: 'ask' },
  read: { read: 'run', modify: 'deny', execute: 'deny' },
  edit: { read: 'run', modify: 'ask', execute: 'ask' },
  auto: { read: 'run', modify: 'run', execute: 'ask' },
  full: { read: 'run', modify: 'run', execute: 'run' },
};

/** Tipos de herramienta de ACP (`toolCall.kind`) que leen o editan ficheros; borrar, mover, la red y lo demás es «ejecutar». */
const KINDS = { read: 'read', search: 'read', edit: 'modify' };

/** Qué hacer con una acción `kind` (`read`, `modify`, `execute`) en el nivel `level`: `run`, `ask` o `deny`. */
export function autonomyDecision(level, kind) {
  const row = DECISIONS[level] ?? DECISIONS[DEFAULT_AUTONOMY];
  return row[kind] ?? row.execute;
}

/** Rutas que declara la petición (ubicaciones y diffs). */
function requestPaths(call) {
  const locations = (call.locations ?? []).map((item) => item?.path);
  const diffs = (call.content ?? []).filter((item) => item?.type === 'diff').map((item) => item.path);
  return [...locations, ...diffs].filter(Boolean);
}

/**
 * Tipo de una petición de permiso y si toca algo de fuera del proyecto. Para no preguntar por una lectura o una edición
 * tiene que decir qué ficheros toca: si no dice ninguno, o lleva una orden de terminal, cuenta como «ejecutar».
 * @param {object} params los de `session/request_permission`.
 * @param {(absolute: string) => string|null} toRelative `null` si la ruta está fuera del proyecto.
 * @returns {{kind: 'read'|'modify'|'execute', outside: boolean, paths: string[]}}
 */
export function classifyRequest(params, toRelative) {
  const call = params?.toolCall ?? {};
  const relatives = requestPaths(call).map((path) => toRelative(path));
  const command = call.rawInput?.command ?? call.rawInput?.cmd;
  const known = relatives.length > 0 && !command;
  return {
    kind: known ? KINDS[call.kind] ?? 'execute' : 'execute',
    outside: relatives.includes(null),
    paths: relatives.filter((path) => path !== null),
  };
}

/**
 * Respuesta sin tarjeta para una petición, o `null` si hay que preguntar. Nunca concede algo de fuera del proyecto, ni
 * sobrescribe sin preguntar un documento con cambios sin guardar, en ningún nivel. Concede siempre «una vez», nunca
 * «siempre»: así cambiar de nivel tiene efecto en la siguiente acción.
 * @param {object} params
 * @param {{level: string, toRelative: (absolute: string) => string|null, isDirty?: (relative: string) => boolean}} deps
 * @returns {{optionId: string, denied: boolean}|null}
 */
export function autoPermission(params, { level, toRelative, isDirty = () => false }) {
  const request = classifyRequest(params, toRelative);
  const unsaved = request.kind !== 'read' && request.paths.some((path) => isDirty(path));
  const decision = autonomyDecision(level, request.kind);
  const option = (kind) => (params?.options ?? []).find((item) => item.kind === kind)?.optionId;
  const allow = option('allow_once');
  const reject = option('reject_once');
  let result = null;
  if (decision === 'deny' && reject !== undefined) result = { optionId: reject, denied: true };
  else if (decision === 'run' && !request.outside && !unsaved && allow !== undefined) result = { optionId: allow, denied: false };
  return result;
}

/**
 * Modo en que hay que abrir la sesión del agente: en «Solo lectura» uno que no edite, y en los demás uno que pregunte.
 * Sin él, el selector no sirve: un agente que no pide permiso no pasa por aquí.
 * @returns {'readOnly'|'ask'}
 */
export function requiredMode(level) {
  return level === 'read' ? 'readOnly' : 'ask';
}

/** Herramientas que se ofrecen a un modelo directo: en «Solo lectura» no puede proponer cambios. */
export function offeredTools(level, tools) {
  return tools.filter((tool) => level !== 'read' || tool.name !== 'propose_changes');
}

/** Nivel guardado, o el de por defecto si no hay o no es válido. */
export function loadAutonomy(storage = globalThis.localStorage) {
  const stored = storage?.getItem?.(AUTONOMY_KEY) ?? null;
  return AUTONOMY_LEVELS.includes(stored) ? stored : DEFAULT_AUTONOMY;
}

/** Guarda el nivel elegido; uno desconocido no se guarda. */
export function saveAutonomy(level, storage = globalThis.localStorage) {
  if (AUTONOMY_LEVELS.includes(level)) storage?.setItem?.(AUTONOMY_KEY, level);
}
