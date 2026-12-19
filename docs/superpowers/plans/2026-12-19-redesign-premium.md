# Redesign premium — Plan de implementare

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformă șablonul într-un site premium: erou cu scenă video fotorealistă (dinte gigantic + 4 muncitori în miniatură, buclă fără săritură), poze reale generate pentru tot site-ul, același limbaj vizual pe toate secțiunile, conținut demo realist în română.

**Architecture:** Imaginile și video-ul se produc o singură dată, local, cu scripturi Node care apelează Google Interactions API prin REST (`fetch`), apoi se optimizează cu ffmpeg în `public/media/`. Site-ul rămâne React + Tailwind 4 + `motion`; conținutul editabil stă în `src/constants.ts`, iar culorile și fontul sunt tokeni în `src/index.css`. Testele sunt scripturi de verificare în Chrome headless prin CDP (`scripts/verify/site.mjs`) plus `tsc` și `vite build`.

**Tech Stack:** React 19, Vite 6, Tailwind 4, motion 12, lucide-react; Node 22 (`fetch`, `WebSocket` globale); ffmpeg 9; Chrome; Google `gemini-nano-banana-3` / `gemini-3-pro-image` (imagini), `gemini-omni-1.2-flash` (video).

**Spec:** `docs/superpowers/specs/2026-12-18-redesign-premium-design.md`

## Global Constraints

- Paletă: `#78B5DF` (sky), `#83BCE3` (sky-2), `#4D95CA` (deep), `#EAF5FC` (mist), `#D9F36A` (lime), `#FFFFFF`; text secundar pe albastru `rgba(255,255,255,0.82)`.
- Font: Manrope (titluri 200–300, text 400–500).
- Fără dependențe npm noi. Fără Three.js/GSAP.
- Cheia doar din `process.env.GEMINI_API_KEY` (variabilă de utilizator Windows); niciodată în fișiere, loguri sau bundle. Se scoate `define`-ul din `vite.config.js`.
- Animații doar pe `transform`/`opacity`/`filter`/`clip-path`; tokenii și regulile din `~/.claude/FRONTEND.md` §1; `prefers-reduced-motion` respectat; hover doar în `@media (hover: hover) and (pointer: fine)`; focus vizibil.
- Toate imaginile cu `width`/`height` sau `aspect-ratio` (zero layout shift); fișierele brute de generare în `media-src/` (ignorat de git), doar cele optimizate în `public/media/`.
- Conținut demo realist în română, marcat în `constants.ts` cu comentariul `// DEMO — înlocuiți cu datele clinicii`. Fără nume reale de clinici/persoane/branduri; fără elemente copiate din `Exemplu_interfață.png`.
- Git: ramura `George`; commit mic + push după fiecare pas de cod (push cu `env -u GIT_ASKPASS -u SSH_ASKPASS -u VSCODE_GIT_ASKPASS_MAIN -u VSCODE_GIT_IPC_HANDLE GIT_TERMINAL_PROMPT=1 GCM_INTERACTIVE=always git push`); fără atribuiri Claude/AI în mesaje.
- Funcționalități care trebuie să rămână: navigare la secțiuni, pagina de detaliu serviciu + „Înapoi la servicii”, validarea formularului (serviciu + medic obligatorii), chatbot deschis/închis, dashboard admin + „Înapoi la Site”.

## Review Focus

1. **Video-ul nu se încarcă / rețea lentă** → posterul e vizibil imediat, fără layout shift, pagina rămâne utilizabilă (test în Task 6: blocare `*.webm`/`*.mp4` prin CDP).
2. **`prefers-reduced-motion: reduce`** → video-ul nu pornește, se vede posterul, cardurile nu plutesc, parallax oprit (test în Task 6).
3. **Telefon 390 px** → fără scroll orizontal, eroul nu depășește ~1,6× înălțimea ecranului, dintele rămâne vizibil (test în Task 11, pentru toate secțiunile).
4. **Cumpărătorul pune un titlu mai lung** (ex. 2× caractere) → textul se rupe pe mai multe rânduri fără să intre peste scenă sau peste cardul „98%” (test în Task 6, titlu injectat).
5. **Safari/iOS** → video `muted playsInline`, sursă MP4 H.264 după WebM, fără controale vizibile (test în Task 6: atribute + ordinea surselor).

---

### Task 1: Client de generare + harness de verificare

