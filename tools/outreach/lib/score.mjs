// Intent scoring. Deterministic and explainable: every point has a reason
// string that is shown to the owner, so a match can be judged, not trusted.

const lower = (s) => String(s || "").toLowerCase();

// "I need", "we're looking for", "my client wants" — a first-person need, the
// thing that separates a buyer from someone discussing the topic.
const PERSONAL_NEED =
  /\b(i|we|my|our|me)\b[^.!?]{0,45}\b(need|needs|looking for|want|wants|struggling|can'?t find|can'?t figure|searching for|stuck on)\b/;

// Code work in a GitHub repo is not a buyer.
const CODE_WORK = /^(feat|fix|chore|docs|refactor|test|build|ci|style|perf)(\(|:|\s)/i;
const CODE_BODY = /\b(pull request|merge request|regression|unit test|typescript error|stack ?trace)\b/i;

export function scoreItem(item, cfg) {
  const text = lower(`${item.title} ${item.text}`);
  const signals = [];
  let score = 0;

  if (CODE_WORK.test(String(item.title || "").trim()) || CODE_BODY.test(text)) {
    return { score: -99, signals: ["code work, not a buyer"], qualifying: false };
  }

  // The ask has to be in the opening of the post: a long issue body that says
  // "recommend" once in paragraph six is not a request for a template.
  const lead = text.slice(0, 400);
  const intent = cfg.intentPhrases.find((p) => lead.includes(p));
  if (intent) {
    score += cfg.scoring.intent;
    signals.push(`asked: "${intent}"`);
  }

  const product = cfg.productKeywords.find((k) => text.includes(k));
  if (product) {
    score += cfg.scoring.product;
    signals.push(`topic: ${product}`);
  }

  if (PERSONAL_NEED.test(text)) {
    score += cfg.scoring.personalNeed;
    signals.push("first-person need");
  }

  if (/\?/.test(text)) {
    score += cfg.scoring.question;
    signals.push("question asked");
  }

  const age = Date.now() - new Date(item.createdAt).getTime();
  if (Number.isFinite(age) && age >= 0 && age < 48 * 3600e3) {
    score += cfg.scoring.fresh48h;
    signals.push("under 48h old");
  }

  const negative = cfg.negativeKeywords.find((k) => text.includes(k));
  if (negative) {
    score -= 2;
    signals.push(`penalty: ${negative}`);
  }

  // A reply needs an intent signal and a product signal; a topic mention alone
  // is noise (people discussing invoicing software, not asking for a template).
  const requested = Boolean(intent || PERSONAL_NEED.test(text));
  const qualifying = Boolean(requested && product) && score >= cfg.scoring.minScore;

  return { score, signals, qualifying, intent, product };
}

// Prospect fit for a URL the owner supplies. A business site will never say
// "looking for a template", so this scores how likely they are to need one.
const AGENCY_SIGNAL = /\b(agency|agencies|studio|freelance|freelancer|consultant|consulting|design partner|creative team)\b/;
const CLIENT_WORK = /\b(our clients|for clients|client work|deliverables|case stud(y|ies)|portfolio)\b/;
const ADMIN_WORK = /\b(invoice|invoicing|proposal|proposals|contract|contracts|onboarding|quote)\b/;
const BRANDING = /\b(branding|brand identity|logo|visual identity)\b/;

export function scoreProspect(page, cfg) {
  const text = lower(`${page.title} ${page.description} ${page.text}`);
  const signals = [];
  let fit = 0;

  if (AGENCY_SIGNAL.test(text)) { fit += 2; signals.push("agency/freelancer"); }
  if (CLIENT_WORK.test(text)) { fit += 1; signals.push("works for clients"); }
  if (ADMIN_WORK.test(text)) { fit += 1; signals.push("uses invoices/proposals/contracts"); }
  if (BRANDING.test(text)) { fit += 1; signals.push("does branding work"); }

  let offer = "free-pack";
  if (AGENCY_SIGNAL.test(text)) offer = "white-label";
  if (BRANDING.test(text) && !AGENCY_SIGNAL.test(text)) offer = "branded";

  return { fit, signals, offer };
}

export function pickOffer(item, cfg, queryOffer) {
  const text = lower(`${item.title} ${item.text}`);
  if (/\b(white[- ]label|reseller|agency|agencies|studio|rebrand|rebranded|resell|clients' clients)\b/.test(text)) return "white-label";
  if (/\b(branded|branding|with my logo|our logo|our brand)\b/.test(text)) return "branded";
  if (/\b(update|updates|maintain|maintenance|outdated|broken)\b/.test(text)) return "care-plan";
  return queryOffer || "free-pack";
}
