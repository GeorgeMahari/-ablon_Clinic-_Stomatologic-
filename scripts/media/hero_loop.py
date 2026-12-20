"""Builds the endless hero loop from the sharpened clip (run hero_sharpen.py first).

The camera is locked, so only the workers move. Everything else comes from the sharp
still. Each worker plays forward and then backward between two frames in which they
are naturally at rest, so there is no cut and no dissolve. Phases differ per worker:
they never turn around together.
Output: media-src/work/hero-loop.mp4
"""
import subprocess
from pathlib import Path

import cv2
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
W = ROOT / "media-src" / "work"
LOOP = 232  # frames; must be a whole number of every worker's round trips, 2 * (last - first)
X0 = 350    # clip px: nothing moves left of this

# worker: (first rest frame, last rest frame, phase)
# polisher and driller share one clock: the driller's hose passes behind the polisher's tool
WORKERS = {
    "polisher": (23, 81, 40),
    "driller": (23, 81, 40),
    "sprayer": (10, 126, 20),
    "scaffold": (5, 121, 150),
}


def read(p):
    return cv2.imdecode(np.fromfile(p, np.uint8), 1)


def up2(a):
    return cv2.resize(a, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)


def position(t, a, b, phase):
    k = (t + phase) % (2 * (b - a))
    return a + k if k <= b - a else b - (k - (b - a))


def seam(cost, x0, x1, y0, y1):
    """Quietest top-to-bottom path through a strip: a cut no worker ever crosses."""
    c = cost[y0:y1, x0:x1].astype(np.float32) ** 2 + 1
    acc = c.copy()
    for y in range(1, len(c)):
        p = np.pad(acc[y - 1], 1, constant_values=1e12)
        acc[y] += np.minimum(np.minimum(p[:-2], p[1:-1]), p[2:])
    x = int(acc[-1].argmin())
    path = [x]
    for y in range(len(c) - 2, -1, -1):
        l, r = max(0, x - 1), min(c.shape[1], x + 2)
        x = l + int(acc[y, l:r].argmin())
        path.append(x)
    path = np.array(path[::-1]) + x0
    print("seam motion max", round(float(max(cost[y0 + i, p] for i, p in enumerate(path))), 1))
    out = np.full(cost.shape[0], path[-1])
    out[:y0], out[y0:y1] = path[0], path
    return out[:, None]


def territories(rng):
    """Splits the frame so each pixel belongs to at most one worker."""
    yy, xx = np.mgrid[:rng.shape[0], :rng.shape[1]]
    ab = seam(rng, 476, 506, 60, 150)
    # between the driller's leg and the sprayer's nozzle there are only ~2 px: placed by hand
    bc = np.interp(np.arange(rng.shape[0]), [92, 101, 131, 136], [572, 557, 557, 560]).round()[:, None]
    top = yy < 152
    scaffold = (xx < 512) & (yy >= 178) & (yy < 318) & ((yy < 283) | (xx < 466))
    scaffold |= (xx < 412) & (yy > 130) & (yy < 318)
    scaffold &= ~((xx >= 412) & (xx < 436) & (yy < 194))
    return {
        "scaffold": scaffold,
        "polisher": ~scaffold & (xx < ab) & (yy < 194) & (xx > 400),
        "driller": ~scaffold & (xx >= ab) & (xx < bc) & top,
        "sprayer": (xx >= bc) & ((yy < 270) | (xx > 650)) & (top | (xx > 560)),
    }


