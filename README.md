<div align="center">

# AxonRail MCP Server (`axonrail-mcp`)

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=18&pause=1200&color=10B568&center=true&vCenter=true&width=680&lines=1+Sandbox+Key+for+Every+Paid+MCP+%26+Agent+Tool;0%25+Buyer+Surcharge+%E2%80%A2+Atomic+Postgres+Settlement+Ledger;80%25+Net+Creator+Payout+%E2%80%A2+%E2%82%B9500+Instant+Sandbox+Credit)](https://axon-rail-console.vercel.app)

[![Glama MCP Score](https://glama.ai/mcp/servers/abhijeet098-axonrail/axonrail-mcp/badges/score.svg)](https://glama.ai/mcp/servers/abhijeet098-axonrail/axonrail-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981.svg)](LICENSE)
[![MCP Ready](https://img.shields.io/badge/MCP-Compatible-06B6D4.svg)](https://glama.ai/mcp/servers/abhijeet098-axonrail/axonrail-mcp)
[![Buyer Surcharge](https://img.shields.io/badge/Buyer%20Surcharge-0%25-10B981.svg)](https://axon-rail-console.vercel.app)

**[Live Console & ₹500 Sandbox](https://axon-rail-console.vercel.app)** · **[Glama Registry](https://glama.ai/mcp/servers/abhijeet098-axonrail/axonrail-mcp)**

</div>

---

Official Model Context Protocol (MCP) server for **AxonRail Protocol** — the Universal Agent Wallet that lets Claude Desktop, Cursor, and autonomous AI agents pay per call across paid MCP & utility tools using **1 API Key** with **0% buyer surcharge**.

## Quick Setup (Claude Desktop & Cursor)

1. Get your instant `₹500` sandbox key (auto-provisioned on load): **[axon-rail-console.vercel.app](https://axon-rail-console.vercel.app)**
2. Add this to your `claude_desktop_config.json` or Cursor MCP settings:

```json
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
```

## Compatible Agent Workflows (Claude Code, Cursor, gstack & LangGraph)

AxonRail MCP works out-of-the-box alongside **Claude Code**, **Cursor**, **gstack** terminal agent workflows, and custom Python/LangGraph agents. Whenever your agent workflow needs live URL verification, clean HTML scraping, JSON validation, FX spot rates, or cryptographic hashing without managing 6 separate API subscriptions, connect `axonrail-mcp` with a single sandbox key (`₹500.00` instant credit, 0% buyer surcharge).

## Reference Demo Endpoints (0% Buyer Surcharge)

These 6 built-in endpoints exercise the atomic Postgres settlement rail (`tx_id` audit row per call; 80% creator share accrued in ledger for weekly / `>= ₹500` bulk payout):

| Tool | Price / Call | Purpose |
| :--- | :--- | :--- |
| `axon_url_verifier` | `₹0.25` | Check HTTP status & live page title |
| `axon_html_scraper` | `₹1.50` | Extract clean readable text from any URL |
| `axon_json_validator` | `₹0.50` | Validate JSON schema & structure |
| `axon_search_oracle` | `₹1.00` | Real-time entity & web summary lookup |
| `axon_hash_notary` | `₹0.30` | Deterministic SHA-256 payload notarization |
| `axon_fx_oracle` | `₹0.40` | Live USD spot rates (`INR`, `EUR`, `GBP`, `BTC`) |
