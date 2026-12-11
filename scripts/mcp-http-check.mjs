#!/usr/bin/env node
/**
 * `/api/mcp` golden HTTP transcript: what a client receives over the wire must
 * not change unless somebody meant it to.
 *
 * `check:mcp` proves the tools are correct by calling them directly; it never
 * touches the transport. This one does the opposite. It starts the PRODUCTION
 * server (`next start`, so the build is the one that ships), sends a fixed set
 * of requests and compares status, headers and exact body bytes with the
 * committed transcript in `scripts/golden/mcp-http.json`.
 *
 * WHY IT EXISTS. The route rebuilds an `McpServer` and re-registers every tool
 * on each request (stateless by design), so it is the obvious place to trim
 * CPU — and every such trim is invisible to `check:mcp` while able to change
 * the bytes a client parses: a reordered key, a dropped `_meta`, a mutated
 * cached object leaking into the next response. Optimisations of this route
 * are only allowed to land with this transcript unchanged.
 *
 * WHAT IS CAPTURED, and why each case is there:
 *   - the handshake and the three list calls (the payloads worth caching);
 *   - one `tools/call` per family — validate, format, icons, examples, share
 *     link (fixed origin), notation chooser — because the server wiring, not
 *     the tool, is what an optimisation touches;
 *   - GET and DELETE, which never reach the MCP SDK: GET is answered by
 *     the route (405, no Content-Type, no Allow) and DELETE by Next itself
 *     because the route exports no DELETE. Both are recorded as actually sent;
 *   - the unhappy paths a client can reach: invalid JSON, a non-JSON body, a
 *     bad or missing Accept, an unknown `Mcp-Protocol-Version`, an oversize
 *     source, and a JSON-RPC batch.
 *
 * WHY A REAL SERVER AND NOT AN IN-PROCESS IMPORT of the route module: DELETE
 * is answered by Next's own router, and the headers a client sees are partly
 * Next's. Importing `route.ts` would capture neither. The price is that this
 * check needs a build: `pnpm build` first. It refuses a build older than the
 * source, so it cannot pass against code it did not run.
 *
 * HEADERS DROPPED as volatile: `date` (wall clock), `connection` and
 * `keep-alive` (socket reuse, not the route's doing). Everything else —
 * including `content-length`/`transfer-encoding` — is compared. Requests send
 * `accept-encoding: identity` so the compared bytes are the route's own and
 * not gzip's.
 *
 * `--update` rewrites the golden file. Do that only for a change that is MEANT
 * to alter the wire format, and say so in the commit.
 *
 * Exits non-zero on any difference. Run with: pnpm check:mcp-http
 */

import { spawn } from "node:child_process";
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import http from "node:http";
import net from "node:net";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { MAX_SOURCE_CHARS } from "../src/features/mcp/lib/limits.ts";

const ROOT = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const GOLDEN = path.join(ROOT, "scripts", "golden", "mcp-http.json");
const UPDATE = process.argv.includes("--update");

/** Origin `create_share_link` mints against, so the link bytes are stable. */
const FIXED_ORIGIN = "https://golden.example.test";

const VOLATILE_HEADERS = new Set(["date", "connection", "keep-alive"]);

/** Ceiling for a response that should arrive; a slow server fails the check. */
const RESPONSE_TIMEOUT_MS = 20_000;

/* ----------------------------------------------------------------------- */
/* Fixtures                                                                 */
/* ----------------------------------------------------------------------- */

const VALID_ALAB = `archlab 1.0
title "Coffee Shop"

@context ctx-root "Coffee Shop"
  customer:person "Customer"
  shop:system "Coffee Shop System" >cnt-shop

  customer -> shop : "Places orders with" [HTTPS]

@container cnt-shop owner=shop
  app:container "Ordering App" [Next.js]
  db:database "Order Store" [PostgreSQL]

  app -> db : "Reads and writes" [SQL]
`;

const VALID_SEQUENCE = `archlab 1.0 sequence
title "Checkout"

@sequence
  cust:actor "Customer"
  api:participant "Order API" [Go]

  cust -> api : "POST /orders" [HTTPS]
  api -> api : "Validates the cart"
  api ..> cust : "201 Created"
`;

