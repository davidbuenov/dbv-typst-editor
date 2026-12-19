// =============================================================================
// DBV Typst Editor — Tests del tamaño de la interfaz
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// @spec RF-137

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createUiZoom, physicalPerCssPixel, readUiZoom, stepUiZoom } from './uiZoom.js';

const ok = () => vi.fn(async () => ({ ok: true, value: undefined }));
beforeEach(() => localStorage.clear());

describe('tamaño de la interfaz (RF-137)', () => {
  it('sube y baja por escalones entre el 80 y el 200 %', () => {
    expect(stepUiZoom(100, 1)).toBe(110);
    expect(stepUiZoom(100, -1)).toBe(90);
    expect(stepUiZoom(200, 1)).toBe(200);
    expect(stepUiZoom(80, -1)).toBe(80);
  });

  it('lo aplica, lo recuerda y lo recupera al arrancar', async () => {
    const onChange = vi.fn();
    const zoom = createUiZoom({ applyZoom: ok(), onChange });
    await zoom.step(1);
    await zoom.step(1);
    expect(onChange).toHaveBeenLastCalledWith(125);

    const applyZoom = ok();
    const again = createUiZoom({ applyZoom });
    await again.restore();
    expect(applyZoom).toHaveBeenCalledWith(1.25);
    await again.reset();
    expect(applyZoom).toHaveBeenLastCalledWith(1);
    expect(readUiZoom()).toBe(100);
  });

  it('a tamaño normal no toca la ventana al arrancar, y un valor guardado raro se ignora', async () => {
    const applyZoom = ok();
    await createUiZoom({ applyZoom }).restore();
    expect(applyZoom).not.toHaveBeenCalled();
    localStorage.setItem('dbv-typst-ui-zoom', '9000');
    expect(readUiZoom()).toBe(100);
  });

  it('al soltar un fichero cuenta la ampliación una sola vez', () => {
    expect(physicalPerCssPixel({ ratio: 3, percent: 150, userAgent: 'Mozilla/5.0 Chrome/140.0 Edg/140.0' })).toBe(3);
    expect(physicalPerCssPixel({ ratio: 2, percent: 150, userAgent: 'Mozilla/5.0 AppleWebKit/605 Version/18 Safari/605' })).toBe(3);
  });

  it('si la ventana no obedece, no dice ni guarda un tamaño que no hay', async () => {
    const onError = vi.fn();
    const zoom = createUiZoom({ applyZoom: async () => ({ ok: false, error: { kind: 'x', message: 'no' } }), onError });
    await zoom.step(1);
    expect(onError).toHaveBeenCalledWith('no');
    expect(zoom.get()).toBe(100);
    expect(localStorage.getItem('dbv-typst-ui-zoom')).toBeNull();
  });
});
