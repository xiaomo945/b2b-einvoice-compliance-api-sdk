import json
import urllib.error
import urllib.request

# Anonymous negative test. Never substitute customer data.
payload = {"invoiceXml": '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2"><cbc:ID>DEMO-001</cbc:ID></Invoice>'}
req = urllib.request.Request(
    'https://einvoice-api.tryouraitools.com/v1/validate/peppol-en16931',
    data=json.dumps(payload).encode(),
    headers={"Content-Type": "application/json"},
)
try:
    response = urllib.request.urlopen(req, timeout=12)
except urllib.error.HTTPError as err:
    response = err
with response:
    print("HTTP", response.status, response.read().decode(errors="replace"))
    if response.status != 422:
        raise SystemExit("Expected HTTP 422. Check service health and sandbox quota.")
