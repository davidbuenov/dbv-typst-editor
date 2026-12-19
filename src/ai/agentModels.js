// =============================================================================
// DBV Typst Editor — Modelos de los agentes: nombres y cuáles acepta cada uno
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Un agente puede retirar un modelo que la conexión tiene guardado, y la lista de su CLI puede traer modelos que su
// servidor ACP rechaza (Antigravity, 2026-12-13: `agy models` da los Orchestrator y Claude; `agy_acp_server`, no).
// Lo que vale es lo que el agente anuncia al abrir la sesión: se recuerda aquí para enseñarlo en Ajustes.

const KEY = 'dbv-agent-accepted-models';
/** Agentes cuyos ids de la lista y de la sesión coinciden. Claude anuncia alias (`opus`), que no se pueden comparar. */
const COMPARABLE = new Set(['antigravity', 'agy']);
const EFFORT_SUFFIX = /-(low|medium|high|xhigh)$/;

const KNOWN_LABELS = {
  'gpt-oss-120b': 'GPT-OSS 120B',
};

/** Nombre legible de un modelo a partir de su id: `claude-opus-5-5` → «Claude Opus 5.5». */
export function agentModelLabel(id) {
  if (KNOWN_LABELS[id]) return KNOWN_LABELS[id];
  let label = id ?? '';
  if (/^(claude|gemini)-[a-z0-9.-]+$/.test(label)) {
    label = label
      .replace(/(\d)-(?=\d{1,2}(-|$))/g, '$1.')
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  } else if (/^gpt-[a-z0-9.-]+$/.test(label)) {
    label = label.replace(/[a-z]+/g, (word) => (word === 'gpt' ? 'GPT' : word.charAt(0).toUpperCase() + word.slice(1)));
  }
  return label;
}

/** El modelo de `models` que corresponde a un id guardado, que puede llevar el esfuerzo al final. */
export function findAgentModel(models, id) {
  return models.find((m) => m.id === id) ?? models.find((m) => m.id === String(id ?? '').replace(EFFORT_SUFFIX, '')) ?? null;
}

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

/** Guarda los modelos que el agente ha anunciado en la sesión. */
export function rememberAcceptedModels(agentKey, ids) {
  if (!COMPARABLE.has(agentKey) || !ids?.length) return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...load(), [agentKey]: ids }));
  } catch {
    // Sin almacenamiento solo se pierde el aviso en Ajustes; en la conversación sigue saliendo.
  }
}

/** ¿Se sabe que el agente no acepta este modelo? Sin datos, no. */
export function isModelRefused(agentKey, id) {
  const accepted = load()[agentKey];
  return Array.isArray(accepted) && accepted.length > 0 && !accepted.includes(String(id ?? '').replace(EFFORT_SUFFIX, '')) && !accepted.includes(id);
}

/**
 * Modelo y esfuerzo en uso según las opciones de la sesión ACP.
 * @param {Array<object>} options `configOptions`.
 * @returns {{id: string, name: string, effort: string, accepted: string[]} | null}
 */
export function sessionModel(options) {
  const list = Array.isArray(options) ? options : [];
  const model = list.find((o) => o.id === 'model' || o.category === 'model');
  if (!model?.currentValue) return null;
  const effort = list.find((o) => o.category === 'thought_level' || o.id === 'effort' || o.id === 'reasoning_effort');
  const nameOf = (option) => option?.options?.find((o) => o.value === option.currentValue)?.name ?? option?.currentValue ?? '';
  return { id: model.currentValue, name: nameOf(model), effort: nameOf(effort), accepted: (model.options ?? []).map((o) => o.value) };
}
