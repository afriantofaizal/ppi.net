#!/bin/zsh
# hf.sh <bingkai> <perintah hyperframes ...>. Telemetri dimatikan, dan Chrome yang sudah terpasang dipakai.
A=$(cd $(dirname $0) && pwd); export HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HYPERFRAMES_SKIP_SKILLS=1
export HYPERFRAMES_BROWSER_PATH="${HYPERFRAMES_BROWSER_PATH:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
cp $A/{cahaya,adegan,pita}.js $A/$1/; cd $A/$1; shift; exec node $A/../../../.claude/skills/hyperframes/scripts/plugin-cli.mjs --cli-version 0.10.68 "$@"
