# Prompturi pentru imaginile și video-ul șablonului

Imaginile se generează gratuit în **Gemini** (https://gemini.google.com, modul de creare imagini), iar video-ul eroului în **Grok Imagine** (https://grok.com).
Fiecare fișier descărcat se salvează în `media-src/incoming/` cu **numele din titlu** (extensia poate fi `.png` sau `.jpg`). Restul (decupare, buclă video, optimizare, mutare în `public/media/`) se face automat.

Sfaturi:
- Un prompt = o conversație nouă în Gemini (ca stilul să nu „curgă” de la o imagine la alta), cu excepția perechilor înainte/după.
- Dacă rezultatul are defecte (mâini ciudate, text, dinți deformați), apasă „regenerează” sau cere „încearcă din nou, mai realist”.
- Watermark-ul mic Gemini din colț nu e o problemă: se taie automat.

---

## Lotul 1 — Eroul (cel mai important)

### `hero-scene` (generează 2–3 variante: `hero-scene-1`, `hero-scene-2`, `hero-scene-3`)

```
Create a photorealistic image in 16:9 landscape format.

Ultra realistic macro product photograph, like a high-end advertising shot for a premium dental clinic. A giant, glossy, pure white human molar tooth with anatomically correct crown and smooth polished enamel sits on top of a large chrome titanium dental implant with a visible metal thread, wet with tiny water droplets.

Four tiny miniature workers (scale: each about one sixth of the tooth height) wearing matching royal blue surgical scrubs, blue surgical caps and white gloves are working on the tooth like a construction crew:
1. On top of the tooth, in the center, a worker stands bent forward holding a vertical pneumatic drill pressed into the top of the crown.
2. On the top right edge, a worker kneels and uses a long dental handpiece connected to a black flexible hose that curves down and out of the frame.
3. On the top left, a worker leans forward polishing the enamel with a handheld tool.
4. On the left side, a worker stands on a small chrome metal scaffolding tower with a ladder and polishes the side of the tooth with a round polishing disc.
Fine water spray and sparkling droplets fly from the tools where they touch the enamel.

Soft diffused studio lighting from the top left, crisp specular highlights on the enamel and the chrome, soft natural contact shadows, shallow depth of field, extremely detailed, sharp focus on the tooth and workers.

Composition: the tooth, implant and workers occupy the right half of the image, with the implant cut off by the bottom edge; the left half is completely empty. Background: perfectly plain, seamless, flat light sky blue (#78B5DF), no gradient, no vignette, no floor, no text, no logo.
```

### `patient`

```
Create a photorealistic image in 3:4 portrait format.

Professional editorial photograph of a joyful young woman in her late twenties with long wavy brown hair, wearing a soft royal blue knit sweater, laughing with a bright natural healthy smile, one arm raised in a happy celebratory fist, the other hand relaxed at her side. Framed from the waist up, facing the camera, slightly turned. Natural soft studio light, sharp focus, realistic skin texture, not overly retouched.

Background: perfectly plain, flat, light grey (#D9D9D9), no shadows on the background, no text.
```

### `avatar-1`

```
Create a photorealistic square image.

Close-up headshot of a smiling young blonde woman with a natural healthy smile, soft natural light, realistic skin, friendly expression, centered face, plain light sky blue background (#BFE0F5). Professional editorial portrait, no text.
```

### `avatar-2`

```
Create a photorealistic square image.

Close-up headshot of a smiling young woman with dark brown hair tied back, warm genuine smile with healthy white teeth, soft natural light, realistic skin, centered face, plain pale lime green background (#E6F5A8). Professional editorial portrait, no text.
```

### Video: `hero-video` (în Grok Imagine)

1. Deschide https://grok.com → **Imagine**, încarcă imaginea `hero-scene` aleasă (cea mai reușită).
2. Alege modul video / „Animate” (fără muzică dacă există opțiunea) și folosește promptul:

```
The camera stays completely still. The tiny workers keep working continuously and naturally on the giant tooth: the worker on top pushes the pneumatic drill up and down with small vibrations, the worker on the right moves the dental handpiece in small circles while the black hose sways gently, the worker on the top left polishes with small back-and-forth movements, and the worker on the scaffolding bends and straightens while polishing the side. Fine water droplets and spray sparkle around the tools. The tooth, implant, lighting and the plain sky blue background stay exactly the same. Realistic, subtle, smooth motion, no cuts, no zoom.
```

3. Descarcă video-ul ca `hero-video.mp4`. Dacă primul rezultat are mișcări ciudate, mai generează 1–2 variante (`hero-video-2.mp4`, …).

---

## Lotul 2 — Pozele site-ului

Stil comun (deja inclus în fiecare prompt): fotografie editorială realistă, lumină naturală moale, tonuri alb + albastru deschis, fără text, fără logo-uri.

### `about-clinic` (16:9)

```
Create a photorealistic image in 16:9 landscape format. Editorial interior photograph of a modern, bright, minimalist dental clinic treatment room: a white dental chair, light wood and white surfaces, soft light blue accents, large window with soft daylight, plants, spotless and calm. Shot at eye level with a 35mm lens, natural soft light, realistic, no people, no text, no logos.
```

### Servicii (4:3, câte o conversație nouă pentru fiecare)

`service-implantologie`
```
Create a photorealistic image in 4:3 format. Editorial photograph: a dentist's gloved hands holding a precise 3D-printed dental model with a titanium implant, next to a screen showing a 3D jaw scan, bright modern clinic, soft natural light, white and light blue tones, shallow depth of field, no text, no logos.
```

`service-ortodontie`
```
Create a photorealistic image in 4:3 format. Editorial photograph: a smiling young adult holding a clear transparent dental aligner near her smile, bright modern dental clinic background softly blurred, soft natural light, white and light blue tones, realistic, no text, no logos.
```

`service-estetica`
```
Create a photorealistic image in 4:3 format. Editorial photograph: close-up of a dentist comparing a porcelain veneer shade guide next to a patient's bright natural smile, bright modern clinic, soft natural light, white and light blue tones, shallow depth of field, realistic, no text, no logos.
```

`service-endodontie`
```
Create a photorealistic image in 4:3 format. Editorial photograph: a dentist in light blue scrubs working with a modern dental operating microscope over a patient in a bright clinic, focused and calm, soft natural light, white and light blue tones, realistic, no text, no logos.
```

`service-chirurgie`
```
Create a photorealistic image in 4:3 format. Editorial photograph: a calm oral surgeon in light blue scrubs, mask lowered, smiling reassuringly at a relaxed patient in a dental chair, bright modern sterile clinic, soft natural light, white and light blue tones, realistic, no text, no logos.
```

`service-pedodontie`
```
Create a photorealistic image in 4:3 format. Editorial photograph: a friendly female pediatric dentist in light blue scrubs showing a happy 7-year-old child how to brush teeth on a large toy tooth model, bright cheerful modern clinic, soft natural light, white and light blue tones, realistic, no text, no logos.
```

### Echipa (4:5, portrete, aceeași lumină și același fundal la toate)

Prompt de bază — înlocuiește `[PERSOANA]`:
```
Create a photorealistic image in 4:5 portrait format. Professional editorial headshot of [PERSOANA], wearing a light blue medical scrub top, arms relaxed, friendly confident smile with healthy teeth, framed from the chest up, soft natural studio light, plain very light blue background (#EAF5FC), realistic skin texture, sharp focus, no text, no logos.
```

| Fișier | [PERSOANA] |
|---|---|
| `team-andrei-ionescu` | a confident male dentist in his mid forties with short dark hair and a trimmed beard |
| `team-maria-popa` | a female orthodontist in her late thirties with shoulder-length chestnut hair |
| `team-elena-dumitru` | a female cosmetic dentist in her early thirties with long blonde hair tied back |
| `team-radu-stan` | a male endodontist in his late thirties with short light brown hair and glasses |
| `team-ioana-marin` | a warm female pediatric dentist in her early thirties with curly dark hair |
| `team-mihai-georgescu` | a male oral surgeon in his early fifties with short grey hair |

### Recenzii (1:1)

Prompt de bază — înlocuiește `[PERSOANA]`:
```
Create a photorealistic square image. Natural candid portrait of [PERSOANA], genuine happy smile, soft natural daylight, softly blurred bright interior background in white and light blue tones, realistic, no text.
```

| Fișier | [PERSOANA] |
|---|---|
| `testimonial-andreea` | a woman in her early thirties with straight dark hair |
| `testimonial-cristian` | a man in his late thirties with short hair and stubble |
| `testimonial-simona` | a mother in her late thirties with light brown hair |

### Blog (16:10)

`blog-implant-vs-punte`
```
Create a photorealistic image in 16:10 landscape format. Editorial still life: a dental model showing a titanium implant next to a model of a dental bridge on a clean white surface with soft light blue accents, soft natural light, shallow depth of field, no text.
```

`blog-gutiere`
```
Create a photorealistic image in 16:10 landscape format. Editorial still life: a pair of clear transparent dental aligners in an open minimal white case on a light blue surface, soft natural light, shallow depth of field, no text, no logos.
```

`blog-albire`
```
Create a photorealistic image in 16:10 landscape format. Editorial photograph: close-up of a woman's bright white natural smile, soft natural light, white and light blue tones, realistic, no text.
```

`blog-prima-vizita`
```
Create a photorealistic image in 16:10 landscape format. Editorial photograph: a small happy child sitting in a dental chair giving a thumbs up, a friendly dentist in light blue scrubs beside, bright cheerful modern clinic, soft natural light, no text, no logos.
```

### Rezultate înainte/după (4:3) — „înainte” și „după” în **aceeași** conversație

Pentru fiecare pereche: întâi promptul „înainte”, apoi, în aceeași conversație, promptul „după”.

`result-fatete-before`
```
Create a photorealistic image in 4:3 format. Clinical close-up photograph of a person's smile (lips and teeth only) showing slightly uneven, chipped and yellowish front teeth, neutral soft clinical light, realistic, no text.
```
`result-fatete-after`
```
Now create the exact same photo, same person, same lips, same angle and same lighting, but with beautiful natural-looking porcelain veneers: even, well-shaped, bright natural white front teeth. Keep everything else identical.
```

`result-albire-before`
```
Create a photorealistic image in 4:3 format. Clinical close-up photograph of a person's smile (lips and teeth only) with well-aligned but noticeably yellow, stained teeth, neutral soft clinical light, realistic, no text.
```
`result-albire-after`
```
Now create the exact same photo, same person, same lips, same angle and same lighting, but after professional teeth whitening: the same teeth, naturally several shades whiter. Keep everything else identical.
```

`result-ortodontie-before`
```
Create a photorealistic image in 4:3 format. Clinical close-up photograph of a person's smile (lips and teeth only) with crowded, crooked lower and upper front teeth, neutral soft clinical light, realistic, no text.
```
`result-ortodontie-after`
```
Now create the exact same photo, same person, same lips, same angle and same lighting, but after orthodontic treatment: the same teeth perfectly straight and aligned. Keep everything else identical.
```
