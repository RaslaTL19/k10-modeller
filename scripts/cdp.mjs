// Minimal headless-Chrome driver over the DevTools protocol. No dependencies
// (Node >= 22: global WebSocket). Used by scripts/check-render.mjs.
// The Basic Auth password is read from NOTES_ACCESS_CODE (env or .env.local)
// and only ever sent as a request header to the local server; never printed.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const CHROME = process.env.CHROME_BIN || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function authHeader() {
  let code = process.env.NOTES_ACCESS_CODE;
  const envFile = join(ROOT, '.env.local');
  if (code === undefined && existsSync(envFile)) {
    const m = /^\s*NOTES_ACCESS_CODE\s*=\s*(.*?)\s*$/m.exec(readFileSync(envFile, 'utf8'));
    if (m) code = m[1];
  }
  if (!code) throw new Error('NOTES_ACCESS_CODE is not set (env or .env.local)');
  return 'Basic ' + Buffer.from('k10:' + code).toString('base64');
}

export async function launch() {
  const dir = mkdtempSync(join(tmpdir(), 'k10-chrome-'));
  const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${dir}`,
    '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--hide-scrollbars', 'about:blank'],
  { stdio: 'ignore' });
  const portFile = join(dir, 'DevToolsActivePort');
  let lines = null;
  for (let i = 0; i < 150 && !lines; i++) {
    await sleep(100);
    if (existsSync(portFile)) { const t = readFileSync(portFile, 'utf8').trim().split('\n'); if (t.length >= 2) lines = t; }
  }
  if (!lines) { proc.kill(); throw new Error('Chrome did not start'); }
  const ws = new WebSocket(`ws://127.0.0.1:${lines[0]}${lines[1]}`);
  await new Promise((ok, bad) => { ws.onopen = ok; ws.onerror = () => bad(new Error('CDP socket failed')); });
  let seq = 0; const pending = new Map(); const listeners = new Set();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { ok, bad } = pending.get(msg.id); pending.delete(msg.id);
      if (msg.error) bad(new Error(msg.error.message)); else ok(msg.result);
    } else if (msg.method) for (const l of listeners) l(msg);
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, bad) => {
    const id = ++seq; pending.set(id, { ok, bad });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

  // Opens a page. opts: { width, height, mobile, scale, scheme: 'dark'|'light', auth: false to go anonymous,
  // init: script source run before the page's own scripts }
  async function open(url, opts = {}) {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const s = (m, p) => send(m, p, sessionId);
    const page = { errors: [], failed: [], responses: [], send: s };
    let loaded = false; let inflight = 0; let lastNet = Date.now();
    const onEvent = (msg) => {
      if (msg.sessionId !== sessionId) return;
      const p = msg.params;
      if (msg.method === 'Runtime.exceptionThrown') page.errors.push('exception: ' + (p.exceptionDetails.exception?.description || p.exceptionDetails.text));
      else if (msg.method === 'Runtime.consoleAPICalled' && p.type === 'error') page.errors.push('console.error: ' + p.args.map((a) => a.value ?? a.description ?? '').join(' '));
      else if (msg.method === 'Log.entryAdded' && p.entry.level === 'error') page.errors.push(`log: ${p.entry.text} ${p.entry.url || ''}`);
      else if (msg.method === 'Network.requestWillBeSent') { inflight++; lastNet = Date.now(); }
      else if (msg.method === 'Network.responseReceived') page.responses.push({ url: p.response.url, status: p.response.status });
      else if (msg.method === 'Network.loadingFinished') { inflight--; lastNet = Date.now(); }
      else if (msg.method === 'Network.loadingFailed') { inflight--; lastNet = Date.now(); page.failed.push(p.errorText); }
      else if (msg.method === 'Page.loadEventFired') loaded = true;
    };
    listeners.add(onEvent);
    await s('Page.enable'); await s('Runtime.enable'); await s('Log.enable'); await s('Network.enable');
    if (opts.auth !== false) await s('Network.setExtraHTTPHeaders', { headers: { Authorization: authHeader() } });
    await s('Emulation.setDeviceMetricsOverride', { width: opts.width ?? 1280, height: opts.height ?? 900, deviceScaleFactor: opts.scale ?? 1, mobile: !!opts.mobile });
    await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: opts.scheme ?? 'light' }] });
    if (opts.init) await s('Page.addScriptToEvaluateOnNewDocument', { source: opts.init });
    await s('Page.navigate', { url });
    const t0 = Date.now();
    while (Date.now() - t0 < 60000 && !(loaded && inflight <= 0 && Date.now() - lastNet > 500)) await sleep(50);
    if (!loaded) page.errors.push('load event never fired');

    page.eval = async (fn, ...args) => {
      const r = await s('Runtime.evaluate', { expression: `(${fn})(...${JSON.stringify(args)})`, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    };
    page.screenshot = async ({ full = false, clip } = {}) => {
      const p = { format: 'png', captureBeyondViewport: full || !!clip };
      if (clip) p.clip = { ...clip, scale: 1 };
      else if (full) {
        const { cssContentSize: c } = await s('Page.getLayoutMetrics');
        p.clip = { x: 0, y: 0, width: c.width, height: Math.min(c.height, 12000), scale: 1 };
      }
      return Buffer.from((await s('Page.captureScreenshot', p)).data, 'base64');
    };
    page.close = async () => { listeners.delete(onEvent); await send('Target.closeTarget', { targetId }).catch(() => {}); };
    return page;
  }

  async function close() {
    try { await send('Browser.close'); } catch { /* already gone */ }
    await sleep(200); proc.kill();
    try { rmSync(dir, { recursive: true, force: true }); } catch { /* ignore */ }
  }
  return { open, close };
}
