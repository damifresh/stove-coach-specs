#!/usr/bin/env bash
# mcp.sh  <ToolName>  '<json-args>'  [timeoutMs]
# Diagnostic/MCP-native helper. Talks to the local Lens Studio MCP (port 50040)
# which IS the same service the app's AssistantAI plugin exposes. We reuse it to
# call tools by bare name so the scene build doesn't rely on subagent indirection.
TOKEN="at_CKRm6C2Lvn-6RxLo7yHYQ4KfHD84to171AHXonVDSh1N03xaGjMAcUMNJth5X"
URL="http://localhost:50040/mcp"
TOOL="$1"; ARGS="${2:-{\}}"; TMO="${3:-120}"
# initialize
curl -s -D /tmp/mh.txt --max-time 8 -X POST "$URL" -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" -H "Authorization: Bearer $TOKEN" \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"forge","version":"1.0.0"}}}' -o /dev/null 2>/dev/null
SID=$(grep -i "mcp-session-id" /tmp/mh.txt 2>/dev/null | awk '{print $2}' | tr -d '\r')
# tools/call
curl -s --max-time "$TMO" -X POST "$URL" -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" -H "Authorization: Bearer $TOKEN" \
  ${SID:+-H "mcp-session-id: $SID"} \
  -d "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/call\",\"params\":{\"name\":\"$TOOL\",\"arguments\":$ARGS}}"