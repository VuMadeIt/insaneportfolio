#!/usr/bin/env bash
# Build the project media used by the site from sources kept outside this project.
# Usage: bash scripts/media.sh <cloned VuMadeIt/updated-portfolioi> <devpost media dir>
# The devpost dir holds the Devpost gallery originals and demo videos (see `devpost` below for the
# file names; Reboot's video is from the old Framer site; the YouTube demos are fetched with yt-dlp, the SolarScore assets from its GitHub repo).
# Videos: H.264 High, up to 1920 px wide, CRF 20 (visually clean), no audio, faststart, plus a
# WebP poster. Images are copied as is; next/image serves AVIF/WebP at request time.
set -euo pipefail
SRC="$1/public"
DP="$2"
OUT="public/media"
mkdir -p "$OUT"/{shufflr,ripple,maple-leaf,warframe,work,about}

enc() { # input output [extra input args...]
  local in="$1" out="$2"
  shift 2
  ffmpeg -v error -y "$@" -i "$in" -an -vf "scale='min(1920,iw)':-2:flags=lanczos,fps=30" -c:v libx264 \
    -preset slow -crf 20 -profile:v high -pix_fmt yuv420p -movflags +faststart "$out"
}
poster() { # video [time]
  ffmpeg -v error -y -ss "${2:-0}" -i "$1" -frames:v 1 -c:v libwebp -quality 88 "${1%.mp4}.webp"
}
video() { # src dest [poster time]
  enc "$SRC/$1" "$OUT/$2.mp4"
  poster "$OUT/$2.mp4" "${3:-0}"
}
clip() { # src dest start duration
  enc "$1" "$OUT/$2.mp4" -ss "$3" -t "$4"
  poster "$OUT/$2.mp4" 0.5
}

video videos/shufflr.mp4 shufflr/hero
video videos/shufflr/shuffle.mp4 shufflr/shuffle
video videos/shufflr/community.mp4 shufflr/community
video videos/ripple.mp4 ripple/hero
video videos/ripple/home.mp4 ripple/home
video videos/ripple/answer.mp4 ripple/answer
video videos/maple-leaf.mp4 maple-leaf/hero 2
video videos/parrot.mp4 work/parrot

cp "$SRC"/images/shufflr/{discover,profile-memories}.png "$OUT/shufflr/"
cp "$SRC"/images/ripple/{ideation,research,comparison,system-diagram,discover,profile-history}.png "$OUT/ripple/"
cp "$SRC"/images/maple-leaf/{service-penalty-app,maple-leaf-market,project-tracking-app}.png "$OUT/maple-leaf/"
cp "$SRC"/images/ripple/{history,answer}.png "$OUT/ripple/"
ffmpeg -v error -y -i "$SRC/images/ripple/hero-still.jpg" -c:v libwebp -quality 88 "$OUT/ripple/hero-still.webp"
# A keyframe every 4 frames, so the scroll can seek it smoothly (case-study prototype block).
ffmpeg -v error -y -i "$SRC/videos/shufflr/shuffle.mp4" -an -vf "fps=30" -c:v libx264 -preset slow -crf 20 -g 4 \
  -pix_fmt yuv420p -movflags +faststart "$OUT/shufflr/shuffle-scrub.mp4"
# Warframe card: the still, and the 6.5 MB glitch GIF as a muted mp4 loop played on hover.
ffmpeg -v error -y -i "$SRC/images/apple-still.jpg" -c:v libwebp -quality 88 "$OUT/warframe/still.webp"
ffmpeg -v error -y -i "$SRC/images/apple-hover.gif" -an -vf "fps=30,format=yuv420p" -c:v libx264 -preset slow -crf 18 \
  -movflags +faststart "$OUT/warframe/glitch.mp4"

# Devpost projects: a short clip of each demo video where one exists.
# japan, asper, solarscore, frictionless, sweaterify, woolworld and maple-leaf in $OUT/work are not made here any
# more: see DECISIONS.md, "Revision 11". Film the product only, never a desktop.
clip "$DP/reboot-home.mp4" work/reboot 0 10.8  # Reboot: the home page, from lucasvu.framer.website/projects/reboot
# Shufflr's export has a dark line in its 4 left columns. The list rows (home, /work) share Ripple's
# 1630x912 frame: Shufflr trimmed at the sides, Reboot padded with its own background (#C2CEF5).
X=(-an -c:v libx264 -preset slow -crf 20 -profile:v high -pix_fmt yuv420p -movflags +faststart)
cp "$OUT/shufflr/hero.mp4" /tmp/shufflr-hero.mp4
ffmpeg -v error -y -i /tmp/shufflr-hero.mp4 -vf "crop=iw-4:ih:4:0" "${X[@]}" "$OUT/shufflr/hero.mp4"
ffmpeg -v error -y -i /tmp/shufflr-hero.mp4 -vf "crop=1870:1046:27:0,scale=1630:912:flags=lanczos" "${X[@]}" "$OUT/work/shufflr.mp4"
ffmpeg -v error -y -i "$OUT/work/reboot.mp4" -vf "format=rgb24,pad=1894:1060:210:0:color=0xC2CEF5,scale=1630:912:flags=lanczos" \
  "${X[@]}" "$OUT/work/reboot-wide.mp4"
for v in shufflr/hero work/shufflr work/reboot-wide; do poster "$OUT/$v.mp4"; done
du -sh "$OUT"/*
