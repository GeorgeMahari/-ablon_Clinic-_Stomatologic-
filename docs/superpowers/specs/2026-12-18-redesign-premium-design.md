# Redesign premium al șablonului de clinică stomatologică

Data: 2026-12-18 · Ramura: `George`

## 1. De ce

Șablonul se vinde clinicilor stomatologice. Demo-ul trebuie să convingă din primele secunde, iar fiecare clinică trebuie să-l poată adapta ușor (logo, culori, texte, poze). Calitatea vizuală e prioritatea: realist, viu, profesional, nu „șablon medical generic” și nu SVG-uri desenate și suprapuse.

Referință vizuală: `Exemplu_interfață.png` (concept Dribbble, folosit doar ca inspirație; nu se copiază numele, logo-ul sau textele lui și nu intră în repo).

## 2. Obiective, non-obiective, anti-obiective

**Obiective**
- Erou asimetric: titlu editorial uriaș în stânga, în dreapta o scenă fotorealistă și animată cu un dinte gigantic pe implant și patru muncitori în miniatură care lucrează pe el.
- Toate secțiunile existente (Servicii, Echipă, Testimoniale, Blog, Programare, Footer, pagina de serviciu, Admin) reinterpretate în același limbaj vizual.
- Poze reale (generate fotorealist) în locul tuturor casetelor gri „Imagine …”.
- Funcționalitatea actuală păstrată: navigare, pagina de detaliu a serviciului, formularul cu validare, chatbot, dashboard-ul admin.
- Responsive adevărat (desktop, laptop, tabletă, telefon), cu o compoziție gândită separat pentru mobil.
- Totul personalizabil dintr-un singur loc (texte, contacte, statistici, imagini, culori).

**Non-obiective**
- Backend, API-uri reale, chatbot AI funcțional (rămân cum sunt).
- Dependențe noi grele (Three.js, GSAP).

**Anti-obiective** (eșec chiar dacă „merge”)
- Scenă din SVG-uri/PNG-uri lipite care se mișcă „în bloc”.
- Video care se vede ca o casetă dreptunghiulară sau care „sare” la reluare.
- Site lent pe telefon sau cu deplasări de layout la încărcare.
- Imagini cu licență care nu permite revânzarea.

## 3. Constrângeri

- Stack existent: React 19, Vite 6, Tailwind 4, `motion` 12, `lucide-react`. Nu se adaugă framework-uri noi de animație.
- Nu există poze sau video-uri locale; toate se generează.
- Cheia Google AI Studio stă doar în variabila de mediu de utilizator `GEMINI_API_KEY`, niciodată în fișiere. Scripturile de generare rulează local în Node; cheia nu ajunge în site (se scoate `define`-ul din `vite.config.js`, care ar fi inclus-o în bundle-ul public).
- Reguli din FRONTEND.md: animații doar pe `transform`/`opacity`, `prefers-reduced-motion`, focus vizibil, fără layout shift, hover doar pe dispozitive cu mouse.
- Git: lucru pe `George`, commit + push după fiecare schimbare mică.

## 4. Abordări luate în calcul

| Abordare | Pro | Contra | Decizie |
|---|---|---|---|
| **A. Imagini + video generate cu AI (Google)** | Fotorealist, viu, se încarcă ușor, licență comercială pe rezultate | Muncitorii nu se controlează separat; cost mic de generare | **Aleasă** |
| B. 3D în browser (Three.js) | Adâncime reală, interactiv | +~600 KB JS, greu pe mobil, modelele realiste gratuite au licențe care interzic redistribuirea | Respinsă |
| C. PNG-uri decupate în straturi | Control pe fiecare element | Mișcare „în bloc”, exact aspectul de evitat | Respinsă |
| D. SVG desenat în cod | Mic, controlabil | Stilizat/desen animat, interzis explicit | Respinsă |

Utilizatorul a lăsat alegerea la mine („fă cum știi mai bine”).