const JSON_HEADERS = {
  "content-type": "application/json",
  accept: "application/json, text/event-stream",
};
const PROTOCOL = "2025-06-18";
const SESSION_HEADERS = { ...JSON_HEADERS, "mcp-protocol-version": PROTOCOL };

const rpc = (id, method, params) => ({ jsonrpc: "2.0", id, method, params });
const call = (id, name, args) =>
  rpc(id, "tools/call", { name, arguments: args });
const json = (body) => JSON.stringify(body);

/**
 * Each case: a name, the method, the headers (`null` removes a header the
 * client would otherwise send), and a string body. Order is the order recorded.
 */
const CASES = [
  {
    name: "initialize",
    method: "POST",
    headers: JSON_HEADERS,
    body: json(
      rpc(1, "initialize", {
        protocolVersion: PROTOCOL,
        capabilities: {},
        clientInfo: { name: "golden", version: "1" },
      }),
    ),
  },
  {
    name: "notifications/initialized",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json({ jsonrpc: "2.0", method: "notifications/initialized" }),
  },
  {
    name: "tools/list",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(2, "tools/list")),
  },
  {
    name: "prompts/list",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(3, "prompts/list")),
  },
  {
    name: "resources/list",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(4, "resources/list")),
  },
  {
    name: "resources/templates/list",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(5, "resources/templates/list")),
  },
  {
    name: "tools/call validate_model",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(call(6, "validate_model", { source: VALID_ALAB })),
  },
  {
    name: "tools/call format_sequence",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(call(7, "format_sequence", { source: VALID_SEQUENCE })),
  },
  {
    name: "tools/call list_icons",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(call(8, "list_icons", { query: "database" })),
  },
  {
    name: "tools/call get_example_model",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(call(9, "get_example_model", { id: "shopflow" })),
  },
  {
    name: "tools/call create_share_link",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(call(10, "create_share_link", { source: VALID_ALAB })),
  },
  {
    name: "tools/call choose_notation",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(call(11, "choose_notation", {})),
  },
  // Repeats of the list calls AFTER other traffic, and the two inputs that
  // could make a cached answer differ from a computed one. A per-instance list
  // cache serves the first request from the SDK and the rest from memory, so
  // only a second request proves the cached copy is the same bytes.
  {
    name: "tools/list again",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(19, "tools/list")),
  },
  {
    name: "prompts/list again",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(20, "prompts/list")),
  },
  {
    name: "resources/list again",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(21, "resources/list")),
  },
  {
    name: "tools/list with params.cursor",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(22, "tools/list", { cursor: "x" })),
  },
  {
    name: "tools/list with params._meta",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(rpc(23, "tools/list", { _meta: { progressToken: "golden" } })),
  },
  {
    name: "GET",
    method: "GET",
    headers: { accept: "text/event-stream" },
  },
  {
    name: "DELETE",
    method: "DELETE",
    headers: SESSION_HEADERS,
  },
  {
    /* Next routes HEAD to the exported GET. It used to hang until
       `maxDuration` (`mcp-handler` never answered it); it is now the same
       immediate 405 as GET, with no body. A regression to hanging surfaces
       as `noResponseWithinMs`. */
    name: "HEAD",
    method: "HEAD",
    headers: { accept: "text/event-stream" },
  },
  {
    name: "POST invalid JSON",
    method: "POST",
    headers: SESSION_HEADERS,
    /* WHY IT IS RECORDED AS A 400 WITH -32700. This used to be the one case
       the route never answered: `mcp-handler` dropped the SDK's rejection and
       the client waited out `maxDuration`. The SDK transport answers it, and a
       regression to hanging would surface here as `noResponseWithinMs` at the
       ordinary ceiling. */
    body: '{"jsonrpc": "2.0", "id": 1, "method": ',
  },
  {
    name: "POST text/plain body",
    method: "POST",
    headers: { ...SESSION_HEADERS, "content-type": "text/plain" },
    body: json(rpc(12, "tools/list")),
  },
  {
    name: "POST Accept missing",
    method: "POST",
    headers: { ...SESSION_HEADERS, accept: null },
    body: json(rpc(13, "tools/list")),
  },
  {
    name: "POST Accept application/json only",
    method: "POST",
    headers: { ...SESSION_HEADERS, accept: "application/json" },
    body: json(rpc(14, "tools/list")),
  },
  {
    name: "POST unknown Mcp-Protocol-Version",
    method: "POST",
    headers: { ...SESSION_HEADERS, "mcp-protocol-version": "1999-01-01" },
    body: json(rpc(15, "tools/list")),
  },
  {
    name: "tools/call source over MAX_SOURCE_CHARS",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json(
      call(16, "validate_model", { source: "x".repeat(MAX_SOURCE_CHARS + 1) }),
    ),
  },
  {
    name: "JSON-RPC batch",
    method: "POST",
    headers: SESSION_HEADERS,
    body: json([rpc(17, "tools/list"), rpc(18, "prompts/list")]),
  },
];

