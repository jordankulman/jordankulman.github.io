import fs from 'node:fs';

const p = 'services/index.html';
let c = fs.readFileSync(p, 'utf8');
const EURO = String.fromCharCode(0x20ac);
const DASH = String.fromCharCode(0x2014);
const before = (c.match(/<form/g) || []).length;
const heading = '<h2 id="quote">Request the ' + EURO + '399 system ' + DASH + ' or a smaller set-up</h2>\n';

c = c.replace(/<h2>Inquiry form \(mailto\)<\/h2>[\s\S]*?No payment is taken here[^<]*<\/p>\r?\n/, heading);
c = c.replace('<h2>Request a quote (lead capture)</h2>', '');
c = c.replace(
  'Fill in the form and your request is saved and emailed to the owner. Required fields are marked. Nothing is charged automatically.',
  'Your request is saved and I reply within one business day. Nothing is charged automatically.'
);
fs.writeFileSync(p, c, 'utf8');
console.log(JSON.stringify({
  formsBefore: before,
  formsAfter: (c.match(/<form/g) || []).length,
  euroIntact: c.includes(EURO),
  heading: c.includes('id="quote"'),
  mailtoGone: !c.includes('Inquiry form (mailto)'),
}));
