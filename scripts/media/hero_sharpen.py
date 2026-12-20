"""Trains a tiny 2x upscaler on the hero scene itself and applies it to the clip.

The clip is a low-resolution animation of hero-scene.jpg, so the sharp still shows
exactly what the workers, tools and tooth should look like. No downloads needed.
Output (media-src/work/hero): plate.png (sharp still aligned to the clip) and up/NNN.png.
Usage: python scripts/media/hero_sharpen.py [minutes=8]
"""
import io
import random
import sys
import time
from pathlib import Path

import cv2
import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "media-src" / "incoming"
OUT = ROOT / "media-src" / "work" / "hero"
MINUTES = float(sys.argv[1]) if len(sys.argv) > 1 else 8
random.seed(1), np.random.seed(1), torch.manual_seed(1)
torch.set_num_threads(8)


def read(p):
    return cv2.cvtColor(cv2.imdecode(np.fromfile(p, np.uint8), 1), cv2.COLOR_BGR2RGB)


def write(p, rgb):
    cv2.imencode(".png", cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR))[1].tofile(p)


def frames():
    import subprocess
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(SRC / "hero-video.mp4"), "-map", "0:v:0",
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, 384, 736, 3)


def align(still, f0):
    """Sharp still warped onto the first frame's geometry, at 2x the clip's size."""
    g = lambda x: cv2.cvtColor(x, cv2.COLOR_RGB2GRAY).astype(np.float32)
    up = cv2.resize(f0, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
    H, W = up.shape[:2]
    s = cv2.resize(still, (W, round(W * still.shape[0] / still.shape[1])), interpolation=cv2.INTER_CUBIC)
    M = np.float32([[1, 0, 0], [0, 1.03, 14]])
    cc, M = cv2.findTransformECC(g(up), g(s), M, cv2.MOTION_AFFINE, (3, 400, 1e-7), None, 7)
    print("alignment", round(cc, 4))
    sx, sy = still.shape[1] / s.shape[1], still.shape[0] / s.shape[0]
    M[0] *= sx
    M[1] *= sy  # sample the original once instead of twice
    return cv2.warpAffine(still, M, (W, H), flags=cv2.INTER_LANCZOS4 | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)


class Net(nn.Module):
    def __init__(self, c=40, n=8):
        super().__init__()
        self.head = nn.Conv2d(3, c, 3, padding=1)
        self.body = nn.ModuleList(nn.Sequential(nn.Conv2d(c, c, 3, padding=1), nn.ReLU(True), nn.Conv2d(c, c, 3, padding=1)) for _ in range(n))
        self.tail = nn.Sequential(nn.Conv2d(c, 12, 3, padding=1), nn.PixelShuffle(2))
        nn.init.zeros_(self.tail[0].weight), nn.init.zeros_(self.tail[0].bias)

    def forward(self, x):
        h = self.head(x)
        for b in self.body:
            h = h + b(h)
        return F.interpolate(x, scale_factor=2, mode="bicubic", align_corners=False) + self.tail(h)


def degrade(hi):
    """Imitates the generator's softness and compression."""
    s = random.uniform(0.3, 1.1)
    lo = cv2.resize(cv2.GaussianBlur(hi, (0, 0), s), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA)
    b = io.BytesIO()
    Image.fromarray(lo).save(b, "JPEG", quality=random.randint(45, 92))
    return np.asarray(Image.open(b))


def main():
    (OUT / "up").mkdir(parents=True, exist_ok=True)
    vid = frames()
    plate = align(read(SRC / "hero-scene.jpg"), vid[0])
    write(OUT / "plate.png", plate)
    extra = [plate, plate, plate, read(SRC / "hero-scene-alt.jpg")]
    P, B = 48, 12

    def crop(h, w):
        # the left half is empty sky: sample the scene
        x0 = int(w * .46) if random.random() < .95 else 0
        return random.randrange(0, h - P), random.randrange(x0, w - P)

    def sample():
        if random.random() < .4:
            y, x = crop(384, 736)
            lo, hi = vid[0][y:y + P, x:x + P], plate[2 * y:2 * (y + P), 2 * x:2 * (x + P)]
        else:
            im = random.choice(extra)
            y, x = crop(im.shape[0] // 2, im.shape[1] // 2)
            hi = im[2 * y:2 * (y + P), 2 * x:2 * (x + P)]
            a = random.uniform(-25, 25)
            M = cv2.getRotationMatrix2D((P, P), a, random.uniform(.95, 1.2))
            M[:, 2] += np.random.uniform(-1, 1, 2)
            hi = cv2.warpAffine(hi, M, (2 * P, 2 * P), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)
            lo = degrade(hi)
        if random.random() < .5:
            lo, hi = lo[:, ::-1], hi[:, ::-1]
        t = lambda z: torch.from_numpy(z.copy()).permute(2, 0, 1).float() / 255
        return t(lo), t(hi)

    net = Net()
    opt = torch.optim.Adam(net.parameters(), 1e-3)
    t0, it, avg = time.time(), 0, 0
    while (el := (time.time() - t0) / (MINUTES * 60)) < 1:
        for g in opt.param_groups:
            g["lr"] = 1e-3 * (.02 + .98 * .5 * (1 + np.cos(np.pi * el)))
        lo, hi = map(torch.stack, zip(*(sample() for _ in range(B))))
        out = net(lo)
        dx = lambda z: z[..., 1:] - z[..., :-1]
        dy = lambda z: z[..., 1:, :] - z[..., :-1, :]
        loss = F.l1_loss(out, hi) + F.l1_loss(dx(out), dx(hi)) + F.l1_loss(dy(out), dy(hi))
        opt.zero_grad(), loss.backward(), opt.step()
        avg = .99 * avg + .01 * loss.item() if it else loss.item()
        if it % 300 == 0:
            print(it, round(avg, 5), f"{el:.0%}", flush=True)
        it += 1
    torch.save(net.state_dict(), OUT / "net.pt")
    with torch.no_grad():
        for i, f in enumerate(vid):
            x = torch.from_numpy(f.copy()).permute(2, 0, 1)[None].float() / 255
            y = net(x)[0].clamp(0, 1).permute(1, 2, 0).numpy()
            write(OUT / "up" / f"{i:03d}.png", (y * 255).round().astype(np.uint8))
    print("done", it, "iterations,", len(vid), "frames")


main()
