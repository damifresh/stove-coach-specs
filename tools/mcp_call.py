#!/usr/bin/env python3
"""MCP client for the live Lens Studio MCP server. Initialized once per process.
Usage: python3 mcp_call.py <tool_name> <json_args_file-or-'{}'> [timeout]
Stateless-ish helper: opens a fresh session per call (cheap, no session reuse needed).
"""
import json, subprocess, sys

TOKEN = "at_CKRm6C2Lvn-6RxLo7yHYQ4KfHD84to171AHXonVDSh1N03xaGjMAcUMNJth5X"
URL = "http://127.0.0.1:50050/mcp"


def curl_post(payload, headers):
    args = ["curl", "-s", "--max-time", "90", "-X", "POST", URL]
    for k, v in headers.items():
        args += ["-H", "%s: %s" % (k, v)]
    args += ["-d", json.dumps(payload)]
    p = subprocess.run(args, capture_output=True, text=True)
    return p.stdout


def curl_post_with_headers(payload, headers):
    args = ["curl", "-s", "-D", "-", "--max-time", "90", "-X", "POST", URL]
    for k, v in headers.items():
        args += ["-H", "%s: %s" % (k, v)]
    args += ["-d", json.dumps(payload)]
    p = subprocess.run(args, capture_output=True, text=True)
    return p.stdout


def parse_sse(raw):
    # Response may be SSE: lines "event: ..." and "data: {...}". Return the JSON payload.
    if raw.startswith("event:") or raw.startswith("data:") or "\nevent:" in raw[:400]:
        datas = [l[5:].strip() for l in raw.splitlines() if l.startswith("data:")]
        if datas:
            return datas[-1]
    return raw


def main():
    tool = sys.argv[1]
    args_json = sys.argv[2] if len(sys.argv) > 2 else "{}"
    tool_args = json.loads(args_json)

    base = {
        "Content-Type": "application/json",
        "Accept": "application/json, text/event-stream",
        "Authorization": "Bearer " + TOKEN,
    }

    # initialize (also captures the session id from response headers)
    init = {"jsonrpc": "2.0", "id": 1, "method": "initialize",
            "params": {"protocolVersion": "2025-11-25", "capabilities": {},
                       "clientInfo": {"name": "forge-artex", "version": "1.0.0"}}}
    out = curl_post_with_headers(init, base)
    sid = None
    for line in out.splitlines():
        if line.lower().startswith("mcp-session-id:"):
            sid = line.split(":", 1)[1].strip()
    sess = dict(base)
    if sid:
        sess["Mcp-Session-Id"] = sid
    # initialized notification
    curl_post({"jsonrpc": "2.0", "method": "notifications/initialized"}, sess)
    # the actual call
    raw = curl_post({"jsonrpc": "2.0", "id": 3, "method": "tools/call",
                     "params": {"name": tool, "arguments": tool_args}}, sess)
    raw = parse_sse(raw)
    try:
        d = json.loads(raw)
    except Exception:
        print("RAW:", raw)
        sys.exit(1)
    # print the inner text content
    result = d.get("result", {})
    if "content" in result:
        for c in result["content"]:
            if c.get("type") == "text":
                # pretty-print embedded JSON if possible
                t = c.get("text", "")
                try:
                    print(json.dumps(json.loads(t), indent=2))
                except Exception:
                    print(t)
    elif "error" in d:
        print("RPC ERROR:", json.dumps(d["error"], indent=2))
    else:
        print(json.dumps(d, indent=2))


if __name__ == "__main__":
    main()