#!/usr/bin/env node
// clad-mcp.js — thin driver for the Lens Studio MCP server (HTTP).
// Reads .mcp.json from the given project dir, speaks Streamable-HTTP MCP
// (JSON-RPC 2.0), and lists tools / calls tools. All CLAD work in Lens
// Studio goes through this from the terminal.
//
// Usage:
//   node clad-mcp.js list      <projectDir>
//   node clad-mcp.js call      <projectDir> <toolName> <jsonArgs>
//   node clad-mcp.js env       <projectDir>      # print resolved url+token
//
// Out of scope: it does NOT bypass authorization. It just talks to the
// server Lens Studio explicitly exposed in the project folder.
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function die(msg) { console.error('ERR:', msg); process.exit(1); }
function readMcp(projectDir) {
  const p = path.join(projectDir, '.mcp.json');
  if (!fs.existsSync(p)) die('no .mcp.json at ' + p + ' — is the MCP server running in Lens Studio with the project open? (AI Assistant > MCP > Start Server)');
  const j = JSON.parse(fs.readFileSync(p, 'utf8'));
  const srv = (j.mcpServers && (j.mcpServers['lens-studio'] || Object.values(j.mcpServers)[0])) || null;
  if (!srv) die('no lens-studio entry in .mcp.json');
  let url = srv.url;
  let auth = (srv.headers && srv.headers.Authorization) || '';
  if (!url) {
    // stdio config: the URL/token may live in args in --url form or env
    const cand = JSON.stringify(srv).match(/http:\/\/[0-9a-z.:\/-]+/i);
    if (cand) url = cand[0];
    const tok = JSON.stringify(srv).match(/Bearer\s+([0-9a-z_-]+)/i);
    if (tok) auth = 'Bearer ' + tok[1];
  }
  return { url, auth, raw: srv };
}

async function mcp(url, auth, method, params, id) {
  const body = { jsonrpc: '2.0', id, method, params };
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json, text/event-stream',
      ...(auth ? { Authorization: auth } : {}),
    },
    body: JSON.stringify(body),
  });
  const ct = res.headers.get('content-type') || '';
  let text = await res.text();
  if (!res.ok) {
    // MCP init may be needed; surface status for diagnostics
    const err = { kind: 'http_error', status: res.status, body: text.slice(0, 400) };
    // try SSE parse
    if (text.startsWith('event:') || text.startsWith('data:')) {
      for (const line of text.split('\n')) {
        if (line.startsWith('data:')) {
          try { return JSON.parse(line.slice(5).trim()).result !== undefined ? JSON.parse(line.slice(5).trim()) : JSON.parse(line.slice(5).trim()); } catch (e) {}
        }
      }
    }
    console.error('HTTP ' + res.status + ': ' + text.slice(0, 500));
    process.exit(2);
  }
  // SSE stream?
  if (ct.includes('event-stream')) {
    for (const line of text.split('\n')) {
      if (line.startsWith('data:')) {
        const d = line.slice(5).trim();
        try { return JSON.parse(d); } catch (e) {}
      }
    }
    die('no JSON in SSE stream');
  }
  try { return JSON.parse(text); } catch (e) { die('bad JSON: ' + text.slice(0, 300)); }
}

(async () => {
  const [, , cmd, ...rest] = process.argv;
  const projectDir = rest[0] || process.env.PROJECT_DIR || '.';
  const { url, auth, raw } = readMcp(projectDir);

  if (cmd === 'env') {
    console.log(JSON.stringify({ url, hasToken: /Bearer/.test(auth) }, null, 2));
    return;
  }

  // Init handshake
  let session = crypto.randomUUID();
  let init = await mcp(url, auth, 'initialize', {
    protocolVersion: '2025-03-26',
    capabilities: {},
    clientInfo: { name: 'forge-artex-clad', version: '1.0.0' },
  }, 1);
  const sseUrl = url;
  const sid = init.result && init.result.sessionId;
  // notifications/initialized
  try {
    await fetch(sseUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream', ...(auth ? { Authorization: auth } : {}), ...(sid ? { 'Mcp-Session-Id': sid } : {}) },
      body: JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }),
    });
  } catch (e) {}

  if (cmd === 'list') {
    const r = await mcp(url, auth, 'tools/list', {}, 2);
    const tools = (r.result && r.result.tools) || [];
    for (const t of tools) {
      console.log('=== ' + t.name);
      console.log('  ' + (t.description || '').split('\n').slice(0, 3).join(' '));
      const p = t.inputSchema && t.inputSchema.properties;
      if (p) console.log('  args: ' + Object.keys(p).join(', '));
      if (t.inputSchema && t.inputSchema.required) console.log('  required: ' + t.inputSchema.required.join(', '));
    }
    console.log('\n(' + tools.length + ' tools)');
    return;
  }

  if (cmd === 'call') {
    const tool = rest[1];
    const args = rest[2] ? JSON.parse(rest[2]) : {};
    const r = await mcp(url, auth, 'tools/call', { name: tool, arguments: args }, 3);
    console.log(JSON.stringify(r, null, 2));
    return;
  }

  die('unknown cmd: ' + cmd + ' (use list | call | env)');
})().catch((e) => { console.error('FATAL', e.message); process.exit(1); });