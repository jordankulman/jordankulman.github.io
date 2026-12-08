#!/usr/bin/env node
// Outreach desk for the Digital Templates Store.
//
//   scan    find public posts where someone asks for templates (keyless sources)
//   inbox   pull real leads captured by the store's form and draft the reply
//   import  read a list of prospect URLs you supply and draft first emails
//   reply   draft an answer to any inbound message you paste in
//   loop    run inbox + scan + draft on a timer, overnight
//
// No API keys, no model calls, no subscriptions. State and drafts stay local
// (tools/outreach/state.json, tools/outreach/outbox/) and are gitignored.

import { readFileSync, writeFileSync, mkdirSync, existsSync, appendFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { scanSource, sourceNames, stripHTML } from "./lib/sources.mjs";
import { scoreItem, scoreProspect, pickOffer } from "./lib/score.mjs";
import { draftReply, draftCold, draftLead } from "./lib/draft.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const STATE = join(ROOT, "state.json");
const OUTBOX = join(ROOT, "outbox");
const CFG = JSON.parse(readFileSync(join(ROOT, "config.json"), "utf8"));

const args = process.argv.slice(2);
const cmd = args[0] || "help";
const positional = args.slice(1).filter((a) => !a.startsWith("--"));
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = args[i + 1];
  return v && !v.startsWith("--") ? v : true;
};
const num = (name, fallback) => {
  const n = Number(flag(name, fallback));
  return Number.isFinite(n) ? n : fallback;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = () => new Date().toISOString().slice(0, 10);
const mask = (email = "") => {
  const [user, domain = ""] = String(email).split("@");
  return `${user.slice(0, 3)}${"*".repeat(Math.max(2, user.length - 3))}@${domain}`;
};

function loadState() {
  if (!existsSync(STATE)) return { lastScan: null, items: {}, leads: {}, prospects: {} };
  try {
    const s = JSON.parse(readFileSync(STATE, "utf8"));
    return { lastScan: null, items: {}, leads: {}, prospects: {}, ...s };
  } catch {
    console.error("state.json unreadable; starting fresh (old file left in place as state.json.bak)");
    try { writeFileSync(STATE + ".bak", readFileSync(STATE)); } catch {}
    return { lastScan: null, items: {}, leads: {}, prospects: {} };
  }
}
const saveState = (s) => writeFileSync(STATE, JSON.stringify(s, null, 2));
function saveDraft(name, content) {
  mkdirSync(OUTBOX, { recursive: true });
  const p = join(OUTBOX, name);
  writeFileSync(p, content);
  return p;
}
function draftBlock(title, meta, body, extra = "") {
  return [`# ${title}`, "", ...meta.map((m) => `- ${m}`), "", "## Paste this", "", body, "", extra, ""].join("\n");
}

// ---------------------------------------------------------------- scan
async function scan({ quiet = false } = {}) {
  const days = num("days", CFG.limits.daysBack);
  const min = num("min", CFG.scoring.minScore);
  const state = loadState();
  const fresh = [];
  const errors = [];
  const enabled = Object.entries(CFG.sources).filter(([, v]) => v.enabled).map(([k]) => k);
  let githubDown = false;

  for (const query of CFG.queries) {
    for (const source of enabled) {
      if (!sourceNames.includes(source)) continue;
      if (source === "github" && githubDown) continue;
      try {
        const hits = await scanSource(source, query.q, {
          daysBack: days,
          perSourceHits: CFG.limits.perSourceHits,
          subreddits: CFG.sources.reddit.subreddits,
        });
        for (const item of hits) {
          const scored = scoreItem(item, CFG);
          if (!scored.qualifying || scored.score < min) continue;
          if (state.items[item.id]) {
            Object.assign(state.items[item.id], { score: scored.score, signals: scored.signals });
            continue;
          }
          state.items[item.id] = {
            ...item,
            score: scored.score,
            signals: scored.signals,
            offer: pickOffer(item, CFG, query.offer),
            matchedQuery: query.q,
            status: "new",
            foundAt: new Date().toISOString(),
          };
          fresh.push(state.items[item.id]);
        }
      } catch (err) {
        errors.push(`${source} "${query.q}": ${err.message}`);
        // Unauthenticated GitHub search allows 10 requests/minute. Stop hitting
        // it for this pass instead of burning the rest of the query list on 403s.
        if (source === "github" && /rate limit/i.test(err.message)) {
          githubDown = true;
          errors.push("github: rate limited, skipping its remaining queries this pass");
        }
      }
      await sleep(source === "github" ? 2200 : 500);
    }
  }

  state.lastScan = new Date().toISOString();
  state.lastScanSummary = { found: fresh.length, errors };
  saveState(state);

  if (!quiet) {
    console.log(`scan: ${CFG.queries.length} queries across ${enabled.join(", ")}`);
    if (fresh.length) {
      console.log(`\n${fresh.length} new qualifying post(s):\n`);
      for (const it of fresh.sort((a, b) => b.score - a.score)) {
        console.log(`  [${it.score}] ${it.offer.padEnd(11)} ${it.community} — ${it.title || it.text.slice(0, 70)}`);
        console.log(`       node tools/outreach/outreach.mjs show ${it.id}`);
      }
    } else {
      console.log("no new qualifying posts this pass.");
    }
    if (errors.length) {
      const blocked = errors.filter((e) => /blocked|403|404|unavailable/i.test(e));
      console.log(`\n${errors.length} request(s) skipped${blocked.length ? ` (${blocked.length} blocked by the source)` : ""}:`);
      for (const e of [...new Set(errors)].slice(0, 4)) console.log(`  - ${e}`);
    }
  }
  return fresh;
}

// ---------------------------------------------------------------- inbox
function leadsToken() {
  if (process.env.LEADS_TOKEN) return process.env.LEADS_TOKEN.trim();
  const p = join(ROOT, CFG.leads.tokenFile);
  if (existsSync(p)) return readFileSync(p, "utf8").trim();
  return null;
}
const isTest = (email = "") => CFG.leads.testEmailPatterns.some((p) => String(email).toLowerCase().includes(p));

async function inbox({ quiet = false, write = false } = {}) {
  const token = leadsToken();
  if (!token) {
    console.error("no leads token: set LEADS_TOKEN or keep .leads-token in the project root");
    return [];
  }
  const res = await fetch(CFG.leads.endpoint, {
    headers: { authorization: `Bearer ${token}`, accept: "application/json" },
    signal: AbortSignal.timeout(25000),
  });
  if (!res.ok) {
    console.error(`leads endpoint returned ${res.status}`);
    return [];
  }
  const data = await res.json();
  const state = loadState();
  const fresh = [];
  for (const lead of data.leads || []) {
    const key = String(lead.id);
    const existing = state.leads[key];
    const test = isTest(lead.email);
    if (existing) {
      if (test && existing.status !== "test") existing.status = "test";
      continue;
    }
    state.leads[key] = {
      id: lead.id,
      email: lead.email,
      template: lead.template,
      source: lead.source,
      createdAt: lead.created_at,
      status: test ? "test" : "new",
    };
    if (!test) fresh.push(state.leads[key]);
  }
  saveState(state);

  const real = Object.values(state.leads).filter((l) => l.status !== "test");
  if (!quiet) {
    console.log(`inbox: ${data.leads?.length ?? 0} lead(s) on the endpoint, ${real.length} real, ${fresh.length} new`);
    for (const l of fresh) console.log(`  + ${mask(l.email)} · ${l.template || "(no template)"} · ${l.source || ""}`);
    const counts = real.reduce((a, l) => ((a[l.template || "?"] = (a[l.template || "?"] || 0) + 1), a), {});
    if (real.length) console.log(`  by request: ${JSON.stringify(counts)}`);
  }
  if (write) {
    for (const l of fresh) {
      const d = draftLead(l, CFG);
      const path = saveDraft(`lead-${l.id}.md`, draftBlock(
        `Lead reply — ${l.template || "starter pack"}`,
        [`To: ${l.email}`, `Captured: ${l.createdAt}`, `Requested: ${l.template || "(none)"}`, `Page: ${l.source || "(none)"}`, `Subject: ${d.subject}`, d.problems.length ? `WARN: ${d.problems.join("; ")}` : "Checks: passed"],
        `Subject: ${d.subject}\n\n${d.body}`,
        `After sending: node tools/outreach/outreach.mjs lead-status ${l.id} handled`
      ));
      l.status = "drafted";
      l.draftedAt = new Date().toISOString();
      console.log(`  drafted lead ${l.id} -> ${path}`);
    }
    saveState(state);
  }
  return fresh;
}

// ---------------------------------------------------------------- import
const AGENCY = /\b(agency|agencies|studio|freelance|freelancer|consultant|consulting|we design|our clients|for clients|portfolio)\b/i;

function htmlText(html) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, ""])[1];
  const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) || [, ""])[1];
  const body = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
  return { title: stripHTML(title), description: stripHTML(desc), text: stripHTML(body).slice(0, 4000) };
}

