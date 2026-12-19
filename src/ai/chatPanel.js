// =============================================================================
// DBV Typst Editor — Panel de conversación con la IA (RF-92)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Solo interfaz: la cabecera (conexión activa, conversaciones, nueva), el
// destino de lo que se envía («Local» / «Nube: …»), el indicador de contexto
// con sus elementos quitables, los mensajes (Markdown seguro, con Copiar e
// Insertar en cada bloque de código), los pasos del asistente, las propuestas
// y el campo de texto con menciones `@`. Lo que hace cada acción lo decide
// `aiApp.js` a través de los callbacks.

import { t } from '../i18n/i18n.js';
import { renderMarkdown } from '../ui/markdown.js';
import { createActivityLog } from './activityLog.js';
import { isAttachableImage } from './attachments.js';
import { createWorkStatus } from './workStatus.js';
import { looksLikeEdit } from './proposal.js';

/** Cada cuántos ms se pinta el razonamiento acumulado (agrupa los trozos que llegan muy seguidos). */
const THOUGHT_PAINT_MS = 40;
/** Con herramientas y sin ningún dato tras estos ms, «Esperando al modelo» pasa a «Preparando una propuesta» (RF-107.2). */
const PREPARING_AFTER_MS = 6000;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(label, onClick, className = 'icon-button icon-button--small', title = '') {
  const node = el('button', className, label);
  node.type = 'button';
  if (title) {
    node.title = title;
    // Un icono no dice nada en un lector de pantalla. Con texto, el nombre es el texto: si no, no responde al control por voz.
    if (!/\p{L}/u.test(label)) node.setAttribute('aria-label', title);
  }
  node.addEventListener('click', onClick);
  return node;
}

/** `@ruta` que se está escribiendo justo antes del cursor, o `null`. */
export function mentionAt(text, cursor) {
  const before = text.slice(0, cursor);
  const match = before.match(/(^|\s)@([\w./-]*)$/);
  return match ? { query: match[2], start: cursor - match[2].length - 1 } : null;
}

/** Rutas mencionadas con `@` en un mensaje que existen en el proyecto. */
export function mentionedPaths(text, files) {
  const found = new Set();
  for (const match of String(text ?? '').matchAll(/(?:^|\s)@([\w./-]+)/g)) {
    const path = match[1].replace(/[.,;:]+$/, '');
    if (files.includes(path)) found.add(path);
  }
  return [...found];
}

/**
 * @param {object} deps
 * @param {HTMLElement} deps.host
 * @param {object} deps.callbacks
 */
