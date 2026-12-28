#!/bin/zsh
# cahaya.sh [motif ...] : render gambar cahaya layanan, dua bingkai per motif, dua sekaligus.
cd $(dirname $0); mkdir -p hasil
satu() { local b=$1 m=$2; if ./hf.sh $b render --variables "{\"motif\":\"$m\"}" --crf 6 --workers 2 -o $PWD/hasil/$m-$b.mp4 > hasil/$m-$b.log 2>&1; then echo "jadi $m-$b"; else echo "GAGAL $m-$b"; tail -5 hasil/$m-$b.log; fi }
if [[ $1 == --satu ]]; then satu $2 $3; exit; fi
[[ $# == 0 ]] && set -- arus fiber-optic wireless v-sat smartconnect securenet
for m in $@; do for b in lebar kotak; do echo --satu $b $m; done; done | xargs -P 2 -L 1 ./cahaya.sh