async function importList(file, { quiet = false, write = true } = {}) {
  const raw = file && file !== "-" ? readFileSync(file, "utf8") : readFileSync(0, "utf8");
  const urls = [...new Set(
    raw.split(/\r?\n/).flatMap((line) => line.split(/[,\t]/)).map((s) => s.trim())
      .filter((s) => /^https?:\/\//i.test(s))
  )];
  if (!urls.length) return console.error("no URLs found in the input");

  const state = loadState();
  const fresh = [];
  for (const url of urls) {
    let key;
    try { key = `web-${new URL(url).hostname.replace(/^www\./, "")}`; } catch { continue; }
    if (state.prospects[key]) continue;
    try {
      const res = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0 (compatible; templates-store-outreach/1.0)", accept: "text/html" },
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const page = htmlText(await res.text());
      const scored = scoreProspect({ ...page, url }, CFG);
      if (scored.fit < 2) {
        console.log(`  ${url}: skipped (fit ${scored.fit}, does not look like an agency/freelancer)`);
        continue;
      }
      const shortName = (page.title || new URL(url).hostname)
        .split(/[|·—–:]|\s-\s/)[0].trim().slice(0, 48) || new URL(url).hostname;
      const prospect = {
        id: key,
        url,
        name: shortName,
        description: page.description,
        fit: scored.fit,
        signals: scored.signals,
        offer: scored.offer,
        status: "new",
        foundAt: new Date().toISOString(),
      };
      state.prospects[key] = prospect;
      fresh.push(prospect);
      if (write) {
        const d = draftCold(prospect, prospect.offer, CFG);
        const path = saveDraft(`cold-${key}.md`, draftBlock(
          `First email — ${prospect.name}`,
          [url, `Fit: ${prospect.fit} (${prospect.signals.join(", ")})`, `Offer: ${prospect.offer}`, d.problems.length ? `WARN: ${d.problems.join("; ")}` : "Checks: passed"],
          `Subject: ${d.subject}\n\n${d.body}`,
          `Send only if this business plausibly needs templates (one email, no follow-up unless they reply).\nThen: node tools/outreach/outreach.mjs prospect-status ${prospect.id} sent`
        ));
        console.log(`  ${url} -> fit ${prospect.fit} (${prospect.signals.join(", ")}) -> ${path}`);
      }
    } catch (err) {
      console.error(`  ${url}: ${err.message}`);
    }
    await sleep(800);
  }
  saveState(state);
  if (!quiet) console.log(`import: ${fresh.length} new prospect(s) from ${urls.length} URL(s)`);
  return fresh;
}

// ---------------------------------------------------------------- reply
function replyToText(file) {
  const text = readFileSync(file, "utf8");
  const offer = pickOffer({ title: "", text }, CFG, "free-pack");
  const d = draftReply({ title: text.slice(0, 80), text }, offer, CFG);
  const path = saveDraft(`reply-${today()}-${Date.now()}.md`, draftBlock(
    "Reply to inbound message",
    [`Source: ${file}`, `Offer: ${offer}`, d.problems.length ? `WARN: ${d.problems.join("; ")}` : "Checks: passed"],
    d.body
  ));
  console.log(`offer: ${offer}\ndraft: ${path}\n\n${d.body}`);
}

// ---------------------------------------------------------------- bookkeeping
function list(status = "new") {
  const s = loadState();
  const rows = Object.values(s.items)
    .filter((i) => status === "all" || i.status === status)
    .sort((a, b) => b.score - a.score)
    .slice(0, num("limit", 20));
  if (!rows.length) return console.log(`no ${status} posts. run: node tools/outreach/outreach.mjs scan`);
  for (const it of rows) {
    console.log(`${it.id}  [${it.score}] ${it.offer} · ${it.community} · ${it.status}`);
    console.log(`  ${it.title || it.text.slice(0, 90)}`);
    console.log(`  ${it.url}`);
  }
}

function show(id) {
  const it = loadState().items[id];
  if (!it) return console.error(`no item ${id}`);
  const d = draftReply(it, it.offer, CFG);
  console.log(`${it.title}\n${it.url}\n`);
  console.log(`${it.community} · ${it.author || "unknown"} · ${it.createdAt}`);
  console.log(`score ${it.score} (${it.signals.join(", ")}) · offer ${it.offer} · status ${it.status}\n`);
  console.log(it.text);
  console.log(`\n--- suggested reply (${d.body.length} chars) ---\n${d.body}`);
  if (d.problems.length) console.log(`\nWARN ${d.problems.join("; ")}`);
}

function draftMany(ids) {
  const s = loadState();
  const targets = ids.length
    ? ids.map((id) => s.items[id]).filter(Boolean)
    : Object.values(s.items).filter((i) => i.status === "new").sort((a, b) => b.score - a.score).slice(0, CFG.limits.dailyDraftCap);
  if (!targets.length) return console.log("nothing to draft. run scan first.");
  for (const it of targets) {
    const d = draftReply(it, it.offer, CFG);
    const path = saveDraft(`${today()}-${it.id}.md`, draftBlock(
      `Reply draft — ${it.community}`,
      [`${it.url}`, `Why: ${it.signals.join(", ")}`, `Offer: ${it.offer}`, d.problems.length ? `WARN: ${d.problems.join("; ")}` : "Checks: passed (disclosure, links, no unverifiable claims)"],
      d.body,
      `After posting: node tools/outreach/outreach.mjs status ${it.id} sent`
    ));
    it.status = "drafted";
    it.draftedAt = new Date().toISOString();
    console.log(`drafted ${it.id} -> ${path}`);
  }
  saveState(s);
}

function setStatus(kind, id, value) {
  const s = loadState();
  const bucket = kind === "lead" ? s.leads : kind === "prospect" ? s.prospects : s.items;
  if (!bucket[id]) return console.error(`no ${kind} ${id}`);
  bucket[id].status = value;
  bucket[id].statusAt = new Date().toISOString();
  saveState(s);
  console.log(`${kind} ${id} -> ${value}`);
}

function stats() {
  const s = loadState();
  const items = Object.values(s.items);
  const realLeads = Object.values(s.leads).filter((l) => l.status !== "test");
  const group = (arr, k) => arr.reduce((a, i) => ((a[i[k]] = (a[i[k]] || 0) + 1), a), {});
  console.log(`last scan: ${s.lastScan || "never"}`);
  console.log(`posts: ${items.length} ${JSON.stringify(group(items, "status"))}`);
  console.log(`posts by offer: ${JSON.stringify(group(items, "offer"))}`);
  console.log(`leads: ${realLeads.length} real ${JSON.stringify(group(realLeads, "status"))}`);
  console.log(`prospects: ${Object.keys(s.prospects).length} ${JSON.stringify(group(Object.values(s.prospects), "status"))}`);
}

function exportCSV() {
  const s = loadState();
  const out = flag("out", join(OUTBOX, `leads-${today()}.csv`));
  const rows = [["kind", "id", "where", "title", "url_or_email", "score", "offer", "status", "created"]];
  for (const i of Object.values(s.items)) rows.push(["post", i.id, i.community, i.title, i.url, i.score, i.offer, i.status, i.createdAt]);
  for (const l of Object.values(s.leads)) rows.push(["lead", l.id, l.template, l.template, l.email, "", "lead-delivery", l.status, l.createdAt]);
  for (const p of Object.values(s.prospects)) rows.push(["prospect", p.id, p.url, p.name, p.url, p.fit, p.offer, p.status, p.foundAt]);
  mkdirSync(OUTBOX, { recursive: true });
  writeFileSync(out, rows.map((r) => r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n"));
  console.log(`wrote ${rows.length - 1} row(s) -> ${out}`);
}

// ---------------------------------------------------------------- loop
async function loop() {
  const every = num("every", 60);
  const hours = num("hours", 8);
  const until = Date.now() + hours * 3600e3;
  mkdirSync(OUTBOX, { recursive: true });
  const logPath = join(OUTBOX, "loop.log");
  const log = (m) => {
    const line = `[${new Date().toISOString()}] ${m}`;
    console.log(line);
    appendFileSync(logPath, line + "\n");
  };
  log(`loop start: every ${every} min for ${hours}h — Ctrl+C stops it`);
  let pass = 0;
  while (Date.now() < until) {
    pass++;
    try {
      const newLeads = await inbox({ quiet: true, write: true });
      log(`pass ${pass}: ${newLeads.length} new lead(s) drafted`);
    } catch (err) {
      log(`pass ${pass}: inbox failed (${err.message})`);
    }
    try {
      const fresh = await scan({ quiet: true });
      log(`pass ${pass}: scan found ${fresh.length} new post(s)`);
      if (fresh.length) {
        draftMany(fresh.map((f) => f.id));
        saveDraft(`digest-${today()}.md`, [
          `# Outreach digest — ${today()} ${new Date().toISOString().slice(11, 16)} UTC`,
          "",
          `${fresh.length} new post(s). Reply files are in this folder.`,
          "",
          ...fresh.map((f) => `- [${f.score}] ${f.community} — ${f.title || f.text.slice(0, 60)}\n  ${f.url}`),
          "",
        ].join("\n"));
      }
    } catch (err) {
      log(`pass ${pass}: scan failed (${err.message})`);
    }
    const remaining = until - Date.now();
    if (remaining <= 0) break;
    await sleep(Math.min(every * 60e3, remaining));
  }
  log("loop finished");
}

function help() {
  console.log(`outreach — a local, subscription-free outreach desk for ${CFG.brand}

  inbox [--draft]                 real leads from the store form; --draft writes replies
  lead-status <id> handled|new    record a lead as answered
  scan [--days 14] [--min 5]      public posts asking for templates (HN, GitHub)
  draft [<id> ...]                write paste-ready replies for scanned posts
  import <file|->                 one URL per line (your own prospect list) -> first emails
  prospect-status <id> sent|skip
  reply <file>                    draft an answer to any inbound message text
  show <id> | list [--status all] | stats | export
  loop [--every 60] [--hours 8]   inbox + scan + draft on a timer, unattended

Sources: ${sourceNames.join(", ")} — all keyless. Reddit blocks this network, so it is off.
State and drafts are local and gitignored: tools/outreach/state.json, tools/outreach/outbox/`);
}

switch (cmd) {
  case "inbox": await inbox({ write: Boolean(flag("draft", false)) }); break;
  case "lead-status": setStatus("lead", positional[0], positional[1] || "handled"); break;
  case "scan": await scan(); break;
  case "list": list(typeof flag("status", "new") === "string" ? flag("status", "new") : "new"); break;
  case "show": show(positional[0]); break;
  case "draft": draftMany(positional); break;
  case "import": await importList(positional[0]); break;
  case "prospect-status": setStatus("prospect", positional[0], positional[1] || "sent"); break;
  case "reply": positional[0] ? replyToText(positional[0]) : console.error("usage: reply <file>"); break;
  case "status": setStatus("post", positional[0], positional[1] || "sent"); break;
  case "export": exportCSV(); break;
  case "stats": stats(); break;
  case "loop": await loop(); break;
  default: help();
}
