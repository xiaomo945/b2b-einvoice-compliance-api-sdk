[![Listed in ToolIndex](https://toolindex.org/badges/toolindex.svg)](https://toolindex.org/)

# B2B E-Invoice & Compliance Validation API SDK (REST + Streamable-HTTP MCP)

Try a deliberately incomplete, fictional invoice before integrating a billing system. The expected response is HTTP 422 with validation findings. A successful check only covers the implemented rules and does not certify an invoice.

**Data boundary.** The SDK is MIT licensed. Its REST and MCP examples send inputs to a hosted service, which tracks quota usage. Platform log retention has not been verified. Use synthetic data only for evaluation.

## First request

1. [Inspect the live sandbox limit](https://einvoice-api.tryouraitools.com/?format=json) under `freeSandbox.callsPerDayPerIp`. At review it was **2 calls per IP per day**. Shared networks may exhaust it sooner.
2. Run one command from this repository with Node 18+ or Python 3. Both invoice examples use the same fixture, with no credentials or packages. Running both can consume the full daily allowance.

```sh
node examples/node-quickstart.mjs
# alternatively
python examples/python_quickstart.py
```

3. Look for 422 and inspect the rule IDs. HTTP 200 means the submitted data passed the checks. HTTP 400 means malformed input. For 402 or 429, check the allowance before retrying. The sandbox may omit paid repair artifacts.

[Service health](https://einvoice-api.tryouraitools.com/health) · [OpenAPI](https://einvoice-api.tryouraitools.com/openapi.json) · [Developer portal](https://einvoice-api.tryouraitools.com/) · [Import an n8n request](examples/n8n-http-node.json)

Need a short evaluation after the sandbox? [Review the $9 Starter Pass](https://www.creem.io/product/prod_2yrRHr0OZdowtBmDmryynL) and verify the term and limits at checkout. [Claim an existing purchase](https://einvoice-api.tryouraitools.com/claim).

The [separate CBAM example](examples/python_cbam.py) uses the hosted service and reads CREEM_LICENSE_KEY if set. This is a separate request.

## Connect as a Streamable-HTTP MCP Server (Cursor / Claude / Windsurf)
```json
{
  "mcpServers": {
    "b2b-einvoice-compliance": {
      "url": "https://einvoice-api.tryouraitools.com/mcp"
    }
  }
}
```
For paid requests configure the bearer token in your client’s secret manager. Do not commit it.

## Supported Endpoints & Tools
| REST Endpoint | MCP Tool | Deterministic Rules Checked |
|---|---|---|
| `POST /v1/validate/peppol-en16931` | `peppol-en16931-validate` | UBL 2.1 / CII root, BT-1/BT-2/BT-5/BT-10/BT-24, ISO 13616 Mod-97 IBAN, BR-CO-15 tax math |
| `POST /v1/validate/eu-cbam-xml` | `eu-cbam-xml-validate` | Reg (EU) 2026/1740 XML, EORI, deprecated markup tags, 8/10-digit CN/TARIC, precursors, 50t threshold |
| `POST /v1/validate/nacha-ach` | `nacha-ach-validate` | 94-byte ASCII width, ABA Mod-10 routing checksums, blocking factor of 10, Type 9 control totals |
| `POST /v1/validate/sec-gpc` | `sec-gpc-validate` | W3C `Sec-GPC: 1`, `/.well-known/gpc.json`, CCPA/CPRA tracking cookies and ad scripts |
| `GET /v1/usage/summary` | n/a | Live monthly call receipt and remaining quota |

## Production access

**Agency Pro is $499 per year.** Its e-invoice gateway maps to Scale with 250,000 calls per month. The other four gateways have their own limits. Unlimited seats do not mean unlimited API calls. See [agency plans and gateway activation](https://tryouraitools.com/kit/).

Already purchased Agency Pro? Open the [e-invoice claim page](https://einvoice-api.tryouraitools.com/claim) and enter your checkout ID there. Use the corresponding claim page for each additional gateway. Never paste a checkout ID or license key into a public issue.

Check the [developer portal](https://einvoice-api.tryouraitools.com/) and verify price, renewal interval, included endpoints and quota before purchase. If the terms differ, request clarification before paying. A fixed-term pass and a recurring subscription have different terms.

## RapidAPI Sandbox Import

Import [the OpenAPI definition](openapi-rapidapi.json) into your client. Check the selected provider’s limits and pricing separately.

## License
MIT for this SDK (see [LICENSE](./LICENSE)). Hosted service access is separate.

## Open Research Dataset (Study #07 - Dec 2026)
- **2027 EU E-Invoice & Peppol Readiness Benchmark (n = 100 EU B2B, SaaS & E-Commerce Companies)**: 57.0% hold a verified OpenPeppol Directory record, yet 84.0% omit public EN 16931 / XRechnung / Factur-X / Peppol documentation (6.1x readiness gap between France 76.2% and Italy/Poland/Spain 12.5%).
- **Open Dataset & Charts (Public Gist + Raw 100-Row CSV)**: https://gist.github.com/xiaomo945/4cb29c1eb3cea86652971b556674ecf1
- **Canonical Study**: https://tryouraitools.com/research/eu-einvoice-peppol-readiness-study-2027/?utm_source=github&utm_medium=readme&utm_campaign=b2b-einvoice-compliance-api-sdk
- **Study #10 (Germany § 14 UStG 2027-01-01 Audit, n = 20 DACH Companies)**: 16/20 missing OpenPeppol (incl. 4/4 German payment SaaS) and 20/20 zero public XRechnung disclosure -> [Open Sanitized CSV & Charts Gist](https://gist.github.com/xiaomo945/d9e704db78831a44c48ff64f8286ffb3) | [Canonical Report](https://tryouraitools.com/research/de-ustg-einvoice-xrechnung-audit-2027/?utm_source=github&utm_medium=readme&utm_campaign=b2b-einvoice-compliance-api-sdk)

## Free Import-Ready n8n Workflow Blueprint (EXP-001)
- **Free 12-Node Shopify Webhook -> EN 16931 / XRechnung 3.0 n8n JSON Blueprint (Public Gist)**: https://gist.github.com/xiaomo945/c142fb701cf01828996fc5e1ed103a1c
- **Full 10-Blueprint Enterprise n8n Compliance & Ops Pack (DK16, $49 One-Time ZIP)**: [Instant Creem Checkout](https://www.creem.io/product/prod_47cytc2hCWUxMnOO0W0FTF) | [Instant ZIP Claim Portal](https://tryouraitools.com/kit/?product=dk16)

## 2027 EU CBAM & Poland KSeF 2.0 FA(3) Quick Reference
- Free Public Checklists: [EU CBAM Omnibus 2025/2083 Checklist (DP-28)](https://gist.github.com/xiaomo945/094320967eaabfdd92a32836b2f0f43e) · [Poland KSeF 2.0 FA(3) XML Pre-Flight (DP-29)](https://gist.github.com/xiaomo945/5dee964217baed5efc403edf9e991e7b) · [Download Top 14 Free PDF Bundle](https://github.com/xiaomo945/us-compliance-validator-mcp/releases/download/v2027.1-free-compliance-bundle/Top14-Free-2027-Compliance-CheatSheets-PDF-Bundle.zip) · [All 26 Free Checklists](https://gist.github.com/xiaomo945/1f9313d6413dcced0ee33b0f5e3bfce5)
- **2027 EN 16931 Invoice Rounding Empirical Study (n=150 Templates)**: [Read Full Canonical Audit Report](https://tryouraitools.com/research/en16931-invoice-templates-rounding-audit-2027/) | [Open MIT Dataset](https://github.com/xiaomo945/en16931-invoice-templates-dataset-2027)
- **Offline Compliance Kit (Gumroad Mirror)**: [DP-20 German XRechnung 3.0 & ZUGFeRD XML Kit ($39/$129)](https://9062378722276.gumroad.com/l/2027-german-xrechnung-zugferd-xml-kit?utm_source=github_readme)
