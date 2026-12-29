[![Listed in ToolIndex](https://toolindex.org/badges/toolindex.svg)](https://toolindex.org/)

# B2B E-Invoice & Compliance Validation API SDK (REST + Streamable-HTTP MCP)

Check an invoice before importing it into a billing workflow. Run the example below with synthetic XML to see which fields are missing. The free sandbox allows 2 requests per IP per day without a key.

<!-- TOP_CHECKOUT_BAR_V1 -->
## Choose a test path

[Check service health](https://einvoice-api.tryouraitools.com/health) without sending an invoice.

| What you need | Access | Limit |
|---|---|---|
| Check a sample XML response | Free, no key | 2 requests per IP per day |
| Run a short integration pilot | [Starter Pass](https://www.creem.io/product/prod_2yrRHr0OZdowtBmDmryynL), $9 once for 30 days | 1,000 requests shared across two APIs |
| Run monthly checks | [Starter subscription](https://www.creem.io/product/prod_7O6FEwgIIW0GwdAYcWuif2), $49 per month | 10,000 requests per month |

The $49 Starter link above is a monthly subscription. The separate [90-day Team Project Pass](https://www.creem.io/product/prod_1CENIyBiLdpYRZkObnGTce) costs $49 once for up to five developers and does not auto-renew. Check the billing period on the checkout page before paying. For a first test, use the [synthetic example below](#test-an-incomplete-invoice-with-nodejs). [View the published plan data](https://einvoice-api.tryouraitools.com/?format=json) or [open the developer portal](https://einvoice-api.tryouraitools.com/claim?utm_source=github&utm_medium=readme_top&utm_campaign=b2b-einvoice-compliance-api-sdk).
<!-- /TOP_CHECKOUT_BAR_V1 -->


## Before sending a file

Use synthetic examples only. The MIT license covers the client SDK. The hosted server implementation is not in this repository. REST and MCP send your payload to the service for processing. Do not include real banking, personal or customer information.

The validator code reviewed processes documents in memory without writing their contents to application storage or logs. It stores a hashed IP identifier for free quota accounting (48-hour expiry) and paid usage counters and statistics (40-day expiry after each write). License, billing and paywall records are separate. Hosting diagnostics and tracing are enabled. Their exact fields and retention periods have not been verified.

See the [website terms](https://tryouraitools.com/terms) and [privacy policy](https://tryouraitools.com/privacy). They do not fully specify API retention. No zero-retention guarantee is made.

## Supported checks

Hosted validation API on Cloudflare Workers for **Peppol BIS 3.0 / EN 16931 / German XRechnung 3.0**, **EU CBAM XML (Reg 2026/1740)**, **94-Byte NACHA ACH**, and **W3C Sec-GPC: 1** privacy headers.

- **Live Base URL**: `https://einvoice-api.tryouraitools.com`
- **OpenAPI 3.1 Spec**: `https://einvoice-api.tryouraitools.com/openapi.json`
- **RapidAPI Ready OpenAPI 3.0.3 Spec**: [`openapi-rapidapi.json`](./openapi-rapidapi.json)
- **Streamable-HTTP MCP Endpoint**: `https://einvoice-api.tryouraitools.com/mcp`
- **Free Sandbox**: **2 calls/day per IP** with zero signup or API key required.

## Test an incomplete invoice with Node.js

Save this example as `check.mjs` and run `node check.mjs` using Node.js 22 or newer. It sends a deliberately empty invoice to the hosted API.

```js
const res = await fetch('https://einvoice-api.tryouraitools.com/v1/validate/peppol-en16931', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ invoiceXml: '<Invoice></Invoice>' }),
});
const result = await res.json();
console.log(res.status, result.valid, result.findings?.map(f => f.code));
```

Expect HTTP **422**, `false` and a list of findings including `BT24_MISSING_EN16931_PROFILE`. This means validation ran and found a missing profile identifier. Next, try a synthetic invoice with that field populated and compare the findings. Treat these checks as a preflight before submitting to your receiver.

See full copy-paste examples in [`examples/node-quickstart.mjs`](./examples/node-quickstart.mjs), [`examples/python_quickstart.py`](./examples/python_quickstart.py), and [`examples/n8n-http-node.json`](./examples/n8n-http-node.json).

## Connect as a Streamable-HTTP MCP Server (Cursor / Claude / Windsurf)
```json
{
  "mcpServers": {
    "b2b-einvoice-compliance": {
      "url": "https://einvoice-api.tryouraitools.com/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_CREEM_LICENSE_KEY"
      }
    }
  }
}
```
*(Omit `headers` to test immediately with the free sandbox with 2 calls per IP per day.)*

## Supported Endpoints & Tools
| REST Endpoint | MCP Tool | Deterministic Rules Checked |
|---|---|---|
| `POST /v1/validate/peppol-en16931` | `peppol-en16931-validate` | UBL 2.1 / CII root, BT-1/BT-2/BT-5/BT-10/BT-24, ISO 13616 Mod-97 IBAN, BR-CO-15 tax math |
| `POST /v1/validate/eu-cbam-xml` | `eu-cbam-xml-validate` | Reg (EU) 2026/1740 XML, EORI, deprecated markup tags, 8/10-digit CN/TARIC, precursors, 50t threshold |
| `POST /v1/validate/nacha-ach` | `nacha-ach-validate` | 94-byte ASCII width, ABA Mod-10 routing checksums, blocking factor of 10, Type 9 control totals |
| `POST /v1/validate/sec-gpc` | `sec-gpc-validate` | W3C `Sec-GPC: 1`, `/.well-known/gpc.json`, CCPA/CPRA tracking cookies and ad scripts |
| `GET /v1/usage/summary` | n/a | Live monthly call receipt and remaining quota |

## Production plans
For recurring plans, send the API credential as `Authorization: Bearer <KEY>`. The usage limits below are monthly even when billed annually.
- **Starter** (10,000 req/mo): [**$49/mo**](https://www.creem.io/product/prod_7O6FEwgIIW0GwdAYcWuif2) | [**$490/yr**](https://www.creem.io/product/prod_49ywFKDi6qNR4VvaUTR2BC)
- **Growth** (50,000 req/mo): [**$149/mo**](https://www.creem.io/product/prod_7GgDyip2sgbDJyNP35v0IC) | [**$1,490/yr**](https://www.creem.io/product/prod_28VsUxVYtlvp6GPHqdhlh1)
- **Scale** (250,000 req/mo): [**$299/mo**](https://www.creem.io/product/prod_4cZ7pAYpdhO8ObDwcl2tT0) | [**$2,990/yr**](https://www.creem.io/product/prod_36MgEuLeoVKk2zvk5K9Nk1)

The separate [Agency license](https://www.creem.io/product/prod_2F40OK7wnPEyt60UpleMal) is billed at **$499 per year**. Verify gateway coverage and usage limits before purchase.

## RapidAPI Sandbox Import
Import [`openapi-rapidapi.json`](./openapi-rapidapi.json) directly into RapidAPI Studio to test the Free Sandbox interactively, then switch to a direct Creem License Key in production.

## License
MIT (see [LICENSE](./LICENSE)).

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

## Related resources

> **Germany E-Rechnung test resources**: Test `taxesIncluded` rounding, `BR-CO-09 FC`, `BR-DE-6`, & XRechnung 3.0 XML using synthetic examples at [`einvoice-api.tryouraitools.com/de-erechnung-2027`](https://einvoice-api.tryouraitools.com/de-erechnung-2027/?utm_source=github&utm_campaign=n30_sprint) or unlock the 3-tier `#242` compliance vaults at [`tryouraitools.com/kit`](https://tryouraitools.com/kit/?utm_source=github&utm_campaign=n30_sprint).

> **Free Sample ($0+ PWYW) + $9 1-Click Starter Pack**: Grab the free [$0+ Freelance Billing & Scope Shield Notion OS (Gumroad)](https://9062378722276.gumroad.com/l/2027-freelance-billing-scope-shield-notion-os?utm_source=github_readme) or unlock the full [$9 Founder Quick-Start Compliance Starter Pack (Creem)](https://www.creem.io/product/prod_4PLpRylHKkJvatLkeJQiUX?utm_source=github_readme).

> **2027 Germany E-Rechnung & XRechnung 3.0 Preflight**: Review the XML checker at [tryouraitools.com/tools/peppol-en16931-xml-validator](https://tryouraitools.com/tools/peppol-en16931-xml-validator/?utm_source=github&utm_medium=readme&utm_campaign=exp1) or grab the full toolkit at [tryouraitools.com/kit](https://tryouraitools.com/kit/?utm_source=github&utm_medium=readme&utm_campaign=exp1).

> **Founder Quick-Start Compliance Starter Pack ($9 on Gumroad)**: Prefer 1-click templates, checklists, and pre-built audit sheets? Grab the [$9 Starter Pack on Gumroad](https://9062378722276.gumroad.com/l/2027-founder-quickstart-compliance-starter-pack) or explore zero-upload tools at [TryOurAITools](https://tryouraitools.com/kit/?utm_source=github&utm_medium=readme&utm_campaign=exp1).

- **Germany Jan 1, 2027 XRechnung 3.0 BR-DE-21 & BR-DE-23 Fixer + Top 34 Free PDF Bundle**: [XRechnung BR-DE-21/23 Python Linter (DP-46)](https://gist.github.com/xiaomo945/b87bb15c5087900aec74658204298e28) · [Download Top 34 Free PDF Bundle ZIP (68 Files)](https://github.com/xiaomo945/us-compliance-validator-mcp/releases/download/v2027.1-free-compliance-bundle/Top34-Free-2027-Compliance-CheatSheets-PDF-Bundle.zip) · [All 45 Free Checklists](https://gist.github.com/xiaomo945/1f9313d6413dcced0ee33b0f5e3bfce5)
- **Germany Jan 1, 2027 XRechnung 3.0 BR-DE-21/23 XML Linter Pack (Gumroad)**: [DP-46 Pack ($29)](https://9062378722276.gumroad.com/l/2027-germany-xrechnung-30-brde21-brde23-xml-linter-pack?utm_source=github_readme)
- **Official Microsoft VS Code Marketplace Extensions (#11 & #12 Live)**: [EU Data Act Cloud Switching & Zero-Egress Linter](https://marketplace.visualstudio.com/items?itemName=flyinghippo.eu-data-act-switching-linter) · [EU CRA SBOM & Art.14 ENISA Linter](https://marketplace.visualstudio.com/items?itemName=flyinghippo.eu-cra-sbom-art14-linter)
