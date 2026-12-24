# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 0.2.x   | Yes       |
| < 0.2.0 | No        |

## Built-In Client & Protocol Guardrails
- **Explicit Wallet Consent**: Auto-provisioning is disabled by default (`AXONRAIL_AUTO_PROVISION=true` required if `AXONRAIL_API_KEY` is omitted).
- **Spend Caps & Allowlists**: Configure `AXONRAIL_MAX_CALL_PRICE`, `AXONRAIL_SESSION_CAP`, and `AXONRAIL_ALLOWED_TOOLS` to bound autonomous agent spend.
- **Header-Only Auth & Replay Protection**: API keys are transmitted via `Authorization: Bearer` headers (never in JSON request bodies), paired with per-call UUID `X-Idempotency-Key` headers.
- **SSRF & Prompt-Injection Hardening**: Blocks private/loopback/link-local/cloud-metadata IP ranges on URL tools, enforces 15s timeouts and 100 KB response caps, and wraps external tool outputs in `[UNTRUSTED_EXTERNAL_DATA]` boundaries.
- **Zero-Charge Failure Guarantee**: Failed tool executions abort cleanly with `₹0.00` deducted.

## Reporting a Vulnerability
Please report security issues privately to **axonrail.protocol@gmail.com** with reproduction steps. We acknowledge reports within 24 hours.
