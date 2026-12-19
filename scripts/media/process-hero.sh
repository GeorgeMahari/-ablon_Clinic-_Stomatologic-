#!/usr/bin/env bash
# Turns the raw hero clip into a seamless, silent web loop + poster.
# Input : media-src/incoming/hero-video.mp4 (or the upscaled clip media-src/work/hero-up.mp4 if it exists)
# Output: public/media/hero/scene.{webm,mp4}, scene-720.{webm,mp4}, poster.{webp,jpg}
set -euo pipefail
cd "$(dirname "$0")/../.."

SRC=media-src/incoming/hero-video.mp4
[ -f media-src/work/hero-up.mp4 ] && SRC=media-src/work/hero-up.mp4
OUT=public/media/hero
WORK=media-src/work
mkdir -p "$OUT" "$WORK"

XF=1.0   # crossfade length (s): the clip's tail dissolves into its head, so the loop has no visible jump
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$SRC")
LOOP=$(python -c "print(round($DUR - $XF, 3))")

# 1. seamless loop: A = [XF, end], B = [0, XF]; A's last XF seconds crossfade into B.
#    Output starts at frame XF and ends on B's last frame (= frame XF), so it wraps cleanly.
#    Upscale to 1472 px wide with lanczos + light sharpening when the source is small.
W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$SRC")
SCALE="null"
[ "$W" -lt 1400 ] && SCALE="scale=1472:-2:flags=lanczos,unsharp=5:5:0.6:5:5:0.0"
ffmpeg -v error -y -i "$SRC" -filter_complex "
  [0:v]fps=24,format=yuv420p,split[a][b];
  [a]trim=start=$XF,setpts=PTS-STARTPTS[A];
  [b]trim=end=$XF,setpts=PTS-STARTPTS[B];
  [A][B]xfade=transition=fade:duration=$XF:offset=$(python -c "print(round($LOOP - $XF, 3))"),$SCALE[v]" \
  -map "[v]" -an -c:v libx264 -crf 14 -preset slow "$WORK/hero-loop.mp4"

# 2. web encodes (no audio)
ffmpeg -v error -y -i "$WORK/hero-loop.mp4" -an -c:v libx264 -crf 21 -preset slow -pix_fmt yuv420p -movflags +faststart "$OUT/scene.mp4"
ffmpeg -v error -y -i "$WORK/hero-loop.mp4" -an -c:v libvpx-vp9 -crf 33 -b:v 0 -row-mt 1 -deadline good "$OUT/scene.webm"
ffmpeg -v error -y -i "$WORK/hero-loop.mp4" -an -vf scale=960:-2:flags=lanczos -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -movflags +faststart "$OUT/scene-720.mp4"
ffmpeg -v error -y -i "$WORK/hero-loop.mp4" -an -vf scale=960:-2:flags=lanczos -c:v libvpx-vp9 -crf 35 -b:v 0 -row-mt 1 -deadline good "$OUT/scene-720.webm"

# 3. poster = first frame of the loop (identical to what the video shows when it starts)
ffmpeg -v error -y -i "$WORK/hero-loop.mp4" -frames:v 1 -c:v libwebp -quality 82 "$OUT/poster.webp"
ffmpeg -v error -y -i "$WORK/hero-loop.mp4" -frames:v 1 -q:v 3 "$OUT/poster.jpg"

ls -la "$OUT"
