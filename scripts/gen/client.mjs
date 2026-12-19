// Google Interactions API client (REST, no SDK). Key: env GEMINI_API_KEY only.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, extname } from 'node:path';
import { execSync } from 'node:child_process';

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/interactions';

function apiKey() {
  let key = process.env.GEMINI_API_KEY;
  if (!key && process.platform === 'win32') {
    // A shell opened before the variable was set does not see it yet: read it from the user registry.
    try {
      key = execSync(`powershell -NoProfile -Command "[Environment]::GetEnvironmentVariable('GEMINI_API_KEY','User')"`).toString().trim();
    } catch {}
  }
  if (!key) throw new Error('GEMINI_API_KEY is not set (Windows user environment variable).');
  return key;
}

const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };
const imagePart = (path) => ({ type: 'image', mime_type: MIME[extname(path).toLowerCase()] || 'image/png', data: readFileSync(path).toString('base64') });

async function call(body, { timeoutMs = 600_000 } = {}) {
  const key = apiKey();
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await res.text();
    if (res.ok) return JSON.parse(text);
    if (attempt < 4 && !text.includes("limit: 0") && (res.status === 429 || res.status >= 500)) {
      const wait = 2000 * 2 ** attempt;
      console.warn(`  HTTP ${res.status}, retry in ${wait / 1000}s`);
      await new Promise((r) => setTimeout(r, wait));
      continue;
    }
    throw new Error(`HTTP ${res.status}: ${text.slice(0, 800)}`);
  }
}

// Finds the first output block of the given type ('image' | 'video') in any documented response shape.
function extract(resp, type) {
  const direct = resp[`output_${type}`] ?? resp[`output${type[0].toUpperCase()}${type.slice(1)}`];
  if (direct?.data) return direct;
  for (const step of resp.steps ?? resp.outputs ?? []) {
    const blocks = step.content ?? step.parts ?? (step.type === type ? [step] : []);
    for (const b of Array.isArray(blocks) ? blocks : [blocks]) if (b?.type === type && b.data) return b;
  }
  const found = JSON.stringify(resp).match(new RegExp(`"type":"${type}"`));
  throw new Error(`no ${type} in response${found ? ' (block without inline data)' : ''}: ${JSON.stringify(resp).slice(0, 600)}`);
}

function save(out, b64) {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, Buffer.from(b64, 'base64'));
  return out;
}

export async function generateImage({ model = 'gemini-nano-banana-3', prompt, refs = [], aspect = '16:9', size = '2K', background, out }) {
  const mime = background === 'transparent' ? 'image/png' : out.endsWith('.png') ? 'image/png' : 'image/jpeg';
  const response_format = { type: 'image', mime_type: mime, aspect_ratio: aspect, image_size: size };
  if (background) response_format.background = background;
  const input = refs.length ? [...refs.map(imagePart), { type: 'text', text: prompt }] : prompt;
  const resp = await call({ model, input, response_format });
  if (resp.usage) console.log('  usage', JSON.stringify(resp.usage));
  return save(out, extract(resp, 'image').data);
}

export async function generateVideo({ model = 'gemini-omni-1.2-flash', frames, prompt, duration = '8s', resolution = '1080p', aspect = '16:9', out }) {
  const input = [...frames.map(imagePart), { type: 'text', text: prompt }];
  const resp = await call({ model, input, response_format: { type: 'video', duration, resolution, aspect_ratio: aspect } }, { timeoutMs: 1_200_000 });
  if (resp.usage) console.log('  usage', JSON.stringify(resp.usage));
  return save(out, extract(resp, 'video').data);
}

if (process.argv.includes('--smoke')) {
  const out = await generateImage({
    prompt: 'Photorealistic glossy white human molar tooth, studio lighting, centered, on a perfectly plain flat background of color #78B5DF.',
    aspect: '1:1', size: '1K', out: 'media-src/smoke.jpg',
  });
  console.log('wrote', out);
}
