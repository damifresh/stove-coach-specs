#!/bin/zsh
# Idempotent: verify DMG is complete + valid, mount, copy to /Applications,
# de-quarantine, verify the app exists. Safe to re-run.
set -u
DMG="/tmp/Lens_Studio_5.25.1_mac_arm64.dmg"
LOG="/tmp/install-lens.log"

log() { echo "[$(date +%H:%M:%S)] $*" | tee -a "$LOG"; }

size=$(stat -f%z "$DMG" 2>/dev/null || echo 0)
log "DMG size: $size"

# Must be a valid DMG / at least the expected size
if [ "$size" -lt 1046000000 ]; then
  log "ERROR: DMG not complete ($size bytes). Re-run after the downloader finishes."
  exit 1
fi

# Validate the disk image
log "verifying disk image"
hdiutil verify "$DMG" >>"$LOG" 2>&1
if [ $? -ne 0 ]; then
  log "ERROR: hdiutil verify failed. The DMG may be corrupt — re-download."
  exit 1
fi

# Kill stale mounts that point nowhere (ignore errors)
hdiutil detach "/Volumes/Lens Studio" 2>/dev/null
hdiutil detach "/Volumes/LensStudio" 2>/dev/null

# Mount read-only
log "mounting"
mountpoint=$(hdiutil attach "$DMG" -nobrowse -readonly -noverify -noautoopen 2>&1 | awk '{print $NF}')
if [ -z "$mountpoint" ] || [[ "$mountpoint" != /Volumes/* ]]; then
  log "ERROR: mount failed: $mountpoint"
  exit 1
fi
log "mounted at: $mountpoint"

# Find the .app inside (may be nested in a folder or next to an alias)
app=$(find "$mountpoint" -maxdepth 2 -name "*.app" -maxdepth 2 | head -1)
if [ -z "$app" ]; then
  log "ERROR: no .app found in $mountpoint"
  find "$mountpoint" -maxdepth 3 | tee -a "$LOG"
  exit 1
fi
log "found app: $app"

# Remove any existing install
rm -rf "/Applications/Lens Studio.app" 2>/dev/null

# Copy into /Applications
log "copying to /Applications (this can take a minute for ~1GB)"
if cp -R "$app" "/Applications/"; then
  log "copied"
else
  log "ERROR: cp failed"
  hdiutil detach "$mountpoint" 2>/dev/null
  exit 1
fi

# Detach BEFORE de-quarantine (so the copy, not the image, is targeted)
hdiutil detach "$mountpoint" 2>/dev/null

# De-quarantine so first launch isn't blocked
log "de-quarantining"
xattr -dr com.apple.quarantine "/Applications/Lens Studio.app" 2>/dev/null
xattr -l "/Applications/Lens Studio.app" 2>>&1

log "verifying final app"
ls -ld "/Applications/Lens Studio.app" >>"$LOG" 2>&1
# Smoke test: confirm the bundle's Info.plist exists
plutil -p "/Applications/Lens Studio.app/Contents/Info.plist" 2>/dev/null | grep -E "CFBundleName|CFBundleShortVersionString" | tee -a "$LOG"

log "DONE: /Applications/Lens Studio.app ready. Launch with: open -a 'Lens Studio'"