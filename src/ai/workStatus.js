// =============================================================================
// DBV Typst Editor — ¿Está trabajando la IA? El indicador fijo sobre el cuadro de texto
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Desde que se puede escribir con la IA trabajando, «Enviar» ya no dice si sigue en marcha. Esto lo dice siempre:
// girando mientras trabaja (con qué hace y desde cuándo no da señales), quieto si espera una respuesta de la persona, y
// con la hora al acabar, para no tener que deducirlo del silencio.

import { getLanguage, t } from './i18nBridge.js';

/** Pensando sin señales durante este tiempo, se dice cuánto hace de la última (ms). Una herramienta lenta (compilar) no cuenta. */
const QUIET_AFTER_MS = 15_000;
/** Un texto recién llegado cuenta como «escribiendo» este tiempo (ms). */
const WRITING_FOR_MS = 2000;

const make = (tag, className) => Object.assign(document.createElement(tag), { className });

/** `75` → `1 min 15 s`. */
export function duration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  return total < 60 ? `${total} s` : `${Math.floor(total / 60)} min ${total % 60} s`;
}

export function createWorkStatus() {
  const node = make('div', 'ai-status hidden');
  const spinner = make('span', 'ai-status__icon');
  spinner.setAttribute('aria-hidden', 'true');
  // Solo se anuncia el cambio de estado; el detalle cambia cada segundo.
  const state = make('span', 'ai-status__state');
  state.setAttribute('role', 'status');
  const detail = make('span', 'ai-status__detail');
  node.append(spinner, state, detail);

  let startedAt = 0;
  let lastSignal = 0;
  let lastText = 0;
  let doing = '';
  let asking = false;
  let timer = null;

  function show(kind, text, more) {
    node.className = `ai-status ai-status--${kind}`;
    // Reescribir el mismo texto haría que un lector de pantalla lo repitiera.
    if (state.textContent !== text) state.textContent = text;
    detail.textContent = more.filter(Boolean).join(' · ');
  }

  function paint() {
    const now = Date.now();
    const elapsed = duration(now - startedAt);
    if (asking) {
      show('asking', t('ai.status.asking'), [elapsed]);
      return;
    }
    const quiet = now - lastSignal;
    const what = doing || t(now - lastText < WRITING_FOR_MS ? 'ai.status.writing' : 'ai.status.thinking');
    show('working', t('ai.status.working'), [what, elapsed, !doing && quiet >= QUIET_AFTER_MS ? t('ai.status.quiet').replace('{time}', duration(quiet)) : '']);
  }

  const signal = () => {
    lastSignal = Date.now();
    if (timer) paint();
  };

  return {
    node,
    start() {
      startedAt = Date.now();
      lastSignal = startedAt;
      lastText = 0;
      doing = '';
      asking = false;
      clearInterval(timer);
      timer = setInterval(paint, 1000);
      paint();
    },
    /** La IA ha dado señales de vida; `text` si lo que llega es su respuesta. */
    signal(text = false) {
      if (text) lastText = Date.now();
      signal();
    },
    /** Qué herramienta está usando; vacío si ninguna. */
    doing(label) {
      doing = label;
      signal();
    },
    /** Hay una pregunta o un permiso esperando a la persona. */
    asking(value) {
      asking = value;
      signal();
    },
    /** @param {'done'|'stopped'|'failed'} outcome */
    end(outcome) {
      if (!timer) return;
      clearInterval(timer);
      timer = null;
      const at = new Date().toLocaleTimeString(getLanguage(), { hour: '2-digit', minute: '2-digit' });
      show(outcome, t(`ai.status.${outcome}`), [at, duration(Date.now() - startedAt)]);
    },
    /** Otra conversación: lo de la anterior no le toca. */
    clear() {
      if (!timer) node.className = 'ai-status hidden';
    },
  };
}
