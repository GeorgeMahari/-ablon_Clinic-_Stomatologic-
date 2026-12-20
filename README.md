# Luminis Dental: șablon de site pentru clinici stomatologice

Site de prezentare pentru o clinică stomatologică, cu erou video, servicii cu pagini de detaliu, rezultate înainte/după, prețuri, echipă, recenzii, blog, formular de programare, asistent virtual și un panou admin demonstrativ.

Tehnologii: React 19, Vite 6, Tailwind CSS 4, Motion, lucide-react. Fără backend și fără chei API.

## Pornire

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # versiunea de producție, în dist/
```

## Personalizare

Aproape totul se schimbă din trei locuri.

### 1. Texte și date: `src/constants.ts`

Toate blocurile marcate `// DEMO` sunt date de exemplu:

| Constantă | Ce conține |
|---|---|
| `SITE` | numele clinicii, titlul din erou, telefon, email, adresă, program, rețele sociale, statisticile din erou (`patientsCount`, `loyalty`), linkurile legale (`legal.privacy`, `legal.terms`) |
| `ABOUT` | textul și cifrele din „Despre noi” |
| `SERVICES` | serviciile, cu descriere, beneficii și întrebări frecvente (fiecare are pagina lui) |
| `RESULTS` | cazurile înainte/după |
| `PRICING` | prețurile (`featured: true` evidențiază un card) |
| `TEAM`, `TESTIMONIALS`, `BLOG_POSTS` | echipa, recenziile, articolele |

Linkurile „Politica de confidențialitate” și „Termeni și condiții” apar în subsol doar după ce completați `SITE.legal`. Conform GDPR, clinica trebuie să le aibă.

### 2. Culori și font: `src/index.css`

Blocul `@theme` de la începutul fișierului:

- `--color-hero`: albastrul eroului. **Trebuie să fie identic cu fundalul video-ului**, altfel se vede o margine. Dacă schimbați video-ul, măsurați culoarea de fundal și actualizați-o aici.
- `--color-deep`, `--color-sky`, `--color-mist`: nuanțele de albastru.
- `--color-lime`: accentul (butoane, bife).
- `--color-ink`: textul închis.
- Fontul e Manrope, încărcat în `index.html`.

### 3. Imagini și video: `public/media/`

| Folder | Fișiere | Dimensiune recomandată |
|---|---|---|
| `hero/` | `scene.webm`, `scene.mp4` (+ variantele `-720`), `poster.webp`, `patient.webp`, avatare | video 1472×768; pacienta PNG/WebP cu fundal transparent |
| `about/` | o fotografie a clinicii | 1344×756 |
| `services/` | câte o imagine pentru fiecare serviciu | 1152×864 |
| `results/` | `<id>-before.webp` și `<id>-after.webp` pentru fiecare caz | 1000×750, același cadru în ambele |
| `team/` | portrete | 800×1000 |
| `testimonials/`, `blog/` | avatare și imagini de articol | 240×240, 1200×750 |

Căile sunt cele din `constants.ts`. Pentru Rezultate, adăugați câmpurile `before` și `after` fiecărui caz din `RESULTS`. Fără ele, sliderul funcționează cu placeholdere („Fotografie înainte” / „Fotografie după”). Puteți completa și doar una dintre cele două fotografii.

Prompturile folosite pentru imaginile și video-ul demo sunt în `docs/media-prompts.md`. Pentru un video nou, puneți clipul în `media-src/incoming/hero-video.mp4` și rulați `bash scripts/media/process-hero.sh`. Scriptul face bucla continuă, posterul și variantele webm/mp4. Verificarea lor se face cu `bash scripts/media/check-hero.sh`.

- Aveți nevoie de ffmpeg și de Python cu `torch`, `opencv-python`, `numpy` și `pillow`.
- Puneți și imaginea din care a fost animat clipul, în `media-src/incoming/hero-scene.jpg`. Din ea vin detaliile clare (`hero_sharpen.py`, circa 10 minute, o singură dată; ștergeți `media-src/work/hero` ca să se refacă).
- Camera trebuie să fie fixă. Fiecare personaj merge înainte și înapoi între două cadre în care stă pe loc. Cadrele și zonele personajelor sunt scrise în `hero_loop.py` pentru clipul demo și trebuie ajustate pentru alt clip.

## Ce trebuie conectat la lansare

- **Formularul de programare** (`src/components/BookingForm.tsx`, comentariul `DEMO` din `handleSubmit`): trimiterea reală către email, CRM sau sistemul de programări al clinicii.
- **Asistentul virtual** (`src/components/AIChatbot.tsx`): răspunde din datele din `constants.ts`, deci nu inventează prețuri. Funcția `reply` poate fi înlocuită cu un API real.
- **Panoul admin** (`src/components/AdminDashboard.tsx`): este o prezentare cu date fictive. Butonul de acces din colțul stânga-jos trebuie scos sau protejat înainte de lansare.

## Verificare

Cu serverul de dezvoltare pornit:

```bash
npm run lint      # TypeScript
npm run verify    # verificări în Chrome headless: consolă, navigare, formular, tastatură, video, overflow
```

`node scripts/verify/shots.mjs --full` salvează capturi la 1440, 1024, 768 și 390 px în `media-src/shots/`.

---

Dezvoltator site web și automatizări: Mahari George, 2026
