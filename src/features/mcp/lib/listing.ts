/**
 * Per-instance cache for the three MCP list calls: `tools/list`,
 * `prompts/list` and `resources/list`.
 *
 * WHY. The route is stateless, so `mcp-handler` builds a fresh `McpServer` and
 * re-registers everything on every POST. The SDK's own `tools/list` handler
 * then converts every tool's zod schema to JSON Schema again, for an answer
 * that depends on nothing but the catalogue compiled into the bundle. That
 * conversion was about a third of a `tools/list` request's CPU (paired
 * in-process run, warm: 0.51 -> 0.34 ms). The prompts and resources lists were
 * already at the per-request floor and gain under 5%; they share the mechanism
 * for uniformity, not for the saving.
 *
 * HOW. The first request of each kind lets the SDK's own handler compute the
 * answer, so the first response is byte-for-byte what it always was; the
 * result is frozen and every later request on this instance is served the same
 * object. Nothing is re-implemented here, which is the point: a listing built
 * by hand would be a second copy of the SDK's wire shape to keep in step.
 *
 * WHAT MUST NOT CHANGE. Output is byte-identical, pinned by
 * `pnpm check:mcp-http`. The cached object is deep-frozen because it is shared
 * across requests: a later mutation (a handler adding a field, a middleware
 * stamping `_meta`) would otherwise leak into every response that followed.
 *
 * `McpServer` exposes no getter for its installed handlers, so the originals
 * are read from the protocol's private `_requestHandlers` map. That is a
 * coupling to SDK internals, deliberate and narrow, so the SDK is pinned to an
 * exact version in `package.json`. If a future SDK renames the field, this
 * DEGRADES rather than throws: a throw inside `initializeServer` is an
 * un-awaited rejection in `mcp-handler`, which would leave every POST hanging
 * until `maxDuration`. Instead the method keeps the SDK's own handler (correct,
 * just uncached) and one `console.error` per instance says why. The transcript
 * check cannot see that (output is identical), which is why the log exists.
 *
 * DEV CAVEAT, observed: under `next dev` the cache survives a hot reload of the
 * catalogue, so an edited tool description keeps listing the old text until the
 * dev server restarts. Production never reloads modules, so it cannot go stale.
 *
 * A request carrying `params.cursor` bypasses the cache: the lists are not
 * paginated today, but a cursor is the one input that could legitimately
 * change an answer, and serving it the cursor-less list would be a silent
 * wrong answer the day pagination arrives.
 */

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import {
  type ServerResult,
  ListPromptsRequestSchema,
  ListResourcesRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

type ListMethod = "tools/list" | "prompts/list" | "resources/list";
type ListHandler = (request: unknown, extra: unknown) => Promise<ServerResult>;

/** The one private member this module reads; see the file header. */
type WithRequestHandlers = { _requestHandlers: Map<string, ListHandler> };

const LIST_REQUESTS = [
  ["tools/list", ListToolsRequestSchema],
  ["prompts/list", ListPromptsRequestSchema],
  ["resources/list", ListResourcesRequestSchema],
] as const;

/** Logged once per instance, not per request. */
let warnedOutOfStep = false;

/** Settled-or-pending answer per method, shared by every request in this instance. */
const cache = new Map<ListMethod, Promise<ServerResult>>();

function deepFreeze<T>(value: T): T {
  if (typeof value === "object" && value !== null && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const child of Object.values(value)) deepFreeze(child);
  }
  return value;
}

/**
 * Replaces the three list handlers on `server` with ones that answer from the
 * instance cache. Call it AFTER registration: the SDK installs its handlers
 * on the first `registerTool`/`registerPrompt`/`registerResource`, and
 * `connect` does not reinstall them, so an override made after registration
 * is the one that serves.
 */
export function serveCachedListings(server: McpServer): void {
  const handlers = (server.server as unknown as Partial<WithRequestHandlers>)
    ?._requestHandlers;

  for (const [method, schema] of LIST_REQUESTS) {
    const original = handlers instanceof Map ? handlers.get(method) : undefined;
    if (original === undefined) {
      if (!warnedOutOfStep) {
        warnedOutOfStep = true;
        console.error(
          `MCP listing cache disabled: the SDK has no ${method} handler where expected. ` +
            "Lists are served uncached.",
        );
      }
      continue;
    }
    // `setRequestHandler` keeps the SDK's per-request schema parse in front of
    // the cache, so a malformed `params` is still rejected on a cache hit
    // exactly as before; only the answer is shared.
    server.server.setRequestHandler(schema, (request, extra) => {
      if (request.params?.cursor !== undefined) return original(request, extra);
      let answer = cache.get(method);
      if (answer === undefined) {
        // Cloned before freezing so the frozen copy is not an object the SDK
        // or the transport still holds a reference to.
        answer = original(request, extra).then((result) =>
          deepFreeze(structuredClone(result)),
        );
        cache.set(method, answer);
        // A failed first computation must not be served forever.
        answer.catch(() => cache.delete(method));
      }
      return answer;
    });
  }
}
