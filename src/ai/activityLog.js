// =============================================================================
// DBV Typst Editor — Lo que hace la IA en un turno, agrupado por acción
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Una línea por tipo de acción, que se actualiza en vez de repetirse: «✓ Colocar objetos en el nivel · 13». Al desplegarla
// salen las llamadas, con lo que tocaron y su error. Las consultas van en gris, los cambios destacan y los fallos se ven
// sin desplegar nada. Cada tramo de trabajo entre dos textos de la IA tiene su bloque, para conservar el orden.

import { t } from './i18nBridge.js';

/** Llamadas que se listan por acción: con cientos, las últimas bastan (los fallos se conservan siempre). */
const MAX_ITEMS = 100;
/** A partir de aquí se enseña cuánto lleva lo que está en marcha (ms). */
const SHOW_TIME_AFTER_MS = 3000;

const ICONS = { running: '●', ok: '✓', error: '⚠', denied: '✗', unknown: '·' };

const make = (tag, className, text = '') => Object.assign(document.createElement(tag), { className, textContent: text });

/**
 * @param {{append: (node: HTMLElement) => void, onRunning?: (label: string) => void}} deps Cómo poner un bloque al final de la
 *   conversación, y a quién decirle qué está en marcha (vacío si nada).
 */
export function createActivityLog({ append, onRunning = () => {} }) {
  const calls = new Map();
  const totals = new Map();
  const autoKeys = new Set();
  let block = null;
  let groups = new Map();
  let timer = null;

  /** Empieza un bloque nuevo si tras el actual ya hay otra cosa (un texto, una tarjeta…). */
  function mark() {
    if (block && !block.nextSibling) return;
    block = make('div', 'ai-acts');
    // La conversación es `aria-live`: anunciar cada llamada sería ruido. El resumen del final sí se lee.
    block.setAttribute('aria-live', 'off');
    groups = new Map();
    append(block);
  }

  function groupFor(call) {
    if (!block) mark();
    let group = groups.get(call.key);
    if (!group) {
      const node = make('details', 'ai-act');
      const summary = make('summary', 'ai-act__summary');
      const icon = make('span', 'ai-act__icon');
      icon.setAttribute('aria-hidden', 'true');
      const text = make('span', 'ai-act__text');
      const list = make('ul', 'ai-act__list');
      const auto = make('p', 'ai-act__auto');
      summary.append(icon, text);
      node.append(summary, auto, list);
      block.append(node);
      group = { key: call.key, label: call.label, kind: call.kind, node, icon, text, list, auto, calls: [] };
      groups.set(call.key, group);
    }
    return group;
  }

  const seconds = (call) => Math.round((Date.now() - call.startedAt) / 1000);

  function paintGroup(group) {
    const count = (status) => group.calls.filter((call) => call.status === status).length;
    const running = group.calls.findLast((call) => call.status === 'running');
    const errors = count('error');
    const denied = count('denied');
    const total = group.calls.length;
    const only = total === 1 ? group.calls[0] : null;
    let status = count('ok') ? 'ok' : 'unknown';
    if (denied) status = 'denied';
    if (errors) status = 'error';
    const parts = [group.label];
    const target = (running ?? only)?.target;
    if (target) parts.push(target);
    if (total > 1) parts.push(String(total));
    if (errors) parts.push(total === 1 ? t('ai.act.failedOne') : t('ai.act.failed').replace('{n}', String(errors)).replace('{total}', String(total)));
    if (denied) parts.push(denied === 1 ? t('ai.act.deniedOne') : t('ai.act.denied').replace('{n}', String(denied)));
    if (running && Date.now() - running.startedAt >= SHOW_TIME_AFTER_MS) parts.push(`${seconds(running)} s`);
    group.icon.textContent = ICONS[running ? 'running' : status];
    group.text.textContent = parts.join(' · ');
    group.node.className = `ai-act ai-act--${group.kind}${errors ? ' ai-act--error' : ''}${running ? ' ai-act--running' : ''}`;
    group.auto.textContent = autoKeys.has(group.key) ? t('ai.act.auto') : '';
  }

  function paintCall(call) {
    const text = [call.target || call.label, call.status === 'error' && call.error ? call.error : '', call.status === 'denied' ? t('ai.act.deniedOne') : ''].filter(Boolean).join(' — ');
    call.node.textContent = `${ICONS[call.status]} ${text}`;
    call.node.className = `ai-act__item ai-act__item--${call.status}`;
  }

  function tick() {
    const running = [...calls.values()].filter((call) => call.status === 'running');
    if (running.length && !timer) timer = setInterval(tick, 1000);
    else if (!running.length) {
      clearInterval(timer);
      timer = null;
    }
    for (const group of new Set(running.map((call) => call.group))) paintGroup(group);
  }

  /**
   * Añade una llamada o actualiza la que tenga ese `id`.
   * @param {{id: string, key?: string, label?: string, kind?: 'read'|'modify'|'other', target?: string, status: 'running'|'ok'|'error'|'denied', error?: string}} change
   */
  function update(change) {
    let call = calls.get(change.id);
    if (!call) {
      if (!change.key) return;
      call = { id: change.id, key: change.key, label: change.label ?? change.key, kind: change.kind ?? 'other', target: change.target ?? '', status: 'running', error: '', startedAt: Date.now(), node: make('li', '') };
      call.group = groupFor(call);
      call.group.calls.push(call);
      call.group.list.append(call.node);
      const visible = call.group.list.children;
      if (visible.length > MAX_ITEMS) [...visible].find((node) => !node.classList.contains('ai-act__item--error'))?.remove();
      calls.set(call.id, call);
    }
    // Lo que se denegó no pasa a «falló» porque el agente lo cuente después como un error suyo.
    if (call.status !== 'denied') call.status = change.status;
    if (change.error) call.error = change.error;
    // Los fallos, los primeros: entre cien llamadas no se encontrarían.
    if (call.status === 'error') call.group.list.prepend(call.node);
    if (change.target) call.target = change.target;
    paintCall(call);
    paintGroup(call.group);
    const running = [...calls.values()].findLast((other) => other.status === 'running');
    onRunning(running ? [running.label, running.target].filter(Boolean).join(': ') : '');
    tick();
  }

  return {
    mark,
    update,
    /** Estas llamadas no preguntaron (por el nivel de autonomía o porque solo consultan): se dice en el detalle. */
    auto(key) {
      if (!key || autoKeys.has(key)) return;
      autoKeys.add(key);
      for (const call of calls.values()) if (call.key === key) paintGroup(call.group);
    },
    /** Acaba el turno: lo que no contestó deja de contar el tiempo. */
    finish() {
      for (const call of calls.values()) if (call.status === 'running') update({ id: call.id, status: 'unknown' });
      clearInterval(timer);
      timer = null;
    },
    /** Qué cambió y cuánto falló, para el pie del turno. */
    summary() {
      totals.clear();
      let errors = 0;
      for (const call of calls.values()) {
        if (call.status === 'error') errors += 1;
        else if (call.kind === 'modify' && call.status !== 'denied') totals.set(call.key, { key: call.key, label: call.label, count: (totals.get(call.key)?.count ?? 0) + 1 });
      }
      return { changes: [...totals.values()].sort((a, b) => b.count - a.count), errors };
    },
  };
}
