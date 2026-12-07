#!/bin/zsh
# Resilient Lens Studio DMG downloader.
# Pulls a fresh signed URL every minute, then downloads (resuming) until complete.
# The signed URL is valid ~600s; we re-fetch a fresh one each time the download
# stalls or the URL expires.
set -u
OUT="/tmp/Lens_Studio_5.25.1_mac_arm64.dmg"
LOG="/tmp/dl-lens.log"
API="https://lensstudio.com/_api/ls-download"

log() { echo "[$(date +%H:%M:%S)] $*" >> "$LOG"; }

log "starting downloader"

while true; do
  size=$(stat -f%z "$OUT" 2>/dev/null || echo 0)
  log "current size: $size"

  # Get a fresh signed URL (needs an Origin header; emulate the page)
  url=$(curl -s -X POST "$API" \
    -H "Content-Type: application/json" \
    -H "Origin: https://lensstudio.com" \
    -H "Referer: https://lensstudio.com/download" \
    -d '{"eula":true,"platform":"MAC_OS_ARM","version":"5.25.1","locale":"en-US","country":"US"}' \
    | python3 -c "import sys,json; print(json.load(sys.stdin).get('url',''))" 2>/dev/null)

  if [ -z "$url" ]; then
    log "no URL from API, retrying in 30s"
    sleep 30
    continue
  fi

  log "fetching with fresh url (size so far: $size)"

  # Download with resume, capping this attempt at 120s; loop to pick up a fresh URL
  curl -sS -L -C - "$url" -o "$OUT" --max-time 120 >> "$LOG" 2>&1
  code=$?

  size=$(stat -f%z "$OUT" 2>/dev/null || echo 0)
  log "after attempt (curl exit $code): size $size"

  # 1GB is ~1047527936 bytes. Stop when we reach the full size.
  if [ "$size" -ge 1046000000 ]; then
    log "complete: $size"
    break
  fi

  # If we made zero progress this whole loop, sleep then continue.
  sleep 2
done

log "done"