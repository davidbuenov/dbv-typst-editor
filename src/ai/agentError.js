// =============================================================================
// DBV Typst Editor — Por qué no arranca un agente, dicho con claridad (RF-141)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// `acpSession.js` (canónico) da por problema de acceso (`auth`) cualquier fallo al abrir la sesión. Un error interno del
// agente salía así como «La clave no es válida», con toda su traza detrás.
//
// @spec RF-141

const AUTH = /\bauth|unauthori[sz]ed|\blog(ged)? ?in\b|\bsign(ed)? ?in\b|api[ _-]?key|credential|forbidden|permission denied|\b40[13]\b|sesión/i;
/** Donde empieza la traza de un fallo interno (Go, Node, Python): a la persona no le dice nada. */
const TRACE = /\s*(?:\n\s*)?(?:goroutine \d+ \[|\n\s+at \S|Traceback \(most recent call last\))/;
const MAX_LENGTH = 400;

/** El mensaje de un agente, sin su traza y con un tope de largo. */
export function conciseAgentMessage(message) {
  const text = String(message ?? '');
  const cut = text.search(TRACE);
  const head = (cut > 0 ? text.slice(0, cut) : text).trim();
  return head.length > MAX_LENGTH ? `${head.slice(0, MAX_LENGTH)}…` : head;
}

/** Clase de fallo que se enseña: `agent` si el agente falló por dentro y no por la sesión o la clave. */
export function agentErrorKind(error) {
  const kind = error?.kind ?? 'unknown';
  return kind === 'auth' && !AUTH.test(conciseAgentMessage(error.message)) ? 'agent' : kind;
}
