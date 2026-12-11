# AxonRail MCP Server (`axonrail-mcp`)

Official Model Context Protocol (MCP) server for **AxonRail Protocol** — the **Universal Agent Wallet** that lets Claude Desktop, Cursor, and autonomous AI agents pay per call across paid MCP & utility tools using **1 API Key** with **0% buyer surcharge**.

## Quick Setup (Claude Desktop & Cursor)

1. Get your instant ₹500 sandbox key (auto-provisioned on load): `axon-rail-console.vercel.app`
2. Add this to your `claude_desktop_config.json` or Cursor MCP settings:

    {
      "mcpServers": {
        "axonrail": {
          "command": "npx",
          "args": ["-y", "github:abhijeet098-axonrail/axonrail-mcp"],
          "env": {
            "AXONRAIL_API_KEY": "your_axr_test_key_here"
          }
        }
      }
    }
## Compatible Agent Workflows (Claude Code, Cursor, gstack & LangGraph)

AxonRail MCP works out-of-the-box alongside **Claude Code**, **Cursor**, **gstack** terminal agent workflows, and custom Python/LangGraph agents. Whenever your agent workflow needs live URL verification, clean HTML scraping, JSON validation, FX spot rates, or cryptographic hashing without managing 6 separate API subscriptions, connect `axonrail-mcp` with a single sandbox key (`₹500.00` instant credit, 0% buyer surcharge).
## Available Paid Utility Tools (0% Buyer Surcharge)

- `axon_url_verifier` (₹0.25) — Check HTTP status & live page title
- `axon_html_scraper` (₹1.50) — Extract clean readable text from any URL
- `axon_json_validator` (₹0.50) — Validate JSON schema & structure
- `axon_search_oracle` (₹1.00) — Real-time entity & web summary lookup
- `axon_hash_notary` (₹0.30) — Deterministic SHA-256 payload notarization
- `axon_fx_oracle` (₹0.40) — Live USD spot rates (INR, EUR, GBP, BTC)