**Files:**
- Create: `scripts/gen/client.mjs`, `scripts/verify/site.mjs`, `scripts/verify/cdp.mjs`
- Modify: `vite.config.js` (scoate `define`), `package.json` (scripturi), `.gitignore` (`media-src/`)

**Interfaces:**
- Produces: `generateImage({ model, prompt, refs?: string[], aspect, size, background?: 'transparent'|'opaque', out }): Promise<string>` (scrie fișierul, întoarce calea); `generateVideo({ model, frames: [string, string], prompt, duration: '8s', resolution: '1080p', aspect: '16:9', out }): Promise<string>`. REST: `POST https://generativelanguage.googleapis.com/v1beta/interactions`, header `x-goog-api-key`, body `{ model, input, response_format }`; imaginea din `output_image.data` sau din `steps[]` (type `model_output`, bloc `image`); video din `output_video.data` sau bloc `video`. Retry 3× cu backoff la 429/5xx; eroare clară dacă cheia lipsește.
- Produces: `cdp.mjs` → `openPage(url, { width, height, reducedMotion?, blockUrls? }): Promise<{ ev(expr), sleep(ms), logs: string[], screenshot(path), close() }>`; `site.mjs` rulează lista de verificări, tipărește `PASS/FAIL <nume>` și iese cu cod ≠ 0 la orice FAIL sau eroare de consolă.
- `package.json`: `"verify": "node scripts/verify/site.mjs"`, `"gen:images": "node scripts/gen/images.mjs"`, `"gen:hero": "node scripts/gen/hero.mjs"`.

