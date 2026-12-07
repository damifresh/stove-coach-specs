#!/usr/bin/env bash
# mcpcall.sh <ToolName> '<json-args>' [timeoutMs]
# Reliable MCP client for the LIVE Lens Studio MCP on port 50050 (token-only auth, no session needed).
TOKEN="at_CKRm6C2Lvn-6RxLo7yHYQ4KfHD84to171AHXonVDSh1N03xaGjMAcUMNJth5X"
URL="http://127.0.0.1:50050/mcp"
TOOL="$1"; ARGS="${2:-{\}}"; TMO="${3:-120}"
H=(-H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" -H "Authorization: Bearer $TOKEN")
init_req='{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"forge","version":"1.0.0"}}}'
init_resp=$(curl -s --max-time 20 -X POST "$URL" "${H[@]}" -d "$init_req")
init_resp=$(echo "$init_resp" | head -c 4000)
echo "$init_resp" | head -c 2000
if echo "$init_resp" | grep -qE '"error"|error[^:]*:.*"message"'; then
  exit 1
fi
curl -s --max-time "$TMO" -X POST "$URL" "${H[@]}" \
  -d "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"$TOOL\",\"arguments\":$ARGS}}"