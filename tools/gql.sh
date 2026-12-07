#!/usr/bin/env bash
# gql.sh  <tool:scene-graphql|asset-graphql>  <query-file>
cd "$(dirname "$0")"
TOOL="$1"; QF="$2"
Q="$(cat "$QF")"
./mcp.sh "$TOOL" "{\"query\":$(python3 -c "import json,sys;print(json.dumps(sys.stdin.read()))" <<<"$Q")}" 90