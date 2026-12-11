/**
 * The HTTP half of `/api/mcp`: one request in, one `Response` out, with a
 * fresh MCP server and transport that live exactly as long as the response.
 *
 * WHY THIS IS HERE AND NOT A LIBRARY. The endpoint used `mcp-handler`, which
 * does this same per-POST dance but ships a Redis client for an SSE mode this
 * route has switched off, and re-encodes the body before the SDK sees it. The
 * SDK's own web-standard transport takes a `Request` and returns a `Response`
 * directly, which is all a Next route handler needs — so the route now calls
 * it and the dependency is gone. `scripts/golden/mcp-http.json` pins what a
 * client receives; the few deliberate differences from `mcp-handler` are
 * explained in the comments on their cases in `scripts/mcp-http-check.mjs`.
 *
 * Stateless (`sessionIdGenerator: undefined`): the SDK refuses a second
 * request on the same transport in that mode, which is why a transport is
 * built per request rather than once at module load.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { Implementation } from "@modelcontextprotocol/sdk/types.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";

import { registerArchLabMcp } from "../server";

/**
 * The body a GET gets. The Streamable HTTP spec lets a server decline the
 * standalone SSE stream with a 405, and a stateless one has nothing to push.
 * Byte-for-byte what `mcp-handler` sent, with no Content-Type and no Allow —
 * clients already tolerate that, and the golden transcript pins it. Bytes, not
 * a string: `new Response(string)` stamps `text/plain;charset=UTF-8` on its own.
 */
const METHOD_NOT_ALLOWED_BODY = new TextEncoder().encode(
  JSON.stringify({
    jsonrpc: "2.0",
    error: { code: -32000, message: "Method not allowed." },
    id: null,
  }),
);

export function methodNotAllowed(): Response {
  return new Response(METHOD_NOT_ALLOWED_BODY, { status: 405 });
}

/**
 * Answers one MCP POST. The server and transport are closed once the response
 * body has been fully read or its stream is cancelled, never before: the SSE
 * body is written AFTER `handleRequest` resolves, so closing on return would
 * cut it. A client that disconnects before this function returns cancels
 * nothing; the abandoned stream is garbage collected, which is harmless.
 */
export async function handleMcpPost(
  req: Request,
  serverInfo: Implementation,
  instructions: string,
): Promise<Response> {
  const server = new McpServer(serverInfo, { instructions });
  registerArchLabMcp(server);
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });
  await server.connect(transport);

  const release = () => server.close().catch(() => undefined);

  let response: Response;
  try {
    response = await transport.handleRequest(req);
  } catch (error) {
    await release();
    throw error;
  }

  if (response.body === null) {
    await release();
    return response;
  }

  /* `pipeTo` settles when the body completes or the returned stream is
     cancelled, and `release` runs on either. */
  const { readable, writable } = new TransformStream<Uint8Array, Uint8Array>();
  void response.body.pipeTo(writable).then(release, release);
  return new Response(readable, {
    status: response.status,
    headers: response.headers,
  });
}
