// =============================================================================
// DBV Typst Editor — Tamaño de la interfaz
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// RF-137. Amplía toda la ventana, del 80 al 200 %, para quien necesita letra mayor
// (WCAG 1.4.4). Es un tercer tamaño, aparte de la letra del editor y del zoom de la
// vista previa (RF-42), que siguen mandando cuando el foco o el puntero están en ellos.
//
// Se recuerda entre sesiones: quien lo necesita lo necesita siempre.
//
// @spec RF-137

const STORAGE_KEY = 'dbv-typst-ui-zoom';
/** Pasos en tanto por ciento, como los de un navegador. */
export const UI_ZOOM_STEPS = [80, 90, 100, 110, 125, 150, 175, 200];
const DEFAULT = 100;

/** El escalón siguiente en esa dirección; en los extremos se queda donde está. */
export function stepUiZoom(current, direction) {
  const next = direction > 0 ? UI_ZOOM_STEPS.find((step) => step > current) : UI_ZOOM_STEPS.findLast((step) => step < current);
  return next ?? current;
}

/** Lo guardado, si es uno de los escalones; si no, 100. */
export function readUiZoom(storage = globalThis.localStorage) {
  let stored = DEFAULT;
  try {
    stored = Number(storage.getItem(STORAGE_KEY));
  } catch {
    // Sin almacenamiento la interfaz arranca a su tamaño normal.
  }
  return UI_ZOOM_STEPS.includes(stored) ? stored : DEFAULT;
}

/**
 * Píxeles físicos de la ventana por cada píxel de la página, para saber dónde se ha
 * soltado un fichero. Al ampliar, Chromium (Windows) lo incluye en `devicePixelRatio`;
 * WebKit (macOS y Linux), no.
 */
export function physicalPerCssPixel({ ratio = window.devicePixelRatio, percent = readUiZoom(), userAgent = navigator.userAgent } = {}) {
  const includesZoom = /Chrom(e|ium)\//.test(userAgent);
  return (ratio || 1) * (includesZoom ? 1 : percent / 100);
}

/**
 * @param {object} deps
 * @param {(factor: number) => Promise<{ok: boolean, error?: {message: string}}>} deps.applyZoom
 * @param {(percent: number) => void} [deps.onChange] Para pintar el tamaño actual.
 * @param {(message: string) => void} [deps.onError]
 */
export function createUiZoom({ applyZoom, onChange, onError }) {
  let percent = DEFAULT;

  async function set(target) {
    const result = await applyZoom(target / 100);
    if (!result.ok) {
      onError?.(result.error?.message ?? '');
      return;
    }
    percent = target;
    try {
      localStorage.setItem(STORAGE_KEY, String(target));
    } catch {
      // Sin almacenamiento vale para esta sesión.
    }
    onChange?.(percent);
  }

  return {
    /** Al arrancar: solo se toca la ventana si hay un tamaño guardado distinto del normal. */
    restore: async () => {
      const stored = readUiZoom();
      if (stored !== DEFAULT) await set(stored);
      else onChange?.(percent);
    },
    step: (direction) => set(stepUiZoom(percent, direction)),
    reset: () => set(DEFAULT),
    get: () => percent,
  };
}
