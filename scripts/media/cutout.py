"""Removes a plain, light, low-saturation studio background from a portrait.

Only background-like pixels connected to the image border are removed, so light
details inside the subject (teeth, eyes, highlights) are never punched out.
Usage: python scripts/media/cutout.py <in.jpg> <out.png>
"""
import sys

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

src, dst = sys.argv[1], sys.argv[2]
img = Image.open(src).convert("RGB")
a = np.asarray(img).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
mx, mn = a.max(axis=2), a.min(axis=2)
sat = (mx - mn) / np.maximum(mx, 1)
lum = 0.299 * r + 0.587 * g + 0.114 * b

# background candidates: neutral grey, fairly light
cand = (sat < 0.07) & (lum > 150) & (lum < 235)
cand = ndimage.binary_opening(cand, iterations=1)

# keep only candidate regions touching the border
labels, _ = ndimage.label(cand)
border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
bg = np.isin(labels, border[border > 0])
bg = ndimage.binary_closing(bg, iterations=2)
bg = ndimage.binary_fill_holes(bg) & bg  # no-op guard, keeps bg as connected set

alpha = (~bg).astype(np.uint8) * 255
alpha[:3, :] = alpha[:, :3] = alpha[:, -3:] = 0  # image borders are always background (bottom stays: subject is cropped there)
alpha_img = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))

# reduce grey fringe on semi-transparent edge pixels (pull them towards the darker subject colour)
al = np.asarray(alpha_img).astype(np.float32) / 255.0
edge = (al > 0.02) & (al < 0.98)
bg_col = np.array([np.median(r[bg]), np.median(g[bg]), np.median(b[bg])])
out = a.copy()
k = al[edge][:, None]
out[edge] = np.clip((a[edge] - (1 - k) * bg_col) / np.maximum(k, 0.15), 0, 255)

rgba = np.dstack([out.astype(np.uint8), (al * 255).astype(np.uint8)])
Image.fromarray(rgba).save(dst)
print("saved", dst, "transparent px:", int((al < 0.5).sum()), "of", al.size)
