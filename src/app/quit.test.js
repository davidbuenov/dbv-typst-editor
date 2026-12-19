// =============================================================================
// DBV Typst Editor — Tests de salir de la aplicación (RF-131)
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
import { describe, expect, it, vi } from 'vitest';
import { createQuit, isQuitShortcut } from './quit.js';

describe('salir (@spec RF-131)', () => {
  const setup = (dirty, accepts) => {
    const deps = { hasUnsavedChanges: () => dirty, confirmDiscardChanges: vi.fn(async () => accepts), destroyWindow: vi.fn(async () => {}) };
    return { deps, quit: createQuit(deps) };
  };

  it('sin cambios sale sin preguntar', async () => {
    const { deps, quit } = setup(false, false);
    expect(await quit()).toBe(true);
    expect(deps.confirmDiscardChanges).not.toHaveBeenCalled();
    expect(deps.destroyWindow).toHaveBeenCalledTimes(1);
  });

  it('con cambios pregunta una vez, y cancelar no cierra nada', async () => {
    const accepted = setup(true, true);
    expect(await accepted.quit()).toBe(true);
    expect(accepted.deps.confirmDiscardChanges).toHaveBeenCalledTimes(1);
    expect(accepted.deps.destroyWindow).toHaveBeenCalledTimes(1);

    const cancelled = setup(true, false);
    expect(await cancelled.quit()).toBe(false);
    expect(cancelled.deps.destroyWindow).not.toHaveBeenCalled();
    // Y se puede volver a intentar.
    await cancelled.quit();
    expect(cancelled.deps.confirmDiscardChanges).toHaveBeenCalledTimes(2);
  });

  it('pedirlo dos veces seguidas no abre dos preguntas', async () => {
    const { deps, quit } = setup(true, true);
    await Promise.all([quit(), quit()]);
    expect(deps.confirmDiscardChanges).toHaveBeenCalledTimes(1);
    expect(deps.destroyWindow).toHaveBeenCalledTimes(1);
  });

  it('el atajo es Ctrl+Q a secas', () => {
    const event = (extra) => ({ key: 'q', ctrlKey: true, altKey: false, metaKey: false, shiftKey: false, ...extra });
    expect(isQuitShortcut(event())).toBe(true);
    expect(isQuitShortcut(event({ key: 'Q' }))).toBe(true);
    for (const extra of [{ altKey: true }, { metaKey: true }, { shiftKey: true }, { ctrlKey: false }, { key: 'w' }]) {
      expect(isQuitShortcut(event(extra))).toBe(false);
    }
  });
});
