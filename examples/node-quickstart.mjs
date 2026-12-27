// Anonymous negative test. Never substitute customer data.
const invoiceXml = '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"><cbc:ID>DEMO-001</cbc:ID></Invoice>';
const response = await fetch('https://einvoice-api.tryouraitools.com/v1/validate/peppol-en16931', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ invoiceXml }),
  signal: AbortSignal.timeout(12000),
});
console.log('HTTP', response.status, await response.text());
if (response.status !== 422) {
  console.error('Expected HTTP 422. Check service health and sandbox quota.');
  process.exitCode = 1;
}