def main():
    for n, (a, b, _) in WORKERS.items():
        assert LOOP % (2 * (b - a)) == 0, n
    files = sorted((W / "hero" / "up").glob("*.png"))
    full = [read(f) for f in files]
    lo = np.stack([cv2.resize(f, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) for f in full[::3]])
    med = np.median(lo, 0).astype(np.uint8)
    rng = (lo.max(0).astype(int) - lo.min(0)).max(2).astype(np.float32)
    rng = cv2.GaussianBlur(rng, (0, 0), 1)
    up = np.stack([f[:, 2 * X0:] for f in full])
    del full, lo

    # base: sharp still for the objects, clean averaged sky elsewhere (no frozen droplets)
    plate = read(W / "hero" / "plate.png").astype(np.float32)
    sky_col = cv2.GaussianBlur(med, (0, 0), 3).astype(np.float32)
    ref = np.median(med[:, :340].reshape(-1, 3), 0)
    sky = (np.abs(sky_col - ref).max(2) < 22).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(sky)
    sky = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 60]).astype(np.uint8)
    sky = cv2.erode(sky, np.ones((3, 3)))
    sky = np.clip(cv2.GaussianBlur(up2(sky.astype(np.float32)), (0, 0), 2), 0, 1)[..., None]
    still_sky = (np.abs(cv2.resize(plate, (736, 384), interpolation=cv2.INTER_AREA) - med).max(2) < 6) & (rng < 12)
    plate += np.median((med.astype(np.float32) - cv2.resize(plate, (736, 384), interpolation=cv2.INTER_AREA))[still_sky], 0)
    base = up2(cv2.GaussianBlur(med, (0, 0), 1.5)).astype(np.float32) * sky + plate * (1 - sky)

    # static soft matte per worker: wherever that worker ever moves
    moving = cv2.dilate((rng > 14).astype(np.uint8), np.ones((9, 9)))
    moving = cv2.morphologyEx(moving, cv2.MORPH_CLOSE, np.ones((9, 9)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(moving)
    moving = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 400]).astype(np.float32)
    mattes = {}
    for name, area in territories(rng).items():
        # feathered towards the still, almost hard (1 px) between neighbours
        m = cv2.GaussianBlur(up2(moving), (0, 0), 4) * cv2.GaussianBlur(up2(area.astype(np.float32)), (0, 0), 1.2)
        mattes[name] = np.clip(m, 0, 1)[:, 2 * X0:]
    dbg = np.dstack([mattes["polisher"], mattes["driller"], mattes["sprayer"] + mattes["scaffold"]])
    cv2.imencode(".png", (np.clip(dbg, 0, 1) * 160 + base[:, 2 * X0:] * .37).astype(np.uint8))[1].tofile(W / "hero" / "mattes.png")

    clean = base[:, 2 * X0:]
    h, w = base.shape[:2]
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{w}x{h}", "-r", "24",
                           "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-c:v", "libx264", "-crf", "10", "-preset", "medium",
                           "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                           str(W / "hero-loop.mp4")], stdin=subprocess.PIPE)
    # The drill bit and the water jet touch the same spot of the tooth. There the driller
    # only supplies what is darker than the tooth (the bit), the sprayer what is lighter
    # (the jet), over a tooth cleaned of both. Next to it, the driller's trouser leg is
    # removed from the sprayer's footage.
    def soft_box(x0, y0, x1, y1):
        m = np.zeros(med.shape[:2], np.float32)
        m[y0:y1, x0:x1] = 1
        return np.clip(cv2.GaussianBlur(up2(m), (0, 0), 1.5), 0, 1)[:, 2 * X0:]

    def key(x, lo, width, grow=3):
        x = cv2.dilate(x.astype(np.float32), np.ones((grow, grow)))
        return cv2.GaussianBlur(np.clip((x - lo) / width, 0, 1), (0, 0), 1)[..., None]

    spot, strip = soft_box(542, 133, 562, 152)[..., None], soft_box(550, 84, 570, 136)[..., None]
    edge = soft_box(550, 84, 559, 130)[..., None]
    ys, xs = slice(160, 320), slice(2 * (530 - X0), 2 * (580 - X0))
    calm = up2(med)[:, 2 * X0:].astype(np.float32)
    calm[ys, xs] = np.median(up[:, ys, xs], 0)
    # the leg is there most of the time, so a median would keep it: take the brighter sky
    ys, xs = slice(160, 256), slice(2 * (550 - X0), 2 * (572 - X0))
    calm[ys, xs] = np.percentile(up[:, ys, xs], 85, axis=0)
    luma = calm.mean(2)
    both = (mattes["driller"] + mattes["sprayer"])[..., None]
    for t in range(LOOP):
        now = {n: up[position(t, *w)].astype(np.float32) for n, w in WORKERS.items()}
        d, s = now["driller"], now["sprayer"]
        leg = key((s[..., 0] - s[..., 2]) - (calm[..., 0] - calm[..., 2]), 12, 15, 5) * strip
        leg = np.maximum(leg, key(luma - s.mean(2), 5, 8, 5) * edge)  # its soft outline
        s = now["sprayer"] = s * (1 - leg) + calm * leg
        touch = calm + (s - calm) * key(s.mean(2) - luma, 8, 10)
        touch += (d - touch) * key(luma - d.mean(2), 14, 18)
        acc = clean * (1 - np.clip(sum(mattes.values()), 0, 1))[..., None]
        for name in WORKERS:
            acc += now[name] * mattes[name][..., None]
        acc += (touch * both + clean * (1 - both) - acc) * spot
        out = base.copy()
        out[:, 2 * X0:] = acc
        ff.stdin.write(np.clip(out + .5, 0, 255).astype(np.uint8).tobytes())
    ff.stdin.close()
    assert ff.wait() == 0
    print("loop:", LOOP, "frames,", LOOP / 24, "s")


main()
