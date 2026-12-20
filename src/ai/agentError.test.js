// =============================================================================
// DBV Typst Editor — Tests de los fallos de arranque de un agente (RF-141)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
import { describe, expect, it } from 'vitest';

import { agentErrorKind, conciseAgentMessage } from './agentError.js';

const ANTIGRAVITY = `Internal error: Failed to initialize conversation at ws://localhost:64594/. Stderr: http: panic serving 127.0.0.1:64597: parse "file://%3F/UNC/srv/docs/libro": invalid URL escape "%3F"
goroutine 61 [running]:
net/http.(*conn).serve.func1()
\tthird_party/go/gc/src/net/http/server.go:2019 +0xb1`;

describe('@spec RF-141 fallo al arrancar un agente', () => {
  it('un fallo interno no se anuncia como clave no válida', () => {
    expect(agentErrorKind({ kind: 'auth', message: ANTIGRAVITY })).toBe('agent');
  });

  it('uno de acceso sigue siendo de acceso, y las demás clases no cambian', () => {
    for (const message of ['Authentication required', 'Please log in first', 'Invalid API key', 'inicio de sesión cancelado', 'HTTP 401']) {
      expect(agentErrorKind({ kind: 'auth', message })).toBe('auth');
    }
    expect(agentErrorKind({ kind: 'network', message: 'x' })).toBe('network');
    expect(agentErrorKind(new Error('x'))).toBe('unknown');
  });

  it('quita la traza y conserva la causa', () => {
    const text = conciseAgentMessage(ANTIGRAVITY);
    expect(text).toContain('invalid URL escape "%3F"');
    expect(text).not.toContain('goroutine');
    expect(conciseAgentMessage('Error: no va\n    at run (a.js:1:2)')).toBe('Error: no va');
    expect(conciseAgentMessage('a'.repeat(900)).length).toBe(401);
    expect(conciseAgentMessage(undefined)).toBe('');
  });
});
