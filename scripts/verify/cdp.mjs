// Minimal Chrome DevTools Protocol driver (no dependencies).
import { spawn, execSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let nextPort = 9400 + Math.floor(Math.random() * 400);

function killTree(proc) {
  try {
    if (process.platform === 'win32') execSync(`taskkill /pid ${proc.pid} /T /F`, { stdio: 'ignore' });
    else proc.kill();
  } catch {}
}

// Chrome can keep profile files locked for a few seconds after it is killed (~200 MB per profile), so retry.
async function removeProfile(dir) {
  try { await rm(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); }
  catch (e) { console.warn(`Could not delete Chrome profile ${dir}: ${e.message}`); }
}

export async function openPage(url, { width = 1440, height = 900, reducedMotion = false, blockUrls = [], mobile = width < 768 } = {}) {
  const port = nextPort++;
  const profile = mkdtempSync(join(tmpdir(), 'cdp-'));
  const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
    '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--hide-scrollbars', '--mute-audio', 'about:blank']);
  let targets;
  for (let i = 0; i < 150 && !targets?.some?.((t) => t.type === 'page'); i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch { await sleep(200); }
  }
  if (!targets?.some?.((t) => t.type === 'page')) { killTree(chrome); await removeProfile(profile); throw new Error('Chrome did not start'); }
  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  const logs = [];
  ws.onmessage = (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.error ? { error: m.error } : m.result); pending.delete(m.id); }
    const p = m.params;
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(p.type))
      logs.push(`console.${p.type}: ` + p.args.map((a) => a.value ?? a.description).join(' ').slice(0, 400));
    if (m.method === 'Runtime.exceptionThrown') logs.push('exception: ' + (p.exceptionDetails.exception?.description ?? p.exceptionDetails.text));
    if (m.method === 'Log.entryAdded' && p.entry.level === 'error' && !blockUrls.length) logs.push(`log.error: ${p.entry.text} ${p.entry.url ?? ''}`);
  };
  const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
  await Promise.all(['Runtime.enable', 'Log.enable', 'Page.enable', 'Network.enable'].map((m) => send(m)));
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  if (reducedMotion) await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  if (blockUrls.length) await send('Network.setBlockedURLs', { urls: blockUrls });
  // keep the page "visible" so requestAnimationFrame is not throttled (exit animations depend on it)
  await send('Page.bringToFront');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await send('Page.navigate', { url });
  const ev = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('eval failed: ' + (r.exceptionDetails.exception?.description ?? r.exceptionDetails.text));
    return r.result?.value;
  };
  // wait for React to render
  for (let i = 0; i < 100; i++) { if (await ev(`!!document.querySelector('#root > *')`).catch(() => false)) break; await sleep(150); }
  await sleep(600);
  return {
    ev, sleep, logs, send,
    async screenshot(path, fullPage = false) {
      const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: fullPage });
      writeFileSync(path, Buffer.from(r.data, 'base64'));
    },
    async close() {
      // Browser.close shuts down every Chrome process (the launcher pid alone can exit before its children)
      try {
        const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
        const bws = new WebSocket(webSocketDebuggerUrl);
        await new Promise((r, j) => { bws.onopen = r; bws.onerror = j; });
        bws.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
        await sleep(500);
      } catch {}
      ws.close(); killTree(chrome); await removeProfile(profile);
    },
  };
}