- [ ] **Step 1:** Scrie verificările de bază în `site.mjs` (portate din testele deja trecute): `console-clean`, `sections-exist` (home, services, team, testimonials, blog, booking), `booking-validation` (fără serviciu/medic → `[role=alert]`, cu ele → alert de succes), `service-detail-back`, `admin-roundtrip`.
- [ ] **Step 2:** Pornește `npm run dev` (fundal) și rulează `npm run verify` → PASS pe toate (stare de referință înainte de redesign).
- [ ] **Step 3:** Implementează `client.mjs` + mod `--smoke` care generează o imagine 1K (`gemini-nano-banana-3`, „glossy white molar tooth on plain #78B5DF background, studio light”) în `media-src/smoke.png`.
- [ ] **Step 4:** Rulează `node scripts/gen/client.mjs --smoke` → fișier > 50 KB; `ffprobe` raportează o imagine validă; deschide-o (Read) și confirmă vizual. Notează costul din răspuns/consolă AI Studio.
- [ ] **Step 5:** Scoate `define` din `vite.config.js`; `npm run build` → `grep -r AIza dist/` gol.
- [ ] **Step 6:** Commit + push („Adaugă clientul de generare și verificarea automată”).

### Task 2: Sistem de design + conținut demo

**Files:**
- Modify: `src/index.css`, `index.html` (preconnect + Manrope), `src/types.ts`, `src/constants.ts`

**Interfaces:**
- Produces (CSS `@theme`): culori `--color-sky`, `--color-sky-2`, `--color-deep`, `--color-mist`, `--color-lime`; păstrează `--color-primary` = `#4D95CA` și `--color-primary-dark` = `#3B7FB3` ca alias-uri (componentele vechi nu se strică); `--font-sans: "Manrope"`; tokenii de mișcare din FRONTEND.md §1 în `:root`.
- Produces (`types.ts`): `SiteInfo { clinicName; logoLetter; headline: string[]; lead; highlight: string[]; patientsCount: string; loyalty: { value: string; label: string }; phone; email; address; hours; socials }`, `PricingItem { id; title; price: string; unit?: string; features: string[]; featured?: boolean }`, `ResultCase { id; title; before: string; after: string; note }`, `AboutInfo { title; text: string[]; image: string; facts: { value: string; label: string }[] }`; câmp nou `image: string` pe `Service`, `TeamMember`, `BlogPost`, `Testimonial` (`avatar`).
- Produces (`constants.ts`): `SITE`, `ABOUT`, `SERVICES` (6: Implantologie, Ortodonție, Estetică dentară, Endodonție, Chirurgie orală, Pedodonție, cu `longDescription`, `benefits`, `faqs` reale), `TEAM` (6, nume fictive românești), `TESTIMONIALS` (3), `BLOG_POSTS` (4), `PRICING` (consultație, detartraj + periaj, implant, aparat dentar; prețuri în lei, plauzibile), `RESULTS` (3 cazuri). Căile de imagine `"/media/..."` așa cum le produce Task 4.

- [ ] **Step 1:** Adaugă în `site.mjs` verificarea `font-manrope`: `document.fonts.check('300 48px Manrope')` după `document.fonts.ready` → true; și `demo-content`: textul paginii nu conține „Nume serviciu” / „Titlu articol”.
- [ ] **Step 2:** `npm run verify` → cele două FAIL.
- [ ] **Step 3:** Implementează tokenii, fontul, tipurile și conținutul; componentele existente încă afișează noile texte (fără redesign în acest task).
- [ ] **Step 4:** `npm run lint` și `npm run verify` → PASS.
- [ ] **Step 5:** Commit + push.

### Task 3: Scena video din erou

**Files:**
- Create: `scripts/gen/hero.mjs`, `scripts/gen/prompts/hero.md` (prompturile, ca să poată fi regenerate)
- Output: `public/media/hero/scene-1080.webm`, `scene-1080.mp4`, `scene-720.webm`, `scene-720.mp4`, `poster.avif`, `poster.webp`

**Interfaces:**
- Consumes: `generateImage`, `generateVideo` (Task 1).
- Produces: fișierele de mai sus; video 16:9, 8 s, fără audio; scena (dinte + implant + muncitori) în ~55% din dreapta cadrului, fundal uni `#78B5DF` fără vignetă sau umbre pe margini.

- [ ] **Step 1: Cadrul-cheie.** 4 variante cu `gemini-nano-banana-3` (fallback `gemini-3-pro-image`), 16:9, 2K, `background: 'opaque'`. Promptul descrie: molar alb lucios realist pe implant cromat cu filet; muncitor 1 sus cu burghiu vertical, aplecat; muncitor 2 sus-dreapta cu instrument de lustruit; muncitor 3 dreapta cu furtun flexibil; muncitor 4 pe schelă metalică în stânga cu polizor de mână; salopete și bonete albastre, mănuși albe; stropi fini de apă; lumină de studio soft; fotografie macro, profunzime de câmp mică; fundal uni exact #78B5DF.
- [ ] **Step 2:** Deschide cele 4 variante (Read), alege-o pe cea mai realistă (anatomie, mâini, unelte în contact cu dintele, margini curate). Dacă niciuna nu trece, ajustează promptul și regenerează (max. 3 runde).
- [ ] **Step 3: Video.** `gemini-omni-1.2-flash`, `frames: [ales, ales]`, `duration: '8s'`, `resolution: '1080p'`, `aspect: '16:9'`. Promptul: fiecare muncitor își face treaba continuu (burghiul vibrează și coboară ușor, lustruire circulară, furtunul se leagănă, cel de pe schelă se apleacă și se ridică), particule și stropi fini, camera fixă, fundal neschimbat, fără tăieturi.
- [ ] **Step 4: Optimizare.** ffmpeg: fără audio (`-an`); VP9 CRF 34 și H.264 CRF 23 `-movflags +faststart -pix_fmt yuv420p`, 1080p și 720p; poster din primul cadru (AVIF + WebP).
- [ ] **Step 5: Verifică bucla.** `ffmpeg -i scene-1080.mp4 -vf "select='eq(n,0)+eq(n,N-1)'"` → PSNR primul vs ultimul cadru ≥ 30 dB; `scene-720.webm` ≤ 2 MB, `scene-1080.mp4` ≤ 4 MB; culoarea medie a colțurilor în ±6 față de `#78B5DF`. Dacă PSNR e sub prag: crossfade de 0,5 s între final și început cu `xfade`, apoi re-verifică.
- [ ] **Step 6:** Commit + push (scripturi, prompturi, media optimizată).

### Task 4: Fotografiile site-ului

**Files:**
- Create: `scripts/gen/images.mjs`, `scripts/gen/prompts/images.json` (id, prompt, aspect, size, background, out)
- Output: `public/media/` — `hero/patient.webp` (transparent), `hero/avatar-1.webp`, `hero/avatar-2.webp`, `about/clinic.webp`, `services/<id>.webp` ×6, `team/<id>.webp` ×6, `testimonials/<id>.webp` ×3, `blog/<id>.webp` ×4, `results/<id>-before.webp` + `-after.webp` ×3

**Interfaces:**
- Consumes: `generateImage` (Task 1); căile din `constants.ts` (Task 2) — trebuie să coincidă 1:1.
- Produces: imagini WebP (q 80; alfa păstrat la `patient.webp`), lățimi max.: portrete 800 px, servicii/blog 1200 px, despre 1600 px.

- [ ] **Step 1:** Scrie `images.json` cu un stil comun prepus fiecărui prompt: fotografie editorială, lumină naturală moale, tonuri alb + albastru deschis, fără text/logo-uri/watermark. Pacienta: femeie zâmbitoare, pulover albastru, braț ridicat în bucurie, cadru până la talie, `background: 'transparent'`, PNG. „După” la rezultate: editare a imaginii „înainte” (`refs: [before]`), același unghi și aceeași persoană, doar dinții tratați.
- [ ] **Step 2:** Adaugă în `site.mjs` verificarea `media-complete`: fiecare cale `/media/...` din `constants.ts` + `public/media/hero/*` răspunde 200 și are `naturalWidth > 0`.
- [ ] **Step 3:** `npm run verify` → `media-complete` FAIL.
- [ ] **Step 4:** Rulează `npm run gen:images`; inspectează vizual fiecare imagine (Read); regenerează ce are defecte (mâini, dinți, text, artefacte).
- [ ] **Step 5:** Optimizează cu ffmpeg (`-c:v libwebp -quality 80`, scale la lățimile de mai sus); `patient.webp` are canal alfa (`ffprobe` → `pix_fmt` cu `a`); fiecare fișier ≤ 250 KB.
- [ ] **Step 6:** `npm run verify` → PASS. Commit + push.

### Task 5: Navigare

**Files:**
- Modify: `src/components/Header.tsx`, `src/App.tsx`

**Interfaces:**
- Consumes: `SITE` (Task 2).
- Produces: `Header` cu `navItems` = Despre noi (`about`), Servicii (`services`), Rezultate (`results`), Prețuri (`pricing`), Echipa (`team`), Recenzii (`testimonials`), Blog (`blog`); butonul „Contact” → `booking`. Transparent peste erou, alb + blur după 40 px de scroll (clasă comutată de un listener `scroll` pasiv cu `requestAnimationFrame`). Meniu mobil: `aria-expanded`, Esc închide și întoarce focusul.

- [ ] **Step 1:** Verificări noi: `nav-targets` (fiecare buton din meniu duce la o secțiune existentă, cu titlul la ≥ 80 px de sus), `nav-mobile-esc` (390 px: deschide, Esc, meniul dispare, focus pe buton).
- [ ] **Step 2:** `npm run verify` → FAIL (`about`, `results`, `pricing` lipsesc; Esc neimplementat).
- [ ] **Step 3:** Implementează header-ul (pastila albă „Contact” cu cerculeț lime și `ArrowUpRight`; hover: săgeata se rotește 45°, `--dur-fast`). Secțiunile lipsă se creează în Task 7–8; până atunci `nav-targets` rămâne FAIL doar pentru ele.
- [ ] **Step 4:** `nav-mobile-esc` PASS. Commit + push.

### Task 6: Eroul

**Files:**
- Create: `src/components/hero/HeroScene.tsx`, `src/components/hero/HeroCopy.tsx`, `src/components/hero/LoyaltyCard.tsx`, `src/hooks/useInView.ts`, `src/hooks/usePointerParallax.ts`, `src/hooks/useReducedMotion.ts`
- Modify: `src/components/Hero.tsx` (compune piesele; păstrează props `onCtaClick`, `onServicesClick`), `src/index.css`

**Interfaces:**
- Consumes: media Task 3–4, `SITE`.
- Produces: `useInView(ref, { rootMargin?: string }): boolean`; `usePointerParallax(ref, strength = 12): void` (setează `--px`/`--py` în px pe element; inactiv fără `(hover: hover) and (pointer: fine)` sau la reduced motion); `useReducedMotion(): boolean`.
- `HeroScene`: `<video muted playsInline loop autoPlay preload="metadata" poster=… aria-hidden>` cu surse în ordinea webm 1080 (`media="(min-width: 1024px)"`), mp4 1080, webm 720, mp4 720; `pause()` când `useInView` e false; la reduced motion nu se redă video (doar `<picture>` cu posterul); marginile topite cu `mask-image: radial-gradient(...)`; container cu `aspect-ratio: 16/9`.

- [ ] **Step 1:** Verificări noi: `hero-video-plays` (`currentTime` crește în 1,5 s), `hero-video-pauses` (după scroll la `#booking`, `paused === true`), `hero-reduced-motion` (emulare → niciun `video` în erou, poster vizibil), `hero-video-blocked` (blocare `*.webm`/`*.mp4` → poster vizibil, CLS < 0,05 din `PerformanceObserver` `layout-shift`), `hero-ios-attrs` (`muted`, `playsInline`, fără `controls`, prima sursă `video/webm`, există și sursă `video/mp4`), `hero-long-headline` (injectează un titlu de 2× lungime → dreptunghiul `h1` nu se intersectează cu `.loyalty-card`, iar pe ≥ 1280 px nici cu zona dintelui), `hero-headline-lines` (1440 px: `h1` are 3 rânduri = înălțime / line-height).
- [ ] **Step 2:** `npm run verify` → FAIL.
- [ ] **Step 3:** Implementează: fundal gradient `sky-2 → sky → deep`; stânga titlul din `SITE.headline` (3 rânduri, `clamp(3.5rem, 7.2vw, 7.5rem)`, weight 300, leading 0.95), avatare + pastila „+2K”, descrierea cu `SITE.highlight` în alb plin, CTA „Programează consultația” + secundar „Vezi serviciile”; dreapta `HeroScene` care ocupă ~60% din lățime, cu bleed spre dreapta; jos-stânga `LoyaltyCard` (card alb, colțuri 32 px, „98%” `deep`) cu `patient.webp` care iese peste card. Intrare: titlul pe rânduri cu stagger 60 ms (`y: 24 → 0`, `--dur-slow`, `--ease-out`), apoi descrierea, apoi scena (`scale .96 → 1`, opacity); carduri plutitoare 6–9 s, amplitudine 6–10 px, întârzieri diferite, oprite la reduced motion.
- [ ] **Step 4:** `npm run verify` → toate verificările `hero-*` PASS; capturi la 1440 și 390 px, inspectate vizual și comparate cu referința (compoziție, ierarhie, aer).
- [ ] **Step 5:** Commit + push (câte un commit pe componentă/hook, apoi integrarea).

### Task 7: Despre noi + Servicii + pagina de serviciu

**Files:**
- Create: `src/components/About.tsx`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/Reveal.tsx`
- Modify: `src/components/Services.tsx`, `src/components/ServiceDetailTemplate.tsx`, `src/App.tsx`

**Interfaces:**
- Produces: `SectionHeading({ eyebrow?: string, title: string, lead?: string, tone?: 'light'|'dark', align?: 'left'|'center' })`; `Reveal({ children, delay?: number })` = `motion.div` cu `whileInView`, `viewport={{ once: true, margin: '-10%' }}`, `y: 24 → 0`, `--dur-slow`. Toate secțiunile următoare le folosesc.
- `About` (`id="about"`): layout editorial pe 2 coloane, text mare din `ABOUT`, foto `about/clinic.webp`, 3 fapte.
- `Services`: listă editorială (imagine + titlu mare + descriere + „Vezi detalii”), fără carduri cu chenar; `onServiceClick` neschimbat. Pagina de detaliu: imaginea serviciului, beneficii, FAQ cu `<details>` (animație `grid-template-rows`), alte servicii = linkuri reale către celelalte servicii (înlocuiește `href="#"`).

- [ ] **Step 1:** Verificări noi: `about-section` (există `#about`, are imagine încărcată), `service-links` (în pagina de detaliu, „Alte servicii” deschide alt serviciu, `h1` se schimbă).
- [ ] **Step 2:** `npm run verify` → FAIL.
- [ ] **Step 3:** Implementează.
- [ ] **Step 4:** `npm run verify` → PASS (inclusiv `service-detail-back`). Commit + push.

### Task 8: Rezultate + Prețuri

**Files:**
- Create: `src/components/Results.tsx`, `src/components/ui/BeforeAfter.tsx`, `src/components/Pricing.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- `BeforeAfter({ before: string, after: string, alt: string })`: slider de comparare: `<input type="range">` nativ (accesibil, tastatură) peste imagini suprapuse; „după” decupat cu `clip-path: inset(0 0 0 var(--pos))`; aspect 4/3.
- `Results` (`id="results"`) din `RESULTS`; `Pricing` (`id="pricing"`) din `PRICING`, planul `featured` accentuat cu `deep`, CTA → `booking`.

- [ ] **Step 1:** Verificări noi: `before-after-keyboard` (focus pe slider, ArrowLeft ×10 → `--pos` scade), `pricing-cta` (click pe CTA → `#booking` în ecran), `nav-targets` acum complet.
- [ ] **Step 2:** `npm run verify` → FAIL.
- [ ] **Step 3:** Implementează.
- [ ] **Step 4:** `npm run verify` → PASS. Commit + push.

### Task 9: Echipă + Recenzii + Blog

**Files:**
- Modify: `src/components/Team.tsx`, `src/components/Testimonials.tsx`, `src/components/Blog.tsx`

**Interfaces:**
- Consumes: `SectionHeading`, `Reveal` (Task 7); imagini Task 4.
- Echipă: portrete 4/5, nume + specializare, hover discret (zoom 1.03 pe imagine). Fără iconițele sociale care nu duc nicăieri. Recenzii: un citat mare + două mai mici, avatare reale. Blog: grilă editorială (1 articol mare + 3), imagini 16/10; fără butoane fără acțiune: „Citește mai mult” devine text de afordanță doar dacă există o țintă, altfel se elimină.

- [ ] **Step 1:** Verificare nouă `no-dead-controls`: niciun `<a href="#">` și niciun `<button>` fără handler sau `type="submit"` în afara dashboard-ului admin (verificare prin React props: `__reactProps$*`.onClick).
- [ ] **Step 2:** `npm run verify` → FAIL.
- [ ] **Step 3:** Implementează.
- [ ] **Step 4:** `npm run verify` → PASS. Commit + push.

### Task 10: Programare + Footer + Chatbot + Admin

**Files:**
- Modify: `src/components/BookingForm.tsx`, `src/components/CustomDropdown.tsx`, `src/components/Footer.tsx`, `src/components/AIChatbot.tsx`, `src/components/AdminDashboard.tsx`

**Interfaces:**
- Booking: secțiune `deep`/alb, contacte din `SITE`, formularul și validarea neschimbate. `CustomDropdown`: tastatură conform FRONTEND.md §4.7 (`aria-haspopup="listbox"`, `aria-expanded`, ↑/↓/Enter/Esc), închidere la `pointerdown` în afară.
- Footer minimalist din `SITE`; linkurile duc la secțiuni reale (`onNavigate` primit din `App`).
- Chatbot și Admin: doar paleta și fontul noi; structura rămâne.

- [ ] **Step 1:** Verificări noi: `dropdown-keyboard` (focus pe trigger, ArrowDown, ArrowDown, Enter → valoarea e a doua opțiune), `footer-links` (fiecare link din footer duce la o secțiune existentă).
- [ ] **Step 2:** `npm run verify` → FAIL.
- [ ] **Step 3:** Implementează.
- [ ] **Step 4:** `npm run verify` → PASS (inclusiv `booking-validation`, `admin-roundtrip`). Commit + push.

### Task 11: Responsive, finisare, documentare

**Files:**
- Create: `scripts/verify/shots.mjs`
- Modify: componentele unde capturile arată probleme; `README.md`; `~/.claude/FRONTEND.md` (§5 + §7)

- [ ] **Step 1:** Verificări noi: `no-overflow` (la 1440, 1024, 768, 390: `document.documentElement.scrollWidth <= innerWidth`), `hero-height-mobile` (390×844: înălțimea eroului ≤ 1,6 × 844 și scena vizibilă în primul ecran sau imediat sub titlu).
- [ ] **Step 2:** `npm run verify` → notează ce pică.
- [ ] **Step 3:** `shots.mjs`: capturi full-page la cele 4 lățimi (390 prin iframe, FRONTEND.md §5.1) în `media-src/shots/`; inspectează fiecare vizual; repară suprapuneri, ritm, contrast. Pe mobil, eroul e recompus: titlul sus, scena sub el cu `object-position` pe dinte, cardul „98%” sub scenă.
- [ ] **Step 4:** `npm run lint`, `npm run build`, `npm run verify` → totul PASS; consola curată.
- [ ] **Step 5:** README: cum se personalizează (`constants.ts`, tokenii din `index.css`, înlocuirea fișierelor din `public/media/`, regenerarea cu `npm run gen:*` și `GEMINI_API_KEY`), notă despre licența imaginilor generate.
- [ ] **Step 6:** FRONTEND.md: adaugă tehnicile noi (video în buclă cu primul = ultimul cadru, video topit în fundal cu mască radială, pauză în afara ecranului etc.) + rând în Changelog.
- [ ] **Step 7:** Commit + push.