/* ----------------------------------------------------------------------- */
/* Server lifecycle                                                         */
/* ----------------------------------------------------------------------- */

/**
 * `next start` serves `.next`, which is whatever the last `pnpm build` saw. A
 * build older than the newest file under `src/` would make this check pass
 * against code it never ran, which is the failure the check exists to prevent.
 */
function assertBuildIsFresh() {
  const stamp = path.join(ROOT, ".next", "BUILD_ID");
  if (!existsSync(stamp)) {
    throw new Error("No production build found. Run `pnpm build` first.");
  }
  const builtAt = statSync(stamp).mtimeMs;
  let newest = { file: "", mtime: 0 };
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        const mtime = statSync(full).mtimeMs;
        if (mtime > newest.mtime) newest = { file: full, mtime };
      }
    }
  };
  walk(path.join(ROOT, "src"));
  // Not under `src/` but still part of what the build compiled: a dependency
  // pin or a Next config change alters the served bytes just as source does.
  for (const file of readdirSync(ROOT)) {
    if (/^(package\.json|pnpm-lock\.yaml|next\.config\..+)$/.test(file)) {
      const mtime = statSync(path.join(ROOT, file)).mtimeMs;
      if (mtime > newest.mtime) newest = { file: path.join(ROOT, file), mtime };
    }
  }
  if (newest.mtime > builtAt) {
    throw new Error(
      `The production build is older than ${path.relative(ROOT, newest.file)}. ` +
        "Run `pnpm build` so this check runs the code you changed.",
    );
  }
}

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.on("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });
}

