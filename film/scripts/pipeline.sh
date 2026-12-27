#!/usr/bin/env bash
set -u
ROOT="/c/Users/Praman Bhogal/CODE/Personal/MilitaryCarService"
BL="/c/Program Files/Blender Foundation/Blender 5.3/blender.exe"
FF="/c/Users/Praman Bhogal/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe"
V="$ROOT/film/out/video"
cd "$ROOT"
log(){ echo "[pipe $(date +%H:%M:%S)] $*"; }

log "waiting for scene A to finish (frame 120)..."
for i in $(seq 1 400); do
  [ -f "$V/A_LIQUID_0120.png" ] && break
  sleep 10
done
sleep 8
log "A done: $(ls "$V" | grep -c '^A_LIQUID') frames"

log "rendering scene B (180 frames)..."
"$BL" -b -noaudio -P film/scripts/lumen.py -- \
    out="$V" samples=64 resx=1920 resy=1080 anim=B > film/out/renderB.log 2>&1
log "B done: $(ls "$V" | grep -c '^B_FIELD') frames"

GRADE="eq=saturation=1.06:contrast=1.04:gamma=0.99,unsharp=5:5:0.35:5:5:0.0"

log "encoding acts..."
"$FF" -y -loglevel error -framerate 24 -i "$V/A_LIQUID_%04d.png" \
  -vf "$GRADE" -c:v libx264 -crf 15 -preset slow -pix_fmt yuv420p "$ROOT/film/out/ACT_A.mp4"
"$FF" -y -loglevel error -framerate 24 -i "$V/B_FIELD_%04d.png" \
  -vf "$GRADE" -c:v libx264 -crf 15 -preset slow -pix_fmt yuv420p "$ROOT/film/out/ACT_B.mp4"

log "cutting the film (xfade at 4.25s)..."
"$FF" -y -loglevel error -framerate 24 -i "$V/A_LIQUID_%04d.png" \
      -framerate 24 -i "$V/B_FIELD_%04d.png" \
  -filter_complex "[0:v]$GRADE[a];[1:v]$GRADE[b];[a][b]xfade=transition=fade:duration=0.8:offset=4.2,format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -crf 15 -preset slow -r 24 "$ROOT/film/out/LUMEN.mp4"

log "FINISHED"
ls -la "$ROOT/film/out"/*.mp4
