# Outreach desk

A local replacement for the Sellbird kit: it finds people who are already asking
for the templates the store sells, and drafts the reply. No subscription, no API
key, no model call — plain Node, standard library only.

```bash
node tools/outreach/outreach.mjs inbox --draft   # real leads from the store form
node tools/outreach/outreach.mjs import list.txt # first emails for URLs you supply
node tools/outreach/outreach.mjs scan            # public posts asking for templates
node tools/outreach/outreach.mjs loop --hours 8  # keep going while you sleep
```

Drafts land in `tools/outreach/outbox/` as Markdown with a **Paste this** block.
Nothing is sent by the tool: you paste, then record it.

## The four inputs

| Command | Where the prospects come from | What you get |
| --- | --- | --- |
| `inbox` | The store's own lead form (D1, via `GET /api/leads`) | A delivery reply with the right offer and prices |
| `import <file>` | Any list of URLs you collect (one per line, CSV also works) | Fit score, then a first email |
| `scan` | Hacker News comments and GitHub issues, keyless | Replies to people asking for templates |
| `reply <file>` | Text of any inbound message you paste into a file | An answer with the matching offer |

`scan` is the weakest input and the tool says so: Hacker News only has about one
mention of "invoice template" a month, GitHub issues are mostly code work (the
scorer rejects pull requests and feature requests), and Reddit blocks this
network. Treat `scan` as a free extra, and `import` as the main path — 10 URLs a
day from directories, job boards and agency lists is worth more than any scanner.

## What the scorer does

Every match shows its reasons, so a bad one is visible instead of trusted:

- `asked: "looking for"` — the ask appears in the first 400 characters
- `topic: invoice` — a concrete product keyword (invoice, proposal, contract,
  template, white-label, retainer)
- `first-person need` — "I need", "we're looking for", "my client wants"
- `question asked`, `under 48h old`
- `penalty: hiring` — job posts and similar are pushed down

A post needs an ask **and** a product keyword **and** the minimum score
(`scoring.minScore`, default 5). Code work in a GitHub repo is rejected outright.

## Draft rules

Drafts are hand-written per offer in `lib/draft.mjs` and are checked before they
are written: no unverifiable claim (best-selling, star ratings, "customers love",
percent-off, guarantees, "thousands of"), the store disclosure must be present,
at most two links, under 800 characters. Prices and URLs come from `config.json`
and exist on the site.

## Housekeeping

```bash
node tools/outreach/outreach.mjs stats
node tools/outreach/outreach.mjs list --status all
node tools/outreach/outreach.mjs show <id>
node tools/outreach/outreach.mjs draft <id>
node tools/outreach/outreach.mjs status <id> sent      # or skipped
node tools/outreach/outreach.mjs lead-status <id> handled
node tools/outreach/outreach.mjs export --out inbox.csv
```

`state.json` and `outbox/` are gitignored: lead emails and prospect names stay on
this machine and never reach the public repository.

## Sending rules

- One email per business, then stop unless they reply.
- Public replies only where self-promotion is allowed; check the community rules.
- Disclose that you run the store (every draft already does).
- Honour an opt-out on the spot, and delete the local record.
- No purchased lists and no scraped personal data: a URL you found publicly is
  fine, an email harvested from a directory is not.

That is the whole reason this tool is safe to leave running overnight: it finds
and drafts, it never sends.
