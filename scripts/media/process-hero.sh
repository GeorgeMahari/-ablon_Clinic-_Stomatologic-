#!/usr/bin/env bash
# Turns the raw hero clip into an endless, silent web loop + poster.
# Input : media-src/incoming/hero-video.mp4 + hero-scene.jpg (the still the clip was animated from)
# Output: public/media/hero/scene.{webm,mp4}, scene-720.{webm,mp4}, poster.{webp,jpg}
# hero_sharpen.py and hero_loop.py hold the per-scene settings (rest frames, worker areas).
set -euo pipefail
cd "$(dirname "$0")/../.."

OUT=public/media/hero
LOOP=media-src/work/hero-loop.mp4
mkdir -p "$OUT" media-src/work

# 1. sharpen once (about 10 minutes; delete media-src/work/hero to redo), then build the loop
[ -f media-src/work/hero/up/000.png ] || python scripts/media/hero_sharpen.py
python scripts/media/hero_loop.py

# 2. web encodes (no audio). Closed GOP start + constant quality: the wrap looks like any other frame.
TAGS="-pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709"
enc() { # scale mp4crf webmcrf name
  ffmpeg -v error -y -i "$LOOP" -an -vf "scale=$1:-2:flags=lanczos" -c:v libx264 -crf "$2" -preset slow $TAGS -movflags +faststart "$OUT/$4.mp4"
  ffmpeg -v error -y -i "$LOOP" -an -vf "scale=$1:-2:flags=lanczos" -c:v libvpx-vp9 -crf "$3" -b:v 0 -row-mt 1 -deadline good -cpu-used 2 $TAGS "$OUT/$4.webm"
}
enc 1472 18 24 scene
enc 960 20 28 scene-720

# 3. poster = first frame of the loop (identical to what the video shows when it starts)
ffmpeg -v error -y -i "$LOOP" -frames:v 1 -c:v libwebp -quality 90 "$OUT/poster.webp"
ffmpeg -v error -y -i "$LOOP" -frames:v 1 -q:v 2 "$OUT/poster.jpg"

ls -la "$OUT"
