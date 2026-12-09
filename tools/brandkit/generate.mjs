// tools/brandkit/generate.mjs — run from the repo root:
//   node tools/brandkit/generate.mjs briefs/example-studio.json samples/example-studio
// Turns a client brief into branded, client-ready files. No dependencies.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const briefPath = process.argv[2];
const outSlug = process.argv[3];

if (!briefPath || !outSlug) {
  console.error('usage: node tools/brandkit/generate.mjs <brief.json> <output-slug>');
  process.exit(2);
}

const brief = JSON.parse(fs.readFileSync(path.resolve(root, briefPath), 'utf-8'));
const outDir = path.resolve(root, 'samples', outSlug, 'deliverables');
fs.mkdirSync(outDir, { recursive: true });

const required = ['businessName', 'ownerName', 'ownerEmail', 'ownerAddress'];
const missing = required.filter((k) => !brief[k]);
if (missing.length) {
  console.error('brief is missing: ' + missing.join(', '));
  process.exit(2);
}

const clients = Array.isArray(brief.clients) && brief.clients.length ? brief.clients : [{
  name: brief.clientName || 'Sample Client',
  email: brief.clientEmail || 'client@example.com',
}];

// Placeholder map: the exact strings that appear in /products.
const replacements = {
  'Your Business Name': brief.businessName,
  'Your Business': brief.businessName,
  'Your Name/Company': brief.ownerName,
  'Your Name': brief.ownerName,
  'Your Email': brief.ownerEmail,
  'Your Address': brief.ownerAddress,
  'you@example.com': brief.ownerEmail,
  '456 Business Ave, City': brief.ownerAddress,
  '[Your Business Name]': brief.businessName,
  '[Your Name/Company]': brief.ownerName,
  '[Your Email]': brief.ownerEmail,
  '[Your Address]': brief.ownerAddress,
  '[Date]': new Date().toISOString().slice(0, 10),
};

const files = [
  ['invoice-template.csv', 'invoice-template.csv', 'csv'],
  ['freelance-proposal-template.md', 'proposal.md', 'md'],
  ['freelance-contract-template.md', 'contract.md', 'md'],
  ['client-onboarding-checklist.md', 'onboarding.md', 'md'],
  ['budget-tracker.csv', 'budget-tracker.csv', 'csv'],
];

const report = { outDir, written: [], missingTemplates: [], leftovers: [] };

for (const [source, target, kind] of files) {
  const from = path.resolve(root, 'products', source);
  if (!fs.existsSync(from)) { report.missingTemplates.push(source); continue; }
  let text = fs.readFileSync(from, 'utf-8');
  // Longest needle first, so 'Your Business Name' is not eaten by 'Your Business'.
  for (const [needle, value] of Object.entries(replacements).sort((a, b) => b[0].length - a[0].length)) {
    text = text.split(needle).join(value);
  }
  if (kind === 'csv') {
    // Point the first client row at a real client instead of the demo one.
    text = text.replace(/Acme Corp/g, clients[0].name).replace(/billing@acmecorp\.com/g, clients[0].email);
  }
  fs.writeFileSync(path.join(outDir, target), text);
  report.written.push(target);
  for (const [needle] of Object.entries(replacements).sort((a, b) => b[0].length - a[0].length)) {
    if (text.includes(needle)) report.leftovers.push(`${target}: ${needle}`);
  }
}

const notes = [
  `# Delivery notes — ${brief.businessName}`,
  '',
  `Prepared for: ${brief.ownerName} <${brief.ownerEmail}>`,
  `Address on documents: ${brief.ownerAddress}`,
  brief.taxId ? `Tax ID on documents: ${brief.taxId}` : null,
  brief.currency ? `Currency: ${brief.currency}` : null,
  brief.taxRate ? `Default tax rate: ${brief.taxRate}%` : null,
  brief.accent ? `Brand colour: ${brief.accent}` : null,
  brief.font ? `Brand font: ${brief.font}` : null,
  '',
  '## How to use',
  '1. Open the CSV files in Google Sheets (File > Import > Upload) or Excel.',
  '2. Replace the three sample invoice rows with your own, or delete them and start at row 2.',
  '3. Export an invoice to PDF from Sheets (File > Download > PDF) and send it with the contract.',
  '4. The Markdown files open in any text editor, Notion, Google Docs or Word.',
  '',
  '## What is sample data',
  'The invoice rows and the client named in the contract are examples. Nothing in these files is legal advice;',
  'the contract is a starting point and should be checked against your local rules before you send it.',
].filter(Boolean).join('\n');
fs.writeFileSync(path.join(outDir, 'delivery-notes.md'), notes);

console.log(JSON.stringify({
  ok: report.missingTemplates.length === 0 && report.leftovers.length === 0,
  ...report,
  files: [...report.written, 'delivery-notes.md'],
}, null, 2));
