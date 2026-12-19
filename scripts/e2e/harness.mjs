// =============================================================================
// DBV Typst Editor — Arnés e2e: la interfaz real en un navegador real
// Copyright (c) 2026 David Bueno Vallejo
// Licensed under the MIT License. See LICENSE for details.
// Built with dbv-specs-ops · https://github.com/davidbuenov/dbv-specs-ops
// =============================================================================
//
// Adaptado de `dbv-tauri-starter/scripts/e2e/harness.mjs`, con dos diferencias:
// aquí hay empaquetador, así que se compila el frontend a una carpeta temporal y
// se sirve esa; y la aplicación habla con Rust por `@tauri-apps/api`, así que se
// simula `window.__TAURI_INTERNALS__` y no `window.__TAURI__`.
//
// Sin Playwright ni Puppeteer: se habla por CDP con el Edge o Chrome del sistema
// (el motor de WebView2). Si no hay ninguno, los bancos se OMITEN.
//
// @spec RF-137

import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const BROWSERS = [
  process.env.CHROME_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/microsoft-edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp' };

export const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
/** El navegador del sistema, o `null`. */
export const findBrowser = () => BROWSERS.find((candidate) => existsSync(candidate)) ?? null;

/** Compila el frontend tal como se distribuye y lo sirve en un puerto libre. */
async function serveFrontend() {
  const outDir = mkdtempSync(join(tmpdir(), 'dbv-e2e-dist-'));
  await build({ configFile: join(ROOT, 'vite.config.js'), root: join(ROOT, 'src'), logLevel: 'error', build: { outDir, emptyOutDir: true, reportCompressedSize: false } });
  const server = http.createServer(async (request, response) => {
    const pathname = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    const file = join(outDir, pathname === '/' ? 'index.html' : pathname);
    try {
      const body = await readFile(file);
      response.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
      response.end(body);
    } catch {
      response.writeHead(404);
      response.end();
    }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const close = () => {
    server.close();
    rmSync(outDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  };
  return { url: `http://127.0.0.1:${server.address().port}/`, close };
}

/** Espera a que el navegador diga en qué puerto escucha (lo elige él: nunca se habla con uno de otra ejecución). */
async function debuggingPort(profile) {
  const file = join(profile, 'DevToolsActivePort');
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (existsSync(file)) {
      const port = Number(readFileSync(file, 'utf8').split('\n')[0]);
      if (port > 0) return port;
    }
    await sleep(250);
  }
  throw new Error('el navegador no ha abierto el puerto de depuración');
}

/** Conexión CDP mínima: `send` y la lista de eventos recibidos. */
async function connect(url) {
  const socket = new WebSocket(url);
  await new Promise((done, fail) => {
    socket.onopen = done;
    socket.onerror = fail;
  });
  let id = 0;
  const pending = new Map();
  const events = [];
  socket.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (!pending.has(data.id)) events.push(data);
    else {
      pending.get(data.id)(data);
      pending.delete(data.id);
    }
  };
  const send = (method, params = {}) =>
    new Promise((done, fail) => {
      id += 1;
      pending.set(id, (reply) => (reply.error ? fail(new Error(`${method}: ${reply.error.message}`)) : done(reply.result)));
      socket.send(JSON.stringify({ id, method, params }));
    });
  return { send, events, close: () => socket.close() };
}

/** Cierra el navegador entero. En Windows `msedge.exe` es un lanzador: matar ese proceso no cierra nada. */
async function closeBrowser(port, profile, child) {
  try {
    const version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
    const browser = await connect(version.webSocketDebuggerUrl);
    await Promise.race([browser.send('Browser.close'), sleep(3000)]);
  } catch {
    child.kill();
  }
  await sleep(500);
  if (process.platform === 'win32') {
    const script = `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*${basename(profile)}*' -and $_.Name -in 'msedge.exe','chrome.exe' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
    spawnSync('powershell', ['-NoProfile', '-Command', script], { stdio: 'ignore' });
  }
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {
    // Perfil temporal huérfano: no es motivo para tumbar la comprobación.
  }
}

/**
 * Abre la aplicación con un backend simulado.
 * @param {{backend: string, storage?: Record<string, string>, width?: number, height?: number}} options
 *   `backend` es el código de una función `(cmd, args) => respuesta` que corre en la página.
 */
export async function launch({ backend, storage = {}, width = 1400, height = 900 }) {
  const site = await serveFrontend();
  const profile = mkdtempSync(join(tmpdir(), 'dbv-e2e-'));
  const child = spawn(
    findBrowser(),
    ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, `--window-size=${width},${height}`, '--no-first-run', '--disable-gpu', '--no-sandbox', 'about:blank'],
    { stdio: 'ignore' },
  );
  const port = await debuggingPort(profile);
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
  const page = await connect(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
  await page.send('Page.enable');
  await page.send('Runtime.enable');
  // Sin esto la ventana no tiene el foco y CodeMirror no dibuja el cursor.
  await page.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await page.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
  const mock = `(() => {
    for (const [key, value] of Object.entries(${JSON.stringify(storage)})) localStorage.setItem(key, value);
    const backend = ${backend};
    const callbacks = new Map();
    const listeners = new Map();
    let next = 1;
    window.__calls = [];
    window.__emit = (event, payload) => { for (const id of listeners.get(event) ?? []) callbacks.get(id)?.({ event, id, payload }); };
    window.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
    window.__TAURI_INTERNALS__ = {
      metadata: { currentWindow: { label: 'main' }, currentWebview: { windowLabel: 'main', label: 'main' } },
      convertFileSrc: (path) => path,
      transformCallback(callback) { next += 1; callbacks.set(next, callback); return next; },
      unregisterCallback(id) { callbacks.delete(id); },
      async invoke(cmd, args) {
        window.__calls.push([cmd, args]);
        if (cmd === 'plugin:event|listen') { listeners.set(args.event, [...(listeners.get(args.event) ?? []), args.handler]); return args.handler; }
        const value = await backend(cmd, args ?? {});
        return value === undefined ? null : value;
      },
    };
  })();`;
  await page.send('Page.addScriptToEvaluateOnNewDocument', { source: mock });
  await page.send('Page.navigate', { url: site.url });
  await sleep(2500);

  return {
    sleep,
    /** Ejecuta código en la página (con `wait(ms)` disponible) y devuelve lo que devuelva. */
    async eval(code) {
      const reply = await page.send('Runtime.evaluate', {
        expression: `(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); ${code} })()`,
        awaitPromise: true,
        returnByValue: true,
      });
      if (reply.exceptionDetails) throw new Error(reply.exceptionDetails.exception?.description ?? reply.exceptionDetails.text);
      return reply.result.value;
    },
    /** Pulsación de verdad. `modifiers`: 1 Alt, 2 Ctrl, 4 Meta, 8 Mayús. */
    async key(key, code, virtualKey, modifiers = 0) {
      const event = { key, code, windowsVirtualKeyCode: virtualKey, modifiers };
      // Sin su texto, Enter no pulsa el botón que tiene el foco.
      await page.send('Input.dispatchKeyEvent', key === 'Enter' ? { type: 'keyDown', text: '\r', ...event } : { type: 'rawKeyDown', ...event });
      await page.send('Input.dispatchKeyEvent', { type: 'keyUp', ...event });
    },
    viewport: (w, h) => page.send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false }),
    async screenshot(file) {
      const shot = await page.send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(file, Buffer.from(shot.data, 'base64'));
    },
    /** Excepciones no capturadas de la página. */
    errors: () => page.events.filter((e) => e.method === 'Runtime.exceptionThrown').map((e) => e.params.exceptionDetails.exception?.description ?? e.params.exceptionDetails.text),
    async close() {
      page.close();
      await closeBrowser(port, profile, child);
      site.close();
    },
  };
}
