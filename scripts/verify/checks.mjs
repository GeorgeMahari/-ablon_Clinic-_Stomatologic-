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
      await p.sleep(500);
      const alert2 = await p.ev('window.__alert ?? null');
      if (alert2) return 'uses window.alert instead of an inline confirmation';
      const ok = await p.ev(`document.querySelector('#booking [role=status]')?.textContent ?? null`);
      return ok ? true : 'filled form did not show a confirmation';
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
      const paths = [...new Set(src.match(/\/media\/[\w\-/]+\.(?:webp|jpg|png|mp4|webm)/g))].concat(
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
  {
    name: 'nav-targets',
    async run(p) {
      const want = ['about', 'services', 'results', 'pricing', 'team', 'testimonials', 'blog'];
      const ids = await p.ev(`[...document.querySelectorAll('header nav [data-nav]')].map(b => b.dataset.nav)`);
      if (JSON.stringify(ids) !== JSON.stringify(want)) return 'nav items: ' + ids.join(',');
      const bad = [];
      for (const id of [...want, 'booking']) {
        await p.ev(`window.scrollTo(0, 0)`);
        await p.sleep(200);
        const sel = id === 'booking' ? 'header [data-nav-contact]' : `header nav [data-nav="${id}"]`;
        await p.ev(`document.querySelector('${sel}').click()`);
        // the headless browser can stall a smooth scroll under load: wait up to 6 s for it to land
        let top = null;
        for (let k = 0; k < 30; k++) {
          await p.sleep(200);
          top = await p.ev(`document.getElementById('${id}') ? Math.round(document.getElementById('${id}').getBoundingClientRect().top) : null`);
          if (top !== null && top >= 40 && top <= 160) break;
        }
        if (top === null || top < 40 || top > 160) bad.push(`${id}:${top}`);
      }
      return bad.length ? 'not scrolled into place: ' + bad.join(' ') : true;
    },
  },
  {
    name: 'nav-mobile-esc',
    opts: { width: 390, height: 844 },
    async run(p) {
      await p.ev(`document.querySelector('header button[aria-controls="mobile-menu"]').click()`);
      await p.sleep(500);
      if (!(await p.ev(`!!document.getElementById('mobile-menu')`))) return 'menu did not open';
      if (!(await p.ev(`document.querySelector('header button[aria-controls="mobile-menu"]').getAttribute('aria-expanded') === 'true'`))) return 'aria-expanded not true';
      await p.ev(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`);
      let closed = false;
      for (let k = 0; k < 15 && !closed; k++) { await p.sleep(200); closed = await p.ev(`!document.getElementById('mobile-menu')`); }
      const focus = await p.ev(`document.activeElement === document.querySelector('header button[aria-controls="mobile-menu"]')`);
      return closed && focus ? true : `closed=${closed} focusReturned=${focus}`;
    },
  },
  {
    name: 'hero-video-plays',
    async run(p) {
      await p.sleep(1500);
      const t0 = await p.ev(`document.querySelector('#home video')?.currentTime ?? -1`);
      await p.sleep(1500);
      const t1 = await p.ev(`document.querySelector('#home video')?.currentTime ?? -1`);
      return t0 >= 0 && t1 > t0 ? true : `currentTime ${t0} -> ${t1}`;
    },
  },
  {
    name: 'hero-video-pauses',
    async run(p) {
      await p.sleep(1500);
      await p.ev(`window.scrollTo(0, document.body.scrollHeight)`);
      await p.sleep(1200);
      const paused = await p.ev(`document.querySelector('#home video')?.paused`);
      await p.ev(`window.scrollTo(0, 0)`);
      await p.sleep(1200);
      const resumed = await p.ev(`document.querySelector('#home video')?.paused === false`);
      return paused === true && resumed ? true : `paused offscreen=${paused} resumed=${resumed}`;
    },
  },
  {
    name: 'hero-reduced-motion',
    // motion's dev-only notice that the user prefers reduced motion — that is exactly what this check emulates
    allowLogs: [/Reduced Motion enabled on your device/],
    opts: { reducedMotion: true },
    async run(p) {
      await p.sleep(800);
      const video = await p.ev(`!!document.querySelector('#home video')`);
      const poster = await p.ev(`(() => { const i = document.querySelector('#home [data-hero-poster]'); return !!i && i.naturalWidth > 0 && i.getBoundingClientRect().width > 300; })()`);
      return !video && poster ? true : `video=${video} poster=${poster}`;
    },
  },
  {
    name: 'hero-video-blocked',
    opts: { blockUrls: ['*.webm', '*.mp4'] },
    async run(p) {
      await p.ev(`window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true });`);
      await p.sleep(2500);
      const poster = await p.ev(`(() => { const i = document.querySelector('#home [data-hero-poster]'); if (!i || !i.naturalWidth) return false; const r = i.getBoundingClientRect(); return r.width > 300 && getComputedStyle(i).opacity !== '0'; })()`);
      const cls = await p.ev('window.__cls');
      return poster && cls < 0.05 ? true : `poster visible=${poster} CLS=${cls.toFixed(3)}`;
    },
  },
  {
    name: 'hero-ios-attrs',
    async run(p) {
      const r = await p.ev(`(() => { const v = document.querySelector('#home video'); if (!v) return 'no video';
        const types = [...v.querySelectorAll('source')].map(s => s.type);
        return { muted: v.muted, inline: v.playsInline, controls: v.controls, loop: v.loop, types }; })()`);
      if (typeof r === 'string') return r;
      const ok = r.muted && r.inline && !r.controls && r.loop && r.types[0] === 'video/webm' && r.types.includes('video/mp4');
      return ok ? true : JSON.stringify(r);
    },
  },
  {
    name: 'hero-long-headline',
    async run(p) {
      await p.sleep(1800);
      const r = await p.ev(`(() => {
        const h = document.querySelector('#home h1');
        h.textContent = h.textContent + ' ' + h.textContent;
        const hr = h.getBoundingClientRect();
        const overlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        const card = document.querySelector('#home .loyalty-card')?.getBoundingClientRect();
        const v = document.querySelector('#home [data-hero-poster]').getBoundingClientRect();
        const tooth = { left: v.left + v.width * 0.56, right: v.left + v.width * 0.9, top: v.top + v.height * 0.08, bottom: v.bottom };
        return { card: card ? overlap(hr, card) : 'no card', tooth: overlap(hr, tooth) };
      })()`);
      return r.card === false && r.tooth === false ? true : 'headline overlaps: ' + JSON.stringify(r);
    },
  },
  {
    name: 'hero-headline-lines',
    async run(p) {
      await p.sleep(1500);
      const lines = await p.ev(`(() => { const h = document.querySelector('#home h1'); const lh = parseFloat(getComputedStyle(h).lineHeight); return Math.round(h.getBoundingClientRect().height / lh); })()`);
      return lines === 3 ? true : `headline has ${lines} lines`;
    },
  },
  {
    name: 'about-section',
    async run(p) {
      await p.ev(`document.getElementById('about')?.scrollIntoView()`);
      await p.sleep(1200);
      const r = await p.ev(`(() => { const a = document.getElementById('about'); if (!a) return 'no #about';
        const img = a.querySelector('img'); if (!img || !img.complete || !img.naturalWidth) return 'image not loaded';
        if (!a.querySelector('h2')) return 'no heading'; return true; })()`);
      return r;
    },
  },
  {
    name: 'service-links',
    async run(p) {
      await p.ev(HELPERS);
      await p.ev(`__t.click('Vezi detalii', document.getElementById('services'))`);
      await p.sleep(1200);
      const h1 = await p.ev('__t.h1()');
      const links = await p.ev(`[...document.querySelectorAll('[data-other-service]')].length`);
      if (links < 2) return `only ${links} other-service links`;
      await p.ev(`document.querySelector('[data-other-service]').click()`);
      await p.sleep(1200);
      const h1b = await p.ev('__t.h1()');
      return h1b && h1b !== h1 ? true : `h1 unchanged: ${h1} -> ${h1b}`;
    },
  },
  {
    name: 'before-after-keyboard',
    async run(p) {
      await p.ev(`document.getElementById('results')?.scrollIntoView()`);
      await p.sleep(1000);
      const has = await p.ev(`!!document.querySelector('#results input[type=range]')`);
      if (!has) return 'no range slider in #results';
      const before = await p.ev(`document.querySelector('#results [data-compare]').style.getPropertyValue('--pos')`);
      await p.ev(`document.querySelector('#results input[type=range]').focus()`);
      for (let i = 0; i < 10; i++) {
        await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowLeft', code: 'ArrowLeft', windowsVirtualKeyCode: 37 });
        await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowLeft', code: 'ArrowLeft', windowsVirtualKeyCode: 37 });
      }
      await p.sleep(200);
      const after = await p.ev(`document.querySelector('#results [data-compare]').style.getPropertyValue('--pos')`);
      return parseFloat(after) < parseFloat(before) ? true : `--pos ${before} -> ${after}`;
    },
  },
  {
    name: 'pricing-cta',
    async run(p) {
      await p.ev(`document.getElementById('pricing')?.scrollIntoView()`);
      await p.sleep(1000);
      const btn = await p.ev(`!!document.querySelector('#pricing button')`);
      if (!btn) return 'no CTA in #pricing';
      await p.ev(`document.querySelector('#pricing button').click()`);
      let top = null;
      for (let k = 0; k < 30; k++) { // smooth scroll: wait up to 6 s for it to land
        await p.sleep(200);
        top = await p.ev(`Math.round(document.getElementById('booking').getBoundingClientRect().top)`);
        if (top >= 0 && top < 200) break;
      }
      return top >= 0 && top < 200 ? true : `booking top=${top}`;
    },
  },
  {
    name: 'no-dead-controls',
    async run(p) {
      await p.sleep(800);
      const dead = await p.ev(`(() => {
        const out = [];
        document.querySelectorAll('a[href="#"], a:not([href])').forEach(a => out.push('a: ' + a.textContent.trim().slice(0, 30)));
        document.querySelectorAll('button').forEach(b => {
          if (b.type === 'submit' && b.form) return;
          const key = Object.keys(b).find(k => k.startsWith('__reactProps$'));
          const props = key ? b[key] : {};
          if (!props.onClick) out.push('button: ' + (b.textContent.trim() || b.getAttribute('aria-label') || '?').slice(0, 30));
        });
        return out;
      })()`);
      return dead.length ? `${dead.length} dead controls: ` + dead.join(' | ') : true;
    },
  },
  {
    name: 'dropdown-keyboard',
    async run(p) {
      const key = async (k, code, vk) => {
        await p.send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk });
        await p.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk });
        await p.sleep(120);
      };
      await p.ev(`document.querySelector('#booking [aria-haspopup=listbox]').focus()`);
      await key('ArrowDown', 'ArrowDown', 40);
      const open = await p.ev(`document.querySelector('#booking [role=listbox]') ? true : false`);
      if (!open) return 'ArrowDown did not open a listbox';
      await key('ArrowDown', 'ArrowDown', 40);
      await key('Enter', 'Enter', 13);
      const label = await p.ev(`document.querySelector('#booking [aria-haspopup=listbox]').textContent.trim()`);
      const closed = await p.ev(`!document.querySelector('#booking [role=listbox]')`);
      const focused = await p.ev(`document.activeElement?.getAttribute('aria-haspopup')`);
      if (!closed) return 'Enter did not close the listbox';
      if (focused !== 'listbox') return 'focus did not return to the trigger';
      await key('ArrowDown', 'ArrowDown', 40);
      await key('Escape', 'Escape', 27);
      const closed2 = await p.ev(`!document.querySelector('#booking [role=listbox]')`);
      return closed2 && /\S/.test(label) && !/Selectează/.test(label) ? true : `label="${label}" escClosed=${closed2}`;
    },
  },
  {
    name: 'chat-replies',
    async run(p) {
      await ready(p);
      await p.ev(`document.querySelector('[data-chat-toggle]')?.click()`);
      await p.sleep(600);
      const input = await p.ev(`!!document.querySelector('[data-chat] input')`);
      if (!input) return 'chat panel or input missing';
      await p.ev(`(() => { const i = document.querySelector('[data-chat] input'); __t.set(i, 'Cât costă un implant?'); i.form.requestSubmit(); })()`);
      await p.sleep(1600);
      const n = await p.ev(`document.querySelectorAll('[data-chat] [data-msg]').length`);
      const emoji = await p.ev(`/\\p{Extended_Pictographic}/u.test(document.querySelector('[data-chat]').textContent)`);
      if (emoji) return 'emoji in chat panel';
      return n >= 3 ? true : `only ${n} messages after sending`;
    },
  },
  {
    name: 'admin-search',
    async run(p) {
      await ready(p);
      await p.ev(`document.querySelector('button[title="Admin Dashboard"]').click()`);
      await p.sleep(800);
      const rows = () => p.ev(`document.querySelectorAll('main tbody tr').length`);
      const before = await rows();
      if (before < 4) return `only ${before} rows`;
      const name = await p.ev(`document.querySelector('main tbody tr td').textContent.trim()`);
      await p.ev(`__t.set(document.querySelector('main input[type=search]'), document.querySelector('main tbody tr td').textContent.trim().split(' ')[0])`);
      await p.sleep(300);
      const after = await rows();
      if (!(after >= 1 && after < before)) return `search did not filter: ${before} -> ${after} (${name})`;
      const dead = await p.ev(`[...document.querySelectorAll('button:not([disabled]):not([aria-disabled=true])')].filter(b => { const k = Object.keys(b).find(k => k.startsWith('__reactProps$')); return !(k && b[k].onClick) && !(b.type === 'submit' && b.form); }).map(b => (b.textContent.trim() || b.getAttribute('aria-label') || '?').slice(0, 25))`);
      return dead.length ? 'dead admin controls: ' + dead.join(' | ') : true;
    },
  },
  {
    name: 'no-horizontal-overflow',
    async run(p) {
      const bad = [];
      for (const w of [1440, 1024, 768, 390]) {
        await p.send('Emulation.setDeviceMetricsOverride', { width: w, height: 900, deviceScaleFactor: 1, mobile: w < 768 });
        await p.sleep(700);
        const r = await p.ev(`(() => { const d = document.documentElement; const over = d.scrollWidth - d.clientWidth;
          if (over <= 1) return null;
          const el = [...document.querySelectorAll('body *')].find(e => e.getBoundingClientRect().right > d.clientWidth + 1 && getComputedStyle(e).position !== 'fixed');
          return over + 'px ' + (el ? el.tagName + '.' + String(el.className).slice(0, 50) : ''); })()`);
        if (r) bad.push(w + ': ' + r);
      }
      return bad.length ? bad.join(' | ') : true;
    },
  },
  {
    name: 'results-placeholder',
    async run(p) {
      await p.ev(`document.getElementById('results')?.scrollIntoView({ behavior: 'instant' })`);
      await p.sleep(1200);
      const r = await p.ev(`(() => {
        const cards = [...document.querySelectorAll('#results [data-compare]')];
        if (cards.length < 3) return 'only ' + cards.length + ' compare cards';
        const dev = /public.media|Adăugați/.test(document.getElementById('results').textContent);
        if (dev) return 'developer text visible to visitors';
        const broken = [...document.querySelectorAll('#results img')].filter(i => i.complete && !i.naturalWidth).length;
        if (broken) return broken + ' broken images';
        const ph = cards.filter(c => c.querySelector('[data-placeholder]')).length;
        const ranges = cards.filter(c => c.querySelector('input[type=range]')).length;
        return ranges === cards.length && ph + document.querySelectorAll('#results img').length / 2 >= cards.length ? true : 'ranges=' + ranges + ' placeholders=' + ph;
      })()`);
      const req = p.logs.filter((l) => /results\//.test(l));
      return r === true && req.length ? 'requests for missing photos: ' + req[0] : r;
    },
  },
];
