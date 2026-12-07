#!/usr/bin/env python3
"""Persistent-ish one-shot MCP client for the live Lens Studio MCP server.
Re-initializes per call (cheap). Usage:
  python3 mcall.py <tool> '<jsonArgs>'
Output: the inner text content, pretty-printed if it's JSON.
"""
import json, subprocess, sys

TOKEN = "at_CKRm6C2Lvn-6RxLo7yHYQ4KfHD84to171AHXonVDSh1N03xaGjMAcUMNJth5X"
URL = "http://127.0.0.1:50050/mcp"
BASE = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream",
        "Authorization": "Bearer " + TOKEN}


def _curl(args_list):
    p = subprocess.run(args_list, capture_output=True, text=True)
    return p.stdout


def parse_sse(raw):
    if raw.startswith("event:") or raw.startswith("data:") or "\nevent:" in raw[:400]:
        datas = [l[5:].strip() for l in raw.splitlines() if l.startswith("data:")]
        if datas:
            return datas[-1]
    return raw


def call(tool, args, timeout="90"):
    # init
    init = {"jsonrpc": "2.0", "id": 1, "method": "initialize",
            "params": {"protocolVersion": "2025-11-25", "capabilities": {},
                       "clientInfo": {"name": "forge-artex", "version": "1.0.0"}}}
    hdrs = []
    for k, v in BASE.items():
        hdrs += ["-H", "%s: %s" % (k, v)]
    out = _curl(["curl", "-s", "-D", "-", "--max-time", "30", "-X", "POST", URL] + hdrs +
                ["-d", json.dumps(init)])
    sid = None
    for line in out.splitlines():
        ls = line.lower()
        if ls.startswith("mcp-session-id:"):
            sid = line.split(":", 1)[1].strip()
    sess = dict(BASE)
    if sid:
        sess["Mcp-Session-Id"] = sid
    shdrs = []
    for k, v in sess.items():
        shdrs += ["-H", "%s: %s" % (k, v)]
    _curl(["curl", "-s", "--max-time", "10", "-X", "POST", URL] + shdrs +
          ["-d", json.dumps({"jsonrpc": "2.0", "method": "notifications/initialized"})])
    raw = _curl(["curl", "-s", "--max-time", timeout, "-X", "POST", URL] + shdrs +
                ["-d", json.dumps({"jsonrpc": "2.0", "id": 3, "method": "tools/call",
                                   "params": {"name": tool, "arguments": args}})])
    raw = parse_sse(raw)
    try:
        d = json.loads(raw)
    except Exception:
        return {"_raw": raw}
    result = d.get("result", {})
    out = []
    if "content" in result:
        for c in result["content"]:
            if c.get("type") == "text":
                t = c.get("text", "")
                try:
                    out.append(json.loads(t))
                except Exception:
                    out.append(t)
    if "error" in d:
        out.append({"_rpc_error": d["error"]})
    return out[0] if len(out) == 1 else {"_content": out}


def main():
    tool = sys.argv[1]
    args = json.loads(sys.argv[2]) if len(sys.argv) > 2 else {}
    res = call(tool, args)
    print(json.dumps(res, indent=2))


if __name__ == "__main__":
    main()