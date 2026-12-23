// 3-Line Quickstart (Node 18+, zero dependencies)
// Free Sandbox: 20 calls/day without an API key.
// Production (save 25% vs marketplaces): set process.env.CREEM_LICENSE_KEY

const API_BASE = 'https://b2b-einvoice-compliance-api.f76560453.workers.dev';
const headers = {
  'Content-Type': 'application/json',
  ...(process.env.CREEM_LICENSE_KEY ? { Authorization: `Bearer ${process.env.CREEM_LICENSE_KEY}` } : {}),
};

const sampleInvoiceXml = `<Invoice>
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
  <cbc:ID>INV-2026-001</cbc:ID>
  <cbc:IssueDate>2026-12-23</cbc:IssueDate>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>991-12345-67</cbc:BuyerReference>
  <cac:PayeeFinancialAccount><cbc:ID>DE89370400440532013000</cbc:ID></cac:PayeeFinancialAccount>
  <cac:LegalMonetaryTotal>
    <cbc:TaxExclusiveAmount>100.00</cbc:TaxExclusiveAmount>
    <cbc:TaxAmount>19.00</cbc:TaxAmount>
    <cbc:TaxInclusiveAmount>119.00</cbc:TaxInclusiveAmount>
  </cac:LegalMonetaryTotal>
</Invoice>`;

const res = await fetch(`${API_BASE}/v1/validate/peppol-en16931`, {
  method: 'POST',
  headers,
  body: JSON.stringify({ invoiceXml: sampleInvoiceXml }),
});

console.log('HTTP', res.status, 'Tier:', res.headers.get('x-plan-tier'), await res.json());
