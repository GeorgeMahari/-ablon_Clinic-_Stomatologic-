"""Optimises the downloaded photos from media-src/incoming into public/media (WebP).

Incoming file names follow docs/media-prompts.md; any extension is accepted.
Usage: python scripts/media/process-images.py
"""
import subprocess
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
INCOMING = ROOT / "media-src" / "incoming"
WORK = ROOT / "media-src" / "work"
OUT = ROOT / "public" / "media"
MAX_BYTES = 250 * 1024

# incoming stem -> (output path under public/media, max width)
JOBS = {
    "patient": ("hero/patient.webp", 720),
    "avatar-1": ("hero/avatar-1.webp", 160),
    "avatar-2": ("hero/avatar-2.webp", 160),
    "about-clinic": ("about/clinic.webp", 1600),
    **{f"service-{s}": (f"services/{s}.webp", 1200) for s in
       ["implantologie", "ortodontie", "estetica", "endodontie", "chirurgie", "pedodontie"]},
    **{f"team-{t}": (f"team/{t}.webp", 800) for t in
       ["andrei-ionescu", "maria-popa", "elena-dumitru", "radu-stan", "ioana-marin", "mihai-georgescu"]},
    **{f"testimonial-{t}": (f"testimonials/{t}.webp", 240) for t in ["andreea", "cristian", "simona"]},
    **{f"blog-{b}": (f"blog/{b}.webp", 1200) for b in ["implant-vs-punte", "gutiere", "albire", "prima-vizita"]},
    **{f"result-{r}-{w}": (f"results/{r}-{w}.webp", 1000) for r in ["fatete", "albire", "ortodontie"] for w in ["before", "after"]},
}


def find(stem):
    hits = [p for p in INCOMING.iterdir() if p.stem == stem and p.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp"}]
    return hits[0] if hits else None


def save_webp(img, dst, max_w):
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    for q in (82, 76, 70, 64):
        img.save(dst, "WEBP", quality=q, method=6)
        if dst.stat().st_size <= MAX_BYTES:
            break
    return img.size, dst.stat().st_size


missing = []
for stem, (rel, max_w) in JOBS.items():
    src = find(stem)
    if not src:
        missing.append(stem)
        continue
    if stem == "patient":
        WORK.mkdir(parents=True, exist_ok=True)
        cut = WORK / "patient-cut.png"
        subprocess.run([sys.executable, str(ROOT / "scripts/media/cutout.py"), str(src), str(cut)], check=True)
        img = Image.open(cut).convert("RGBA")
    else:
        img = Image.open(src).convert("RGB")
    size, nbytes = save_webp(img, OUT / rel, max_w)
    print(f"{rel:38} {size[0]}x{size[1]}  {nbytes // 1024} KB")

if missing:
    print("\nnot downloaded yet:", ", ".join(missing))
