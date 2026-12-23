"""Zero-dependency Python 3 quickstart for B2B E-Invoice & Compliance Validation API."""

import json
import os
import urllib.error
import urllib.request

API_BASE = "https://b2b-einvoice-compliance-api.f76560453.workers.dev"

payload = {
    "reportingYear": 2027,
    "cbamXml": "<CBAMReport><DeclarantEORI>DE1234567890</DeclarantEORI><BaseSpecificEmbeddedEmissions>1.85</BaseSpecificEmbeddedEmissions></CBAMReport>",
    "goodsItems": [{"cnCode": "72081000", "netMassTonnes": 60, "hasPrecursors": False}],
}

headers = {"Content-Type": "application/json"}
if os.getenv("CREEM_LICENSE_KEY"):
    headers["Authorization"] = f"Bearer {os.environ['CREEM_LICENSE_KEY']}"

req = urllib.request.Request(
    f"{API_BASE}/v1/validate/eu-cbam-xml",
    data=json.dumps(payload).encode("utf-8"),
    headers=headers,
    method="POST",
)

try:
    with urllib.request.urlopen(req, timeout=10) as resp:
        print("HTTP", resp.status, json.loads(resp.read().decode("utf-8")))
except urllib.error.HTTPError as err:
    print("HTTP", err.code, json.loads(err.read().decode("utf-8")))