export function createChatPanel({ host, callbacks }) {
  host.replaceChildren();
  const header = el('div', 'ai-panel__header');
  const title = el('h2', 'ai-panel__title', t('ai.panelTitle'));
  const connection = el('select', 'form-row__input ai-panel__select');
  connection.setAttribute('aria-label', t('ai.connection'));
  connection.addEventListener('change', () => callbacks.onSelectConnection(connection.value));
  const conversations = el('select', 'form-row__input ai-panel__select');
  conversations.setAttribute('aria-label', t('ai.conversations'));
  conversations.addEventListener('change', () => callbacks.onSelectConversation(conversations.value));
  const newButton = button('＋', () => callbacks.onNewConversation(), 'icon-button icon-button--small', t('ai.newConversation'));
  const deleteButton = button('🗑', () => callbacks.onDeleteConversation(), 'icon-button icon-button--small', t('ai.deleteConversation'));
  const settingsButton = button('⚙', () => callbacks.onOpenSettings(), 'icon-button icon-button--small', t('ai.settings'));
  const closeButton = button('✕', () => callbacks.onClose(), 'icon-button icon-button--small', t('action.close'));
  const headerRow = el('div', 'ai-panel__row');
  headerRow.append(title, settingsButton, closeButton);
  const selectorsRow = el('div', 'ai-panel__row');
  selectorsRow.append(connection, conversations, newButton, deleteButton);
  header.append(headerRow, selectorsRow);

  const destination = el('div', 'ai-panel__destination');
  const warning = el('div', 'ai-panel__warning');
  const contextBar = el('div', 'ai-panel__context');
  contextBar.setAttribute('aria-label', t('ai.contextTitle'));
  const messages = el('div', 'ai-panel__messages');
  messages.setAttribute('aria-live', 'polite');
  messages.setAttribute('role', 'log');
  messages.setAttribute('aria-label', t('ai.panelTitle'));
  // Se desplaza: sin esto, quien usa solo el teclado no puede releer la conversación.
  messages.tabIndex = 0;

  const composer = el('div', 'ai-panel__composer');
  const input = el('textarea', 'ai-panel__input');
  input.rows = 3;
  input.placeholder = t('ai.inputPlaceholder');
  input.setAttribute('aria-label', t('ai.inputPlaceholder'));
  const mentionList = el('div', 'ai-panel__mentions hidden');
  mentionList.setAttribute('role', 'listbox');
  const composerActions = el('div', 'ai-panel__composer-actions');
  const attachPage = button(t('ai.attachPage'), () => callbacks.onAttachPage(), 'button button--compact button--ghost');
  // Imágenes y documentos de referencia de cualquier carpeta (RF-136).
  const attachFiles = button('📎', () => callbacks.onAttachFiles?.(), 'button button--compact button--ghost ai-panel__attach-files', t('ai.attachFiles'));
  if (!callbacks.onAttachFiles) attachFiles.classList.add('hidden');
  const attachments = el('span', 'ai-panel__attachments');
  // Nivel de autonomía: `{levels: [{id, label}], risky: [id], value(), onChange(id), hint}`.
  const autonomy = el('select', 'ai-panel__autonomy');
  if (callbacks.autonomy) {
    for (const level of callbacks.autonomy.levels) {
      const option = el('option', '', level.label);
      option.value = level.id;
      autonomy.append(option);
    }
    autonomy.value = callbacks.autonomy.value();
    autonomy.title = callbacks.autonomy.hint;
    autonomy.setAttribute('aria-label', callbacks.autonomy.hint);
    const mark = () => autonomy.classList.toggle('ai-panel__autonomy--risky', callbacks.autonomy.risky.includes(autonomy.value));
    mark();
    autonomy.addEventListener('change', () => {
      callbacks.autonomy.onChange(autonomy.value);
      mark();
    });
  } else {
    autonomy.classList.add('hidden');
  }
  const usage = el('span', 'ai-panel__usage');
  const speed = el('span', 'ai-panel__usage ai-panel__speed');
  const stopButton = button(t('ai.stop'), () => callbacks.onStop(), 'button button--compact hidden');
  const sendButton = button(t('ai.send'), () => send(), 'button button--primary button--compact');
  composerActions.append(attachFiles, attachPage, autonomy, attachments, speed, usage, stopButton, sendButton);
  // Mensajes escritos con la IA trabajando, a la espera de que los lea.
  const queue = el('div', 'ai-panel__queue hidden');
  queue.setAttribute('role', 'status');
  const status = createWorkStatus();
  composer.append(status.node, mentionList, queue, input, composerActions);
  host.append(header, destination, warning, contextBar, messages, composer);

  let files = [];
  let mentionIndex = 0;

  // Con la IA trabajando también se envía: `aiApp.js` lo pone en cola o se lo pasa ya al agente.
  function send() {
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    hideMentions();
    callbacks.onSend(text);
  }

  function hideMentions() {
    mentionList.classList.add('hidden');
    mentionList.replaceChildren();
  }

  function showMentions() {
    const mention = mentionAt(input.value, input.selectionStart);
    if (!mention) return hideMentions();
    const matches = files.filter((file) => file.toLowerCase().includes(mention.query.toLowerCase())).slice(0, 8);
    if (!matches.length) return hideMentions();
    mentionIndex = Math.min(mentionIndex, matches.length - 1);
    mentionList.replaceChildren(
      ...matches.map((file, index) => {
        const option = button(file, () => pick(file), `ai-panel__mention${index === mentionIndex ? ' is-active' : ''}`);
        option.setAttribute('role', 'option');
        return option;
      }),
    );
    mentionList.classList.remove('hidden');
    return matches;
  }

  function pick(file) {
    const mention = mentionAt(input.value, input.selectionStart);
    if (!mention) return;
    input.value = `${input.value.slice(0, mention.start)}@${file} ${input.value.slice(input.selectionStart)}`;
    hideMentions();
    input.focus();
  }

  input.addEventListener('input', () => {
    mentionIndex = 0;
    showMentions();
  });
  input.addEventListener('keydown', (event) => {
    const open = !mentionList.classList.contains('hidden');
    if (open && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      mentionIndex = Math.max(0, mentionIndex + (event.key === 'ArrowDown' ? 1 : -1));
      showMentions();
    } else if (open && (event.key === 'Enter' || event.key === 'Tab')) {
      event.preventDefault();
      mentionList.querySelectorAll('button')[mentionIndex]?.click();
    } else if (event.key === 'Escape' && open) {
      hideMentions();
    } else if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      send();
    }
  });

  // Pegar una imagen (Ctrl+V). El texto pegado sigue su curso normal. Soltar ficheros no: lo atiende la ventana entera (RF-18).
  input.addEventListener('paste', (event) => {
    const images = [...(event.clipboardData?.files ?? [])].filter(isAttachableImage);
    // Excel o Word copian a la vez el texto y una imagen de él: manda el texto.
    if (!callbacks.onPasteFiles || !images.length || event.clipboardData.getData('text/plain')) return;
    event.preventDefault();
    callbacks.onPasteFiles(images);
  });

  function scrollToEnd() {
    messages.scrollTop = messages.scrollHeight;
  }

  function codeActions(code) {
    const actions = [button(t('ai.copy'), () => callbacks.onCopy(code), 'button button--compact button--ghost')];
    // Insertar un diff entero en el documento nunca es lo que se quiere: solo se puede copiar.
    if (!looksLikeEdit(code)) actions.push(button(t('ai.insert'), () => callbacks.onInsert(code), 'button button--compact button--ghost'));
    return actions;
  }

  function renderInto(node, markdown) {
    node.replaceChildren(
      renderMarkdown(markdown, {
        codeActions,
        onDocLink: (target) => callbacks.onDocLink(target),
        onExternalLink: (url) => callbacks.onExternalLink(url),
      }),
    );
  }

  return {
    input,
    setFiles(list) {
      files = list;
    },
    setConnections(list, activeId) {
      // `modelLabel`: el modelo que se usa de verdad (un agente puede no aceptar el guardado); vacío, solo el nombre.
      connection.replaceChildren(...list.map((c) => new Option([c.name, c.modelLabel ?? c.model].filter(Boolean).join(' · '), c.id, false, c.id === activeId)));
    },
    setConversations(list, activeId) {
      conversations.replaceChildren(...list.map((c) => new Option(c.title || t('ai.untitled'), c.id, false, c.id === activeId)));
    },
    /** Avisos del modelo activo (RF-103.1): pequeño, contexto corto. Lista vacía = sin avisos. */
    setWarnings(list) {
      warning.replaceChildren(...list.map((text) => el('p', 'ai-advice', text)));
    },
    setDestination(text, cloud) {
      destination.textContent = text;
      destination.classList.toggle('ai-panel__destination--cloud', cloud);
    },
    /** Elementos del contexto (RF-92.2): cada uno se puede quitar. */
    setContext(items, onRemove) {
      contextBar.replaceChildren(el('span', 'ai-panel__context-label', t('ai.contextTitle')));
      for (const item of items) {
        const chip = el('span', `ai-chip${item.included ? '' : ' ai-chip--out'}${item.trimmed && item.included ? ' ai-chip--trimmed' : ''}`);
        chip.title = item.included ? (item.trimmed ? t('ai.chipTrimmed') : `~${item.tokens} tokens`) : t('ai.chipOut');
        chip.append(el('span', '', item.label));
        if (item.removable !== false) chip.append(button('×', () => onRemove(item.id), 'ai-chip__remove', t('ai.chipRemove')));
        contextBar.append(chip);
      }
    },
    setAttachments(list, onRemove) {
      attachments.replaceChildren(...list.map((item) => {
        const chip = el('span', 'ai-chip');
        if (item.kind === 'image') {
          const thumb = el('img', 'ai-chip__thumb');
          thumb.src = `data:${item.mime};base64,${item.base64}`;
          // Decorativa: el nombre va al lado.
          thumb.alt = '';
          chip.append(thumb);
        }
        chip.append(el('span', '', item.label), button('×', () => onRemove(item), 'ai-chip__remove', t('ai.chipRemove')));
        return chip;
      }));
    },
    setCanAttachPage(can) {
      attachPage.classList.toggle('hidden', !can);
    },
    /** `outcome`: cómo acabó (`done`, `stopped` o `failed`), para decirlo al parar. */
    setBusy(busy, outcome = 'done') {
      if (busy) status.start();
      else status.end(outcome);
      // Con la IA trabajando se puede seguir escribiendo: el mensaje le llega en cuanto puede leerlo.
      input.placeholder = t(busy ? 'ai.inputBusyPlaceholder' : 'ai.inputPlaceholder');
      stopButton.classList.toggle('hidden', !busy);
    },
    /** Hay un permiso o una pregunta esperando a la persona. */
    setAsking: (value) => status.asking(value),
    /** La IA sigue viva, aunque no haya nada que pintar (p. ej. razona). */
    signal: () => status.signal(),
    /** Mensajes en cola: `{label, hint, sending}`. «Enviar ahora» solo si hay `onSendNow` (interrumpe lo que hace la IA). */
    setQueue(items, { onSendNow = null, onRemove }) {
      queue.classList.toggle('hidden', !items.length);
      queue.replaceChildren(...items.map((item) => {
        const row = el('div', 'ai-queue__item');
        row.append(el('span', 'ai-queue__text', item.label), el('span', 'ai-queue__hint', item.hint));
        if (!item.sending) {
          if (onSendNow) row.append(button(t('ai.sendNow'), () => onSendNow(item), 'button button--compact ai-queue__now', t('ai.sendNowHint')));
          row.append(button('×', () => onRemove(item), 'ai-chip__remove', t('ai.queueRemove')));
        }
        return row;
      }));
    },
    /** Devuelve al cuadro un texto que no llegó a enviarse, delante de lo que se esté escribiendo. */
    returnToInput(text) {
      input.value = [text, input.value].filter((part) => part.trim()).join('\n\n');
    },
    setUsage(text) {
      usage.textContent = text;
    },
    /** Tokens por segundo y tiempo de la última respuesta (RF-102.1). */
    setSpeed(text) {
      speed.textContent = text;
    },
    clearMessages() {
      status.clear();
      messages.replaceChildren();
    },
    /** Sugerencias de inicio (RF-92.9). */
    showSuggestions(list) {
      const box = el('div', 'ai-panel__suggestions');
      box.append(el('p', 'ai-panel__hint', t('ai.suggestionsTitle')));
      for (const text of list) box.append(button(text, () => callbacks.onSend(text), 'button button--compact ai-panel__suggestion'));
      messages.append(box);
    },
    addUser(text) {
      messages.append(el('div', 'ai-msg ai-msg--user', text));
      scrollToEnd();
    },
    /**
     * Burbuja del asistente; devuelve funciones para ir llenándola: el texto
     * (`append`/`finish`), el indicador de actividad (RF-100.3) y el bloque
     * plegable de razonamiento (RF-100.2), que solo se muestra y nunca se guarda.
     */
    addAssistant(initial = '', { toolsOffered = false } = {}) {
      let bubble = el('div', 'ai-msg ai-msg--assistant md');
      const activityRow = el('div', 'ai-activity-row');
      const activityLine = el('div', 'ai-activity hidden');
      activityLine.setAttribute('role', 'status');
      // El contador de tiempo va aparte y fuera de la región `aria-live`: un segundo por segundo sería ruido (RF-107.2).
      const activityTime = el('span', 'ai-activity__time hidden');
      activityTime.setAttribute('aria-hidden', 'true');
      activityRow.append(activityLine, activityTime);
      const thinkBox = el('details', 'ai-think hidden');
      const thinkSummary = el('summary', 'ai-think__summary');
      const thinkText = el('div', 'ai-think__text');
      // La lista de mensajes es `aria-live`: el razonamiento no se anuncia, solo el indicador de estado (RF-100.6).
      thinkBox.setAttribute('aria-live', 'off');
      thinkBox.append(thinkSummary, thinkText);
      let body = el('div', 'ai-msg__body');
      bubble.append(activityRow, thinkBox, body);
      let text = initial;
      // Con un agente un turno entero usa una sola burbuja: si tras ella se añadió un paso o una tarjeta de permiso,
      // el texto que sigue empieza una burbuja nueva al final (orden cronológico) y `segmentStart` marca dónde.
      let segmentStart = 0;
      if (text) renderInto(body, text);
      messages.append(bubble);
      scrollToEnd();
      const continueAtEnd = () => {
        if (!bubble.nextSibling) return;
        if (!text.slice(segmentStart).trim() && thoughtStart === null) bubble.classList.add('hidden');
        bubble = el('div', 'ai-msg ai-msg--assistant md');
        body = el('div', 'ai-msg__body');
        bubble.append(activityRow, body);
        messages.append(bubble);
        segmentStart = text.length;
      };

      let activityKind = null;
      let thoughtStart = null;
      let thoughtSeconds = null;
      let timer = null;
      let pendingThought = '';
      let frame = null;
      let waitStart = null;
      let tick = null;
      let toPreparing = null;
      const stopTicking = () => {
        clearInterval(tick);
        clearTimeout(toPreparing);
        tick = null;
        toPreparing = null;
      };
      const paintWait = () => {
        activityTime.textContent = `${Math.max(0, Math.round((Date.now() - waitStart) / 1000))} s`;
      };
      const seconds = () => Math.max(0, Math.round((Date.now() - thoughtStart) / 1000));
      const flushThought = () => {
        if (frame !== null) clearTimeout(frame);
        frame = null;
        if (!pendingThought) return;
        thinkText.textContent += pendingThought;
        pendingThought = '';
        scrollToEnd();
      };
      const paintSummary = () => {
        thinkSummary.textContent = (thoughtSeconds === null ? t('ai.thinkingFor') : t('ai.thoughtFor')).replace('{s}', String(thoughtSeconds ?? seconds()));
      };

      const api = {
        text: () => text,
        /** El último tramo: lo que el agente escribió tras su último paso. */
        lastText: () => text.slice(segmentStart),
        append(chunk) {
          status.signal(true);
          continueAtEnd();
          text += chunk;
          body.textContent = text.slice(segmentStart);
          scrollToEnd();
        },
        /**
         * Qué está haciendo el modelo: `waiting`, `preparing`, `thinking`, `writing` o `null` (nada).
         * Mientras no llega nada (`waiting` y `preparing`) corre el tiempo transcurrido; con herramientas
         * y sin respuesta tras unos segundos pasa a `preparing`: un modelo local que escribe una llamada
         * larga a `propose_changes` no emite nada hasta terminarla (Ollama la entrega completa).
         */
        activity(kind) {
          if (kind === activityKind) return;
          activityKind = kind;
          stopTicking();
          activityLine.classList.toggle('hidden', !kind);
          activityLine.textContent = kind ? t(`ai.activity.${kind}`) : '';
          const counting = kind === 'waiting' || kind === 'preparing';
          activityTime.classList.toggle('hidden', !counting);
          if (!counting) {
            waitStart = null;
            return;
          }
          waitStart ??= Date.now();
          paintWait();
          tick = setInterval(paintWait, 1000);
          if (kind === 'waiting' && toolsOffered) toPreparing = setTimeout(() => api.activity('preparing'), PREPARING_AFTER_MS);
        },
        /** Un trozo de razonamiento: el bloque aparece abierto y se va llenando. */
        thinking(chunk) {
          if (thoughtStart === null) {
            thoughtStart = Date.now();
            thinkBox.classList.remove('hidden');
            thinkBox.open = true;
            paintSummary();
            timer = setInterval(paintSummary, 1000);
          }
          status.signal();
          pendingThought += chunk;
          // Un modelo que razona emite cientos de trozos por segundo: se pintan agrupados.
          if (frame === null) frame = setTimeout(flushThought, THOUGHT_PAINT_MS);
        },
        /** El razonamiento terminó: se contrae a «Pensó durante N s». */
        endThinking() {
          if (thoughtStart === null || thoughtSeconds !== null) return;
          clearInterval(timer);
          flushThought();
          thoughtSeconds = seconds();
          thinkBox.open = false;
          paintSummary();
        },
        finish(final = text) {
          // Con varios tramos, `final` (lo acumulado) no se vuelve a pintar entero: cada burbuja lleva el suyo.
          if (segmentStart === 0) text = final;
          api.endThinking();
          api.activity(null);
          const shown = text.slice(segmentStart);
          if (shown.trim()) renderInto(body, shown);
          else if (thoughtStart === null) bubble.remove();
          scrollToEnd();
        },
      };
      return api;
    },
    /** La actividad del turno que empieza, agrupada por acción. Queda en `activity` para quien añada algo. */
    startActivity() {
      const log = createActivityLog({
        onRunning: (label) => status.doing(label),
        append(node) {
          messages.append(node);
          scrollToEnd();
        },
      });
      this.activity = log;
      return log;
    },
    addStep(label) {
      messages.append(el('div', 'ai-step', `⋯ ${label}`));
      scrollToEnd();
    },
    addNote(text, tone = 'info') {
      messages.append(el('div', `ai-note ai-note--${tone}`, text));
      scrollToEnd();
    },
    addNode(node) {
      messages.append(node);
      scrollToEnd();
    },
    focus() {
      input.focus();
    },
  };
}
