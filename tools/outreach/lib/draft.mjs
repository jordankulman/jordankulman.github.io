// Drafts. No model call: hand-written angles that use only facts from
// config.json (prices and URLs that exist on the site). Replies are public
// comments; cold drafts are first emails; lead drafts answer a captured request.

const CLAIM_PATTERNS = [
  /\bbest[- ]selling\b/i,
  /\b\d[- ]?star\b/i,
  /\brated\s+\d/i,
  /\bcustomers? (love|say)\b/i,
  /\b\d{2,}% (off|discount)\b/i,
  /\blimited[- ]time\b/i,
  /\bguarantee[ds]?\b/i,
  /\bthousands of\b/i,
];

const REPLY = {
  "free-pack": (c) =>
    `Hey — three things worth adding to whatever you use: payment terms in days rather than "on receipt", a PO/reference line, and bank details on the document itself. I keep editable invoice/proposal/contract templates (CSV + Markdown, no subscription); there is a free 3-template starter pack here so you can check the format first: ${c.links.free} (${c.disclosure}, happy to answer questions).`,

  branded: (c) =>
    `Hey — if the blocker is editing rather than finding a file, I can brand existing invoice/proposal/contract templates with your business name, logo, colours and contact details: ${c.prices.customization} for one template, ${c.prices.brandedSetup} for up to five, one revision each, delivered by email. Scope, price and timeline are confirmed in writing before anything starts: ${c.links.services} (${c.disclosure}.)`,

  "white-label": (c) =>
    `Hey — if you deliver templates to clients, hand-rebranding is the slow part. I license all 25 templates rebranded for one business, usable in deliverables for up to 25 end clients, one revision, ${c.prices.whiteLabel} one-time (not a subscription): ${c.links.whiteLabel} (${c.disclosure}.)`,

  "care-plan": (c) =>
    `Hey — if the real problem is keeping the files current, I run a care plan at ${c.prices.carePlan}: one template update or new template per month plus email support, cancel any time, terms confirmed in writing before billing: ${c.links.carePlan} (${c.disclosure}.)`,
};

const COLD = {
  "white-label": (c, subject) => ({
    subject: `White-label template pack for ${subject}`,
    body: `Hi — I saw ${subject} and thought this might save you hand-rebranding work. I license 25 editable business templates (invoice, proposal, contract, onboarding, SOP, trackers) rebranded for one business, usable in your deliverables for up to 25 end clients, one revision, ${c.prices.whiteLabel} one-time — no subscription. Terms in full: ${c.links.whiteLabel}. If the €99 single-user bundle fits better, that is here: ${c.links.offers}. I run the store, so reply with questions or ignore this if it is not relevant.`,
  }),
  branded: (c, subject) => ({
    subject: `Branded invoice/proposal templates for ${subject}`,
    body: `Hi — if you would rather not edit template files yourself, I brand existing invoice/proposal/contract templates with your name, logo, colours and contact details: ${c.prices.customization} for one, ${c.prices.brandedSetup} for up to five, one revision, delivered by email. Scope and timeline confirmed in writing before anything starts: ${c.links.services}. I run the store — reply if you want the file list.`,
  }),
  "free-pack": (c, subject) => ({
    subject: `Editable templates for ${subject}`,
    body: `Hi — I keep a small store of editable business templates (invoice, proposal, contract, onboarding, SOP, trackers) in CSV and Markdown, no subscription. Singles are ${c.prices.single} and the 25-template bundle is ${c.prices.bundle}. There is a free 3-template starter pack so you can check the format before buying: ${c.links.free}. I run the store — happy to answer questions, and no follow-up if it is not useful.`,
  }),
  "care-plan": (c, subject) => ({
    subject: `Template upkeep for ${subject}`,
    body: `Hi — if you already use business templates and the problem is keeping them current, I run a care plan at ${c.prices.carePlan}: one template update or new template per month plus email support, cancel any time. Terms confirmed in writing before billing: ${c.links.carePlan}. I run the store — reply if you want details.`,
  }),
};

function check(body, cfg) {
  const problems = [];
  for (const re of CLAIM_PATTERNS) if (re.test(body)) problems.push(`unverifiable claim: ${re}`);
  const links = body.match(/https?:\/\/\S+/g) || [];
  if (links.length > 2) problems.push(`too many links (${links.length})`);
  if (!new RegExp(cfg.disclosure, "i").test(body)) problems.push("missing store disclosure");
  if (body.length > 800) problems.push(`too long (${body.length} chars)`);
  return problems;
}

export function draftReply(item, offer, cfg) {
  const make = REPLY[offer] || REPLY["free-pack"];
  const body = make(cfg).replace(/\s+/g, " ").trim();
  return { body, problems: check(body, cfg), offer };
}

export function draftCold(prospect, offer, cfg) {
  const make = COLD[offer] || COLD["free-pack"];
  const raw = make(cfg, prospect.name || "your business");
  const body = String(raw.body).replace(/\s+/g, " ").trim();
  return { subject: raw.subject, body, problems: check(body, cfg), offer };
}

// Answers a lead captured by the store's form. Only states what the form
// actually recorded: the requested template and the page it came from.
export function draftLead(lead, cfg) {
  const asked = lead.template || "the free starter pack";
  const body =
    `Hi — you asked for ${asked} on the store${lead.source ? ` (${lead.source})` : ""}. Here it is: ${cfg.links.free}. ` +
    `If it fits, singles are ${cfg.prices.single} and the full 25-template bundle is ${cfg.prices.bundle} (${cfg.prices.separateTotal} separately): ${cfg.links.offers}. ` +
    `Customization is ${cfg.prices.customization} for one template and ${cfg.prices.brandedSetup} for up to five: ${cfg.links.services}. ` +
    `${cfg.disclosure}; reply here with any questions.`;
  return { subject: `${asked} — as requested`, body, problems: check(body, cfg), offer: "lead-delivery" };
}

export function contextLine(item, cfg) {
  return `${item.community} · ${item.author || "unknown"} · ${(item.createdAt || "").slice(0, 10)} · ${cfg.brand}`;
}
