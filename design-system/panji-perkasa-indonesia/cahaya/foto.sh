#!/bin/zsh
# foto.sh [adegan ...] : render foto dengan pita neon. Satu bingkai saja: ./foto.sh securenet:penuh. Jalankan olah-foto.mjs lebih dulu.
cd $(dirname $0); mkdir -p hasil
satu() { local b=$1 m=$2 f=foto-$1; if ./hf.sh $f render --variables "{\"adegan\":\"$m\"}" --crf 6 --workers 2 -o $PWD/hasil/foto-$m-$b.mp4 > hasil/foto-$m-$b.log 2>&1; then echo "jadi $m-$b"; else echo "GAGAL $m-$b"; tail -5 hasil/foto-$m-$b.log; fi }
if [[ $1 == --satu ]]; then satu $2 $3; exit; fi
[[ $# == 0 ]] && set -- beranda smartconnect securenet cakupan tentang
for m in $@; do case $m in *:*) echo --satu ${m#*:} ${m%:*};; beranda|tentang) echo --satu penuh $m;; cakupan) echo --satu kotak $m;; *) for b in lebar kotak penuh; do echo --satu $b $m; done;; esac; done | xargs -P 2 -L 1 ./foto.sh
