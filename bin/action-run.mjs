#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const API_BASE = process.env.EINVOICE_API_BASE || 'https://b2b-einvoice-compliance-api.f76560453.workers.dev';
const mode = (process.env.INPUT_VALIDATOR || process.argv[2] || 'peppol-en16931').trim().toLowerCase();
const filePath = (process.env.INPUT_FILE_PATH || process.argv[3] || '').trim();
const targetUrl = (process.env.INPUT_TARGET_URL || '').trim();
const failOnError = String(process.env.INPUT_FAIL_ON_ERROR ?? 'true').toLowerCase() !== 'false';
const apiKey = (process.env.INPUT_CREEM_LICENSE_KEY || process.env.CREEM_LICENSE_KEY || '').trim();

const ENDPOINTS = {
  'peppol-en16931': '/v1/validate/peppol-en16931',
  'eu-cbam-xml': '/v1/validate/eu-cbam-xml',
  'nacha-ach': '/v1/validate/nacha-ach',
  'sec-gpc': '/v1/validate/sec-gpc',
};

if (!ENDPOINTS[mode]) {
  console.error(`Unsupported validator "${mode}". Supported: ${Object.keys(ENDPOINTS).join(', ')}`);
  process.exit(1);
}

let payload;
if (mode === 'sec-gpc') {
  if (!targetUrl && !filePath) {
    console.error('Provide target-url or file-path (JSON) for sec-gpc validator.');
    process.exit(1);
  }
  payload = targetUrl ? { url: targetUrl } : JSON.parse(fs.readFileSync(path.resolve(filePath), 'utf8'));
} else {
  if (!filePath || !fs.existsSync(path.resolve(filePath))) {
    console.error(`Input file not found: "${filePath || '(empty)'}"`);
    process.exit(1);
  }
  const raw = fs.readFileSync(path.resolve(filePath), 'utf8');
  if (mode === 'peppol-en16931') payload = { invoiceXml: raw };
  else if (mode === 'eu-cbam-xml') payload = raw.trim().startsWith('{') ? JSON.parse(raw) : { cbamXml: raw };
  else if (mode === 'nacha-ach') payload = { achText: raw };
}

const headers = {
  'Content-Type': 'application/json',
  ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
};

const res = await fetch(`${API_BASE}${ENDPOINTS[mode]}`, {
  method: 'POST',
  headers,
  body: JSON.stringify(payload),
});

const data = await res.json();
const findingsCount = Array.isArray(data.findings) ? data.findings.length : 0;

if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(
    process.env.GITHUB_OUTPUT,
    `valid=${Boolean(data.valid)}\nfindings_count=${findingsCount}\nhttp_status=${res.status}\n`,
  );
}

console.log(JSON.stringify({ validator: mode, httpStatus: res.status, planTier: res.headers.get('x-plan-tier'), ...data }, null, 2));
console.log('');
console.log('------------------------------------------------------------------');
console.log('Need 10,000 to 250,000 CI validations/mo? (Starter $49/mo | Growth $149/mo | Scale $299/mo, Cancel Anytime)');
console.log('  Direct Creem Checkout : https://www.creem.io/product/prod_7O6FEwgIIW0GwdAYcWuif2');
console.log('  Instant Key Activation: https://b2b-einvoice-compliance-api.f76560453.workers.dev/claim');
console.log('------------------------------------------------------------------');

if (res.status === 429 || res.status === 401 || res.status >= 500) {
  process.exit(1);
}
if (!data.valid && failOnError) {
  process.exit(1);
}
