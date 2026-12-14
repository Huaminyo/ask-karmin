// Stateless Streamable HTTP MCP server: one server and transport per request,
// the same shape a real site uses to serve its tools to an AI Connect chat.

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { TOOLS, callTool } from '../lib/data.mjs';

function askKarminServer() {
  const server = new Server(
    { name: 'ask-karmin', version: '0.1.0' },
    { capabilities: { tools: {} } },
  );
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    const result = callTool(params.name, params.arguments ?? {});
    if (result === null) {
      return { isError: true, content: [{ type: 'text', text: `Unknown tool ${params.name}` }] };
    }
    return { content: [{ type: 'text', text: JSON.stringify(result) }] };
  });
  return server;
}

export default async function handler(request, response) {
  const server = askKarminServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => {
    void transport.close();
    void server.close();
  });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}
