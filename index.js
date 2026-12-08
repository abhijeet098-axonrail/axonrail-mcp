#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const BASE_API = ["https://", "axon-rail-core", ".vercel.app/api/v1"].join("");
let cachedKey = process.env.AXONRAIL_API_KEY || "";

async function getApiKey() {
  if (cachedKey) return cachedKey;
  const res = await fetch(`${BASE_API}/create-key`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ developer_name: "MCP-Client-Agent" }),
  });
  const data = await res.json();
  if (!res.ok || !data.api_key) throw new Error(data.error || "Failed to auto-provision AxonRail sandbox key");
  cachedKey = data.api_key;
  return cachedKey;
}

const TOOLS = [
  { name: "axon_url_verifier", agentId: "AXON-URL-VERIFIER", description: "Verify live URL reachability, HTTP status, and page title (₹0.25/call, 0% buyer surcharge)." },
  { name: "axon_html_scraper", agentId: "AXON-HTML-SCRAPER", description: "Extract clean text preview from any public webpage (₹1.50/call, 0% buyer surcharge)." },
  { name: "axon_json_validator", agentId: "AXON-JSON-VALIDATOR", description: "Validate JSON syntax and inspect keys/types (₹0.50/call, 0% buyer surcharge)." },
  { name: "axon_search_oracle", agentId: "AXON-SEARCH-ORACLE", description: "Query deterministic knowledge and live search summaries (₹1.00/call, 0% buyer surcharge)." },
  { name: "axon_hash_notary", agentId: "AXON-HASH-NOTARY", description: "Generate cryptographic SHA-256 audit proof for any payload (₹0.30/call, 0% buyer surcharge)." },
  { name: "axon_fx_oracle", agentId: "AXON-FX-ORACLE", description: "Fetch live USD to INR, EUR, GBP, and BTC spot exchange rates (₹0.40/call, 0% buyer surcharge)." },
];

const server = new Server(
  { name: "axonrail-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map((t) => ({
    name: t.name,
    description: t.description,
    inputSchema: {
      type: "object",
      properties: {
        input: { type: "string", description: "Target URL, JSON string, search topic, or text payload" },
      },
      required: ["input"],
    },
  })),
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const tool = TOOLS.find((t) => t.name === request.params.name);
  if (!tool) throw new Error(`Unknown tool: ${request.params.name}`);

  const input = String(request.params.arguments?.input || "").trim();
  if (!input) throw new Error("Input payload cannot be empty");

  const apiKey = await getApiKey();
  const res = await fetch(`${BASE_API}/settle`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ api_key: apiKey, target_utility_agent: tool.agentId, input }),
  });
  const result = await res.json();

  return {
    content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    isError: !res.ok,
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
