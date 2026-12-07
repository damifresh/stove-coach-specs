#!/usr/bin/env bash
set -e
WS="/Users/apple/Desktop/forge 4/workspace/specs-project/Assets/Scripts/StoveCoach.ts"
LIVE="/private/var/folders/13/hptm7dt95psgf3y_8ktd8d980000gn/T/LensStudio_WZvAwl/Default/Assets/Scripts/StoveCoach.ts"
cp "$WS" "$LIVE"
echo "copied -> $LIVE ($(wc -l < "$LIVE") lines)"

cd "/Users/apple/Desktop/forge 4/workspace/specs-project/tools"
# Attach the ScriptComponent to the hub so the scene runs it.
./mcpcall.sh VirtualScene "{\"command\":\"apply\",\"instructions\":{\"modify\":{\"@sceneObject:StoveCoachHub\":{\"_addComponents\":[{\"type\":\"ScriptComponent\",\"properties\":{\"scriptAsset\":\"@asset:Scripts/StoveCoach.ts\"}}]}}}}" 120 2>&1 | tail -c 700
echo ""
echo "=== recompile ==="
./mcpcall.sh RecompileTypeScriptTool '{}' 120 2>&1 | tail -c 2000