## 5. Cum se face

> **Schimbare 2026-12-19 — totul gratuit.** Utilizatorul cere cost zero. API-ul Google cere facturare (Free Tier = 0 imagini), iar sursele gratuite automate testate (Pollinations, Hugging Face anonim) au dat rezultate inutilizabile sau cote epuizate, iar calculatorul nu are GPU pentru generare locală. Decizie: imaginile se generează manual, gratuit, în aplicația **Gemini** (Nano Banana), iar video-ul eroului în **Grok Imagine**, cu prompturile din `docs/media-prompts.md`. Fișierele ajung în `media-src/incoming/`; decuparea (rembg, local), bucla video (ffmpeg, crossfade început/sfârșit, fiindcă Grok nu primește ultimul cadru), tăierea watermark-ului și optimizarea rămân automate. Scripturile pentru API-ul Google rămân în repo pentru cine are facturare.

### 5.1 Producția de imagini și video (scripturi în `scripts/generate/`)

1. **Cadrul-cheie al scenei** (Nano Banana Pro / cel mai bun model de imagine disponibil pe cheie): dinte molar alb lucios pe implant cromat, 4 muncitori în miniatură în salopete albastre (burghiu vertical sus, lustruire sus-dreapta, furtun/curățare dreapta, lustruire de pe schelă stânga), schelă metalică, stropi fini. Fundal **uni, exact culoarea eroului**, lumină de studio. Format **16:9** (formatul video de lucru), scena în dreapta cadrului, spațiu liber în stânga; pe mobil se încadrează cu `object-position`. 2K. Se generează câteva variante, aleg cea mai bună.
2. **Video în buclă** (Gemini Omni Flash, `gemini-omni-1.2-flash`, interpolare între cadre; Veo a fost retras în iunie 2026): același cadru ca **prim și ultim frame** → bucla se închide fără săritură. Mișcări cerute în prompt: burghiu care vibrează, lustruire circulară, furtun care se leagănă, corpuri care se apleacă, picături. 8 s.
3. **Post-procesare cu ffmpeg** (instalat): WebM (VP9) + MP4 (H.264) pentru Safari, 720p și 1080p, fără sunet, ~1–3 MB; poster WebP/AVIF din primul cadru.
4. **Poze de site** (același model de imagine, stil fotografic consecvent, paleta albastru/alb): pacientă zâmbitoare (decupată cu fundal transparent prin `rembg` (unealtă Python instalată local, nu dependență a site-ului), ca să interacționeze cu cardul de statistici), 2 avatare pentru „+2K”, 6 medici, 6 servicii, 4 articole de blog, 3 pacienți pentru testimoniale, interior clinică, rezultate înainte/după.
5. Toate imaginile: WebP/AVIF optimizate, cu `width`/`height` sau `aspect-ratio`; fișierele sursă nu intră în repo, doar cele optimizate din `public/media/`.

Costul estimat: imagini ~0,05–0,25 $/buc (~25–40 buc cu variante), video ~0,10 $/s la 720p pe Omni Flash (câteva încercări de 8 s) → **aprox. 5–25 $ total**. Prețurile exacte se verifică în contul AI Studio înainte de generare.

### 5.2 Compoziția eroului

- Fundal atmosferic: gradient calm `#83BCE3 → #78B5DF → #4D95CA`, culoarea de bază identică cu fundalul video.
- Video-ul nu stă într-o casetă: marginile se topesc în fundal cu `mask-image` radial, iar fundalul lui are aceeași culoare cu secțiunea.
- Stânga: logo + navigare, titlu pe 3 rânduri (font foarte mare, greutate subțire), avatare + „+2K”, descriere, CTA principal. Jos-stânga: cardul alb „98%” cu pacienta decupată care iese peste el.
- Carduri plutitoare cu animații lente, durate diferite.
- Parallax foarte fin la mouse (doar desktop, oprit la reduced motion).
- Video oprit când eroul iese din ecran (`IntersectionObserver`) și înlocuit de poster la `prefers-reduced-motion` sau dacă video-ul nu se încarcă.

