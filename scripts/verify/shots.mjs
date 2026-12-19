// Screenshots at the four layout widths into media-src/shots/.
// Usage: node scripts/verify/shots.mjs [--full] [--widths 1440,390] [--wait 2500]
import { mkdirSync } from 'node:fs';
import { openPage } from './cdp.mjs';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
const arg = (n, d) => { const i = process.argv.indexOf(n); return i > -1 ? process.argv[i + 1] : d; };
const widths = arg('--widths', '1440,1024,768,390').split(',').map(Number);
const full = process.argv.includes('--full');
const wait = Number(arg('--wait', '2500'));
const heights = { 1440: 900, 1024: 768, 768: 1024, 390: 844 };
mkdirSync('media-src/shots', { recursive: true });

for (const w of widths) {
  const p = await openPage(BASE, { width: w, height: heights[w] || 900 });
  await p.sleep(wait);
  if (full) {
    // trigger whileInView reveals, then return to top
    const h = await p.ev('document.body.scrollHeight');
    for (let y = 0; y < h; y += 500) { await p.ev(`window.scrollTo({ top: ${y}, behavior: 'instant' })`); await p.sleep(300); }
    await p.ev('window.scrollTo(0, 0)');
    await p.sleep(800);
  }
  const out = `media-src/shots/${w}${full ? '-full' : ''}.png`;
  await p.screenshot(out, full);
  console.log('wrote', out, p.logs.length ? 'LOGS: ' + p.logs.join(' | ') : '');
  await p.close();
}
