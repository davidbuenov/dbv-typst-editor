// =============================================================================
// DBV Typst Editor — Errores que un agente escribe como si fueran su respuesta
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Antigravity escribe el fallo de su servicio («Request contains an invalid argument.») como el último mensaje del turno,
// que para el protocolo acaba bien. Aquí se reconoce para explicarlo. Solo si el mensaje ES el error, entero y corto: una
// respuesta que hable de un error no cuenta.

const MAX_LENGTH = 300;

const KINDS = [
  ['busy', /^(the )?(model|service|server)( is| was)? (currently )?(overloaded|unavailable)|^(resource (has been )?exhausted|too many requests|rate limit|quota exceeded|you have exhausted|overloaded)/i],
  ['cut', /^(the )?(stream|connection|request)( was| has been)? (interrupted|closed|reset|cancelled|timed out)|^(deadline exceeded|context deadline exceeded|unexpected end of stream)/i],
  ['service', /^request contains an invalid argument|^(an )?(internal|unknown)( server)? error|^agent (execution )?(terminated|failed)/i],
];

/**
 * Qué clase de fallo es el último mensaje de un agente: `busy` (saturado o sin cuota), `cut` (se cortó la conexión) o
 * `service` (el servicio rechazó la petición). `null` si es una respuesta normal.
 * @param {string} text Último tramo de la respuesta.
 */
export function agentFailure(text) {
  const message = String(text ?? '').trim().replace(/^(error|fatal)\s*:\s*/i, '');
  if (!message || message.length > MAX_LENGTH || message.includes('\n\n')) return null;
  return KINDS.find(([, pattern]) => pattern.test(message))?.[0] ?? null;
}