### 5.3 Sistem de design

- Culori ca tokeni în `@theme`: `sky #78B5DF`, `sky-2 #83BCE3`, `deep #4D95CA`, `mist #EAF5FC`, `lime #D9F36A`, alb; text alb / `rgba(255,255,255,.82)` pe albastru, `deep`/slate pe alb.
- Font: **Manrope** (variabil, suportă diacriticele românești; din lista utilizatorului, mai puțin folosit ca Inter). Titluri 200–300, text 400–500.
- Colțuri mari, umbre minime, fără chenare inutile, mult spațiu gol.
- Tokeni de mișcare și reguli din FRONTEND.md §1.

### 5.4 Navigare

Stânga logo, centru linkuri, dreapta butonul alb „Contact” în formă de pastilă, cu cerculeț lime și săgeată. Transparentă peste erou, devine albă/blur la scroll. Meniu mobil accesibil (Esc, focus). Linkurile duc la secțiunile reale: Despre noi, Servicii, Rezultate, Prețuri, Echipă, Recenzii, Blog. Butonul Contact duce la Programare.

### 5.5 Restul site-ului

| Secțiune | Tratament |
|---|---|
| **Despre noi** (nouă, rezolvă linkul mort) | Layout editorial: text mare + foto interior clinică |
| Servicii | Listă spațioasă cu imagini, fără „carduri de dashboard”; pagina de detaliu în același stil |
| **Rezultate** (nouă) | Galerie înainte/după cu slider de comparare |
| **Prețuri** (nouă) | Suprafețe albe, accente albastre, CTA vizibil |
| Echipă | Portrete reale, hover discret |
| Recenzii | Testimoniale editoriale, mișcare subtilă |
| Blog | Grilă editorială cu fotografii |
| Programare | Formularul actual, restilizat, validarea păstrată |
| Footer | Minimalist |
| Admin | Paleta nouă; structura rămâne |

Animații la scroll doar pe titlurile și blocurile principale, o singură dată.

### 5.6 Personalizare pentru cumpărători

Tot conținutul editabil (nume clinică, titluri, contacte, statistici, prețuri, servicii, echipă, testimoniale, articole, căi de imagini) stă în `src/constants.ts`, extins. Culorile și fontul sunt doar tokeni în `index.css`. README-ul explică ce se schimbă și unde.

## 6. Verificare

- `npm run lint` (tsc) și `npm run build` fără erori.
- Chrome headless (script CDP, ca până acum): consola curată, toate linkurile din meniu ajung la secțiuni, formularul validează, pagina de serviciu și admin merg.
- Capturi la 1440, 1024, 768 și 390 px (§5.1 din FRONTEND.md, iframe pentru mobil); fără overflow orizontal.
- Video-ul rulează, bucla nu sare, se oprește în afara ecranului, poster la reduced motion.
- Fără layout shift la încărcarea imaginilor.

## 7. Decizii ale utilizatorului (2026-12-19)

1. **Conținut demo realist în română** (titlu, servicii reale, prețuri și statistici exemplu), marcat ca exemplu în `constants.ts`.
2. **Cheia Google AI Studio** e setată în variabila de mediu de utilizator `GEMINI_API_KEY`. Modele disponibile verificate: imagini (`gemini-3-pro-image`, `gemini-nano-banana-3`, `gemini-3.1-flash-image` etc.) și video (`gemini-omni-1.2-flash`). Chei Grok/OpenRouter nu există pe sistem și nu sunt necesare.

## 8. Lăsat la constructor

Promptarea exactă a imaginilor/video, alegerea celor mai bune variante, breakpoint-urile exacte, durata animațiilor în limitele FRONTEND.md, structura componentelor noi.