async function startServer() {
  const port = await freePort();
  const env = { ...process.env, NODE_ENV: "production" };
  // Origin resolution is environment-driven (`lib/origin.ts`); pin it so the
  // share link does not depend on the machine that records the golden file.
  env.ARCHLAB_PUBLIC_ORIGIN = FIXED_ORIGIN;
  delete env.VERCEL_PROJECT_PRODUCTION_URL;
  const child = spawn(
    process.execPath,
    [
      path.join(ROOT, "node_modules/next/dist/bin/next"),
      "start",
      "-p",
      String(port),
      "-H",
      "127.0.0.1",
    ],
    { cwd: ROOT, env, stdio: ["ignore", "pipe", "pipe"] },
  );
  let log = "";
  child.stdout.on("data", (chunk) => (log += chunk));
  child.stderr.on("data", (chunk) => (log += chunk));
  const deadline = Date.now() + 30_000;
  for (;;) {
    if (child.exitCode !== null) {
      throw new Error(`next start exited early:\n${log}`);
    }
    if (/Ready in/.test(log)) break;
    if (Date.now() > deadline) {
      child.kill();
      throw new Error(`next start was not ready in 30s:\n${log}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return { port, child };
}

/* ----------------------------------------------------------------------- */
/* One request                                                              */
/* ----------------------------------------------------------------------- */

/**
 * `node:http` rather than `fetch`: undici adds a default Accept header and a
 * `Content-Length` of its own, and the missing-Accept case has to send none.
 */
function send(port, testCase) {
  return new Promise((resolve) => {
    const headers = { "accept-encoding": "identity" };
    for (const [key, value] of Object.entries(testCase.headers ?? {})) {
      if (value === null) delete headers[key];
      else headers[key] = value;
    }
    const body =
      testCase.body === undefined ? undefined : Buffer.from(testCase.body);
    if (body) headers["content-length"] = String(body.length);
    const req = http.request(
      {
        host: "127.0.0.1",
        port,
        path: "/api/mcp",
        method: testCase.method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const recorded = {};
          for (const key of Object.keys(res.headers).sort()) {
            if (VOLATILE_HEADERS.has(key)) continue;
            recorded[key] = res.headers[key];
          }
          resolve({
            status: res.statusCode,
            headers: recorded,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
        res.on("error", (error) => resolve({ error: String(error) }));
      },
    );
    req.setTimeout(RESPONSE_TIMEOUT_MS, () => {
      req.destroy();
      resolve({ noResponseWithinMs: RESPONSE_TIMEOUT_MS });
    });
    // Always resolves: a crashed server must fail the check, not hang it. The
    // reset our own `destroy()` causes arrives after the timeout resolved, so
    // the second `resolve` is a no-op.
    req.on("error", (error) => resolve({ error: String(error.code ?? error) }));
    req.end(body);
  });
}

/* ----------------------------------------------------------------------- */
/* Diff                                                                     */
/* ----------------------------------------------------------------------- */

const clip = (text, from, width = 90) =>
  JSON.stringify(text.slice(Math.max(0, from - width), from + width));

/** Readable description of how two strings differ, or null when equal. */
function diffText(expected, actual) {
  if (expected === actual) return null;
  let at = 0;
  while (at < expected.length && expected[at] === actual[at]) at++;
  return (
    `first difference at char ${at} (expected ${expected.length} chars, got ${actual.length})\n` +
    `      expected …${clip(expected, at)}\n` +
    `      actual   …${clip(actual, at)}`
  );
}

function diffCase(expected, actual) {
  const problems = [];
  for (const field of ["status", "noResponseWithinMs", "error"]) {
    if (expected[field] !== actual[field]) {
      problems.push(
        `${field}: expected ${JSON.stringify(expected[field])}, got ${JSON.stringify(actual[field])}`,
      );
    }
  }
  const names = new Set([
    ...Object.keys(expected.headers ?? {}),
    ...Object.keys(actual.headers ?? {}),
  ]);
  for (const name of [...names].sort()) {
    const was = expected.headers?.[name];
    const now = actual.headers?.[name];
    if (was !== now) {
      problems.push(
        `header ${name}: expected ${JSON.stringify(was)}, got ${JSON.stringify(now)}`,
      );
    }
  }
  const bodyDiff = diffText(expected.body ?? "", actual.body ?? "");
  if (bodyDiff) problems.push(`body ${bodyDiff}`);
  return problems;
}

/* ----------------------------------------------------------------------- */
/* Run                                                                      */
/* ----------------------------------------------------------------------- */

assertBuildIsFresh();
const { port, child } = await startServer();
let exitCode = 0;
try {
  const transcript = {};
  for (const testCase of CASES) {
    transcript[testCase.name] = await send(port, testCase);
  }

  if (UPDATE) {
    writeFileSync(GOLDEN, `${JSON.stringify(transcript, null, 2)}\n`);
    console.log(
      `Wrote ${CASES.length} cases to ${path.relative(ROOT, GOLDEN)}`,
    );
  } else {
    const golden = JSON.parse(readFileSync(GOLDEN, "utf8"));
    let failed = 0;
    // Both directions: a case added to the script without a golden entry, or a
    // stale entry the script no longer sends, is a failure and not a skip.
    const names = new Set([...Object.keys(golden), ...Object.keys(transcript)]);
    for (const name of names) {
      if (!(name in golden) || !(name in transcript)) {
        failed++;
        console.error(
          `FAIL  ${name}\n    ${name in golden ? "not sent" : "no golden entry"}`,
        );
        continue;
      }
      const problems = diffCase(golden[name], transcript[name]);
      if (problems.length === 0) {
        console.log(`ok    ${name}`);
      } else {
        failed++;
        console.error(`FAIL  ${name}`);
        for (const problem of problems) console.error(`    ${problem}`);
      }
    }
    if (failed > 0) {
      console.error(
        `\n${failed} of ${names.size} cases differ from scripts/golden/mcp-http.json`,
      );
      exitCode = 1;
    } else {
      console.log(`\nAll ${names.size} cases match the golden transcript.`);
    }
  }
} catch (error) {
  console.error(error);
  exitCode = 1;
} finally {
  child.kill();
}
process.exit(exitCode);
