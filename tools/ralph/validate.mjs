// tools/ralph/validate.mjs — run from the repo root: node tools/ralph/validate.mjs
// Verifies the mission's claims against the files. Exits 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (p) => fs.readFileSync(path.resolve(root, p), 'utf-8');
const exists = (p) => fs.existsSync(path.resolve(root, p));
const checks = [];
const add = (id, ok, detail) => checks.push({ id, ok, detail });

// 1. Ledger total, computed not typed.
let paid = 0;
const payments = [];
if (!exists('revenue/ledger.csv')) {
  add('ledger.exists', false, 'revenue/ledger.csv missing');
} else {
  const rows = read('revenue/ledger.csv').trim().split(/\r?\n/).slice(1).filter(Boolean);
  for (const row of rows) {
    const cells = row.split(',');
    const amount = Number.parseFloat(cells[4]);
    const status = (cells[5] || '').trim().toUpperCase();
    if (status === 'PAID' && Number.isFinite(amount)) {
      paid += amount;
      payments.push({ id: cells[1], amount, source: cells[2] });
    }
  }
  add('ledger.exists', true, `${rows.length} row(s)`);
}

// 2. MISSION.md must agree with the computed total.
const mission = exists('MISSION.md') ? read('MISSION.md') : '';
const claim = mission.match(/Paid so far: €([\d.]+)/);
add('mission.has_revenue_line', Boolean(claim), claim ? `says €${claim[1]}` : 'no "Paid so far" line');
if (claim) {
  const diff = Math.abs(Number.parseFloat(claim[1]) - paid);
  add('mission.matches_ledger', diff < 0.01, diff < 0.01 ? 'agrees' : `says €${claim[1]}, ledger says €${paid.toFixed(2)}`);
}

// 3. The services page: no self-described placeholders, canonical ladder present.
const services = exists('services/index.html') ? read('services/index.html') : '';
add('services.no_placeholder_heading', !/Indicative pricing \(placeholders\)/i.test(services), 'heading removed');
add('services.no_from_49', !/from €49/i.test(services), 'stale €49 entry gone');
const ladder = ['€29', '€79', '€99', '€199', '€399'].filter((p) => services.includes(p));
add('services.canonical_ladder', ladder.length === 5, `${ladder.length}/5 prices present: ${ladder.join(' ')}`);
add('services.preview_then_pay', /Preview first, then pay/i.test(services), 'risk reversal present');
add('services.meta_clean', !/pricing placeholders/i.test(services), 'title/social copy has no placeholder wording');

// 4. The sample kit exists and is client-ready.
const dir = path.resolve(root, 'samples/example-studio/deliverables');
const want = ['invoice-template.csv', 'proposal.md', 'contract.md', 'onboarding.md', 'budget-tracker.csv', 'delivery-notes.md'];
const present = want.filter((f) => fs.existsSync(path.join(dir, f)));
add('samples.complete', present.length === want.length, `${present.length}/${want.length} files`);
if (present.length) {
  const joined = present.map((f) => fs.readFileSync(path.join(dir, f), 'utf-8')).join('\n');
  const leftovers = ['Your Business', 'Acme Corp', 'you@example.com', '[Your'].filter((s) => joined.includes(s));
  add('samples.no_placeholders', leftovers.length === 0, leftovers.length ? `left: ${leftovers.join(', ')}` : 'clean');
  add('samples.branded', joined.includes('Lumen Studio'), 'client name present');
}

// 5. No invented proof in the two pages that sell.
const publicText = [exists('index.html') ? read('index.html') : '', services].join('\n');
const forbidden = [
  [/best[- ]selling/i, 'best-selling'],
  [/5[- ]star|five[- ]star/i, '5-star'],
  [/thousands of (customers|users|freelancers|clients)/i, 'thousands of'],
  [/trusted by \d/i, 'trusted by N'],
  [/as seen (in|on)\b/i, 'as seen in'],
  [/rated \d(\.\d)?\/5/i, 'rated N/5'],
];
const hits = forbidden.filter(([re]) => re.test(publicText)).map(([, label]) => label);
add('copy.no_invented_proof', hits.length === 0, hits.length ? `found: ${hits.join(', ')}` : 'clean');

// 6. Plan covers every remaining day and has kill rules.
const plan = exists('docs/14-day-plan.md') ? read('docs/14-day-plan.md') : '';
const days = ['Wed 9', 'Thu 10', 'Fri 11', 'Sat 12', 'Sun 13', 'Mon 14', 'Tue 15', 'Wed 16', 'Thu 17', 'Fri 18', 'Sat 19', 'Sun 20', 'Mon 21'];
const missingDays = days.filter((d) => !plan.includes(d));
add('plan.all_days', missingDays.length === 0, missingDays.length ? `missing: ${missingDays.join(', ')}` : 'all 13 days');
add('plan.kill_rules', /Kill rules/i.test(plan), 'numeric kill rules present');

// 7. Outreach pack has scripts and the 30-slot log.
const outreach = exists('outreach/warm-30.md') ? read('outreach/warm-30.md') : '';
add('outreach.scripts', ['Past client', 'Peer freelancer', 'Agency or studio owner', 'Local business owner'].every((s) => outreach.includes(s)), 'four scripts');
const logRows = (outreach.match(/^\| \d+ \|/gm) || []).length;
add('outreach.log_table', logRows >= 30, `${logRows}/30 rows`);

// 8. Stories report their own status; flip a criterion only after its check passes.
const stories = JSON.parse(read('tools/ralph/stories.json'));
const failedAc = stories.stories.flatMap((s) => s.acceptanceCriteria.filter((ac) => !ac.passes).map((ac) => ac.id));
add('stories.all_ac_pass', failedAc.length === 0, failedAc.length ? `open: ${failedAc.join(', ')}` : 'all pass');

const failures = checks.filter((c) => !c.ok);
const result = {
  status: failures.length ? 'VALIDATION FAILED' : 'VALIDATION PASSED',
  paid_eur: Number(paid.toFixed(2)),
  target_eur: 460,
  payments,
  checks,
  failures: failures.map((f) => `${f.id}: ${f.detail}`),
};
console.log(JSON.stringify(result, null, 2));
process.exit(failures.length ? 1 : 0);
