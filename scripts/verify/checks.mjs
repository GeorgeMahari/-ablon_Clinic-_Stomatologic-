// Each check: { name, opts?, allowLogs?, run(page) => true | 'reason' }
import { readFileSync } from 'node:fs';

const BASE = process.env.BASE_URL || 'http://localhost:3000';
export const HELPERS = `(() => {
  const t = window.__t = {};
  t.btn = (text, root = document) => [...root.querySelectorAll('button, a')].find(b => b.textContent.trim().includes(text));
  t.click = (text, root) => { const b = t.btn(text, root); if (!b) throw new Error('no button: ' + text); b.click(); };
  t.set = (el, v) => {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  t.top = (sel) => Math.round(document.querySelector(sel).getBoundingClientRect().top);
  t.h1 = () => document.querySelector('h1')?.textContent.trim();
})()`;

const ready = async (p) => p.ev(HELPERS);

export const checks = [
  {
    name: 'console-clean',
    async run(p) { await p.ev('window.scrollTo(0, document.body.scrollHeight)'); await p.sleep(1500); return true; },
  },
  {
    name: 'sections-exist',
    async run(p) {
      const ids = ['home', 'services', 'team', 'testimonials', 'blog', 'booking'];
      const missing = await p.ev(`${JSON.stringify(ids)}.filter(id => !document.getElementById(id))`);
      return missing.length ? 'missing: ' + missing.join(',') : true;
    },
  },
  {
    name: 'booking-validation',
    async run(p) {
      await ready(p);
      await p.ev(`(() => { window.alert = m => (window.__alert = m);
        const f = document.querySelector('#booking form'); const i = f.querySelectorAll('input');
        __t.set(i[0], 'Ana Popescu'); __t.set(i[1], '0712345678'); __t.set(i[2], 'ana@exemplu.ro'); })()`);
      await p.sleep(200);
      await p.ev(`document.querySelector('#booking form [type=submit]').click()`);
      await p.sleep(300);
      const err = await p.ev(`document.querySelector('#booking [role=alert]')?.textContent ?? null`);
      const alert1 = await p.ev('window.__alert ?? null');
      if (!err || alert1) return `empty dropdowns: alert=${err} submitted=${alert1}`;
      const triggers = await p.ev(`[...document.querySelectorAll('#booking form button[type=button]')].length`);
      for (let k = 0; k < Math.min(triggers, 2); k++) {
        await p.ev(`document.querySelectorAll('#booking form button[type=button]')[${k}].click()`);
        await p.sleep(250);
        await p.ev(`(document.querySelector('#booking [role=option]') || [...document.querySelectorAll('#booking form .absolute div')][0]).click()`);
        await p.sleep(250);
      }
      await p.ev(`document.querySelector('#booking form [type=submit]').click()`);
      await p.sleep(300);
      const alert2 = await p.ev('window.__alert ?? null');
      return alert2 ? true : 'filled form did not submit';
    },
  },
  {
    name: 'service-detail-back',
    async run(p) {
      await ready(p);
      await p.ev(`__t.click('Vezi detalii', document.getElementById('services'))`);
      await p.sleep(1200);
      const h1 = await p.ev('__t.h1()');
      if (!h1) return 'no detail h1';
      await p.ev(`__t.click('Înapoi la servicii')`);
      await p.sleep(1500);
      const top = await p.ev(`document.getElementById('services') ? __t.top('#services') : null`);
      return top !== null && Math.abs(top) < 200 ? true : `services not in view after back (top=${top})`;
    },
  },
  {
    name: 'admin-roundtrip',
    async run(p) {
      await ready(p);
      await p.ev(`document.querySelector('button[title="Admin Dashboard"]').click()`);
      await p.sleep(800);
      const h1 = await p.ev('__t.h1()');
      if (!/Programări/.test(h1 || '')) return 'admin not shown: ' + h1;
      await p.ev(`__t.click('Înapoi la Site')`);
      await p.sleep(800);
      return (await p.ev(`!!document.getElementById('home')`)) ? true : 'did not return home';
    },
  },
  {
    name: 'font-manrope',
    async run(p) {
      const ok = await p.ev(`document.fonts.ready.then(() => document.fonts.check('300 48px Manrope') && getComputedStyle(document.querySelector('h1')).fontFamily.includes('Manrope'))`);
      return ok ? true : 'Manrope not loaded or not used on h1';
    },
  },
  {
    name: 'demo-content',
    async run(p) {
      const bad = await p.ev(`['Nume serviciu', 'Titlu articol', 'Nume Dentist', 'Titlu principal clinică', 'Logo Clinică', 'placeholder'].filter(s => document.body.innerText.includes(s))`);
      return bad.length ? 'placeholder text still shown: ' + bad.join(', ') : true;
    },
  },
  {
    name: 'media-complete',
    async run() {
      const src = readFileSync(new URL('../../src/constants.ts', import.meta.url), 'utf8');
      const paths = [...new Set(src.match(/\/media\/[\w\-/.]+/g))].concat(
        ['scene.webm', 'scene.mp4', 'scene-720.webm', 'scene-720.mp4', 'poster.webp', 'poster.jpg', 'patient.webp', 'avatar-1.webp', 'avatar-2.webp'].map((f) => '/media/hero/' + f));
      const missing = [];
      for (const path of paths) {
        const res = await fetch(BASE + path);
        const type = res.headers.get('content-type') || '';
        if (!res.ok || type.includes('text/html')) missing.push(path);
      }
      return missing.length ? `${missing.length}/${paths.length} missing: ` + missing.join(', ') : true;
    },
  },
];
