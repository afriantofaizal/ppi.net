#!/bin/zsh
# kemas.sh [nama ...] : mengubah hasil render menjadi berkas situs di public/media (gambar diam, AV1, H.264).
cd $(dirname $0)/hasil; M=../../../../public/media; V="scale=out_color_matrix=bt709:out_range=tv:flags=lanczos"; C=(-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -an -movflags +faststart)
if [[ $1 == --satu ]]; then
  n=$2; ffmpeg -y -loglevel error -i $n.mp4 -frames:v 1 $n.png && node ../poster.mjs $n
  ffmpeg -y -loglevel error -i $n.mp4 -vf "$V,format=yuv420p10le" -c:v libsvtav1 -preset 5 -crf 31 -g 180 -svtav1-params tune=0 $C $M/$n.av1.mp4
  ffmpeg -y -loglevel error -i $n.mp4 -vf "$V,format=yuv420p" -c:v libx264 -preset slower -crf 23 -profile:v high $C $M/$n.mp4
  echo "$n $(du -k $M/$n.webp $M/$n.av1.mp4 $M/$n.mp4 | awk '{printf "%s KB  ",$1}')"; exit
fi
[[ $# == 0 ]] && set -- *.mp4(:r)
printf -- '--satu %s\n' $@ | xargs -P 3 -L 1 ../kemas.sh
