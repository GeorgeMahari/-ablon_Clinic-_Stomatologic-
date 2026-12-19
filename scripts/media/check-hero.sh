#!/usr/bin/env bash
# Checks the processed hero loop: seamless wrap, no audio, sizes, poster present.
set -uo pipefail
cd "$(dirname "$0")/../.."
OUT=public/media/hero
fail=0
check() { if eval "$2"; then echo "PASS $1"; else echo "FAIL $1"; fail=1; fi; }

for f in scene.mp4 scene.webm scene-720.mp4 scene-720.webm poster.webp poster.jpg; do
  check "exists $f" "[ -s $OUT/$f ]"
done
[ -s $OUT/scene.mp4 ] || { echo "nothing to check"; exit 1; }

N=$(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $OUT/scene.mp4)
# wrap seam: last frame vs first frame should be about as close as two neighbouring frames
SEAM=$(ffmpeg -i $OUT/scene.mp4 -i $OUT/scene.mp4 -filter_complex "[0:v]trim=start_frame=$((N-1)):end_frame=$N,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=0:end_frame=1,setpts=PTS-STARTPTS[b];[a][b]psnr" -f null - 2>&1 | grep -o 'average:[0-9.]*' | cut -d: -f2)
NEIGH=$(ffmpeg -i $OUT/scene.mp4 -i $OUT/scene.mp4 -filter_complex "[0:v]trim=start_frame=10:end_frame=11,setpts=PTS-STARTPTS[a];[1:v]trim=start_frame=11:end_frame=12,setpts=PTS-STARTPTS[b];[a][b]psnr" -f null - 2>&1 | grep -o 'average:[0-9.]*' | cut -d: -f2)
echo "     seam PSNR=$SEAM dB, neighbouring frames PSNR=$NEIGH dB"
check "seamless wrap (seam >= neighbours - 3 dB)" "python -c \"import sys; sys.exit(0 if $SEAM >= $NEIGH - 3 else 1)\""
check "no audio" "[ -z \"\$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 $OUT/scene.mp4)\" ]"
check "scene.webm <= 3 MB" "[ \$(stat -c %s $OUT/scene.webm) -le 3145728 ]"
check "scene-720.webm <= 1.5 MB" "[ \$(stat -c %s $OUT/scene-720.webm) -le 1572864 ]"
check "scene width >= 1400" "[ \$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 $OUT/scene.mp4) -ge 1400 ]"
exit $fail
