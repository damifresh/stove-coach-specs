#!/bin/zsh
# One-shot: "I'm ready" handler. Installs + opens Lens Studio so you can
# create the SPECS Base Template project (GUI, ~2 min), then hands off to CLAD.
set -u
TOOLS="/Users/apple/Desktop/forge 4/workspace/specs-project/tools"

# 1. Verify DMG is complete
size=$(stat -f%z /tmp/Lens_Studio_5.25.1_mac_arm64.dmg 2>/dev/null || echo 0)
echo "[ready] DMG size: $size / ~1.09e9"
if [ "$size" -lt 1046000000 ]; then
  echo "[ready] DMG not complete yet — it's still downloading. Check /tmp/dl-lens.log"
  exit 1
fi

# 2. Install (idempotent)
chmod +x "$TOOLS/install-lens.sh"
zsh "$TOOLS/install-lens.sh" || { echo "[ready] install failed — see /tmp/install-lens.log"; exit 1; }

# 3. Look for a CLAD / ls-extensions config the project may already ship
echo "[ready] scanning for an existing .mcp.json / CLAD config..."
find "/Users/apple/Desktop/forge 4/workspace/specs-project" -name ".mcp.json" -o -name "mcp.json" 2>/dev/null | head
ls -la "/Applications/Lens Studio.app/Contents/Resources/" 2>/dev/null | grep -i "clad\|mcp\|extension" | head

# 4. Launch Lens Studio (you do the New SPECS Base Template + Save As)
echo "[ready] launching Lens Studio..."
open -a "Lens Studio"
sleep 2
echo "[ready] DONE. In the Lens Studio window:"
echo "  1. File > New > SPECS > Base Template"
echo "  2. File > Save As > /Users/apple/Desktop/forge 4/workspace/specs-project/  (name it 'Stove Coach')"
echo "  3. Save -> tell me 'project saved' -> I take over the CLAD build + tests via MCP."