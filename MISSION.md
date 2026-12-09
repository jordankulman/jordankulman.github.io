# Mission control — $500 in twelve days

Updated 2026-12-09. Deadline **2026-12-21**. Owner: you. Operator: me (research, build, copy — no sending, no payments).

Paid so far: €0.00

## Where this actually stands

| Item | State | Evidence |
| --- | --- | --- |
| Storefront | Live, 68 pages, HTTP 200 | checked `/`, `/offers/`, `/free/`, `/services/` |
| Checkout | Live Gumroad store, 6 products | `medinaskat.gumroad.com/l/template-bundle-access` |
| Sales | **0** | Gumroad shows no sales; no payment references anywhere |
| Leads | **0 real** (31 rows, all `@example.com`) | `GET /api/leads` |
| Traffic | **0 real** (5 pageviews, all our own tests) | `GET /api/views` |
| Organic search | not indexed for the domain | `site:` query returns nothing |
| Assets | 25 templates, 6 products, 68 pages, 20+ docs | — |
| Outbound | 2 drafts to ueno.co and instrument.com, never sent | `tools/outreach/outbox/` |

The store is built. Nothing has been sold because nothing has been shown to a buyer. Every page
added from here has an expected value near zero until that changes.

## The arithmetic

| Path | Price | Sales needed | Who can buy today |
| --- | --- | --- | --- |
| Done-for-you admin system | €399 | 2 | anyone you can reach personally |
| White-label licence | €199 | 3 | small studios and agencies |
| Complete bundle | €99 | 5 | freelancers who already want templates |
| Single template | €9–15 | 33–55 | cold traffic you do not have |

Two €399 sales is the shortest honest route. That is why the service exists.

## What I built for that

- `services/index.html` — one clear ladder (€29 / €79 / €99 / €199 / €399) and **preview first, then pay** on the €399 system. The old page advertised "from €49" beside a €29 product and called its own prices placeholders.
- `tools/brandkit/generate.mjs` — turns a client brief into branded invoice, proposal, contract, onboarding and budget files in seconds. Delivery is the promise; this makes it true.
- `samples/example-studio/deliverables/` — a finished sample set you can attach to any message.
- `outreach/warm-30.md` — four scripts, one follow-up, objection answers, 30-slot log.
- `docs/14-day-plan.md` — daily quotas and numeric kill rules.
- `revenue/ledger.csv`, `revenue/pipeline.csv` — money is only ever counted here, with a reference.

## What only you can do (today, 45 minutes)

1. **10 warm messages.** Contacts 1–10 in `outreach/warm-30.md`. This is the highest-EV action available and it costs nothing.
2. **Check the Gumroad product actually contains the files.** If a buyer pays and finds no download, that is a refund and a chargeback, not revenue.
3. **Confirm payouts are connected** on Gumroad, or say now that payment is PayPal-only so the copy matches.

## Honest odds

Reaching €500 by 21 December from zero traffic: **roughly 1 in 4**, and most of that probability sits
in the warm list and two or three agency conversations — not in the store. If the warm list is not
worked, the probability falls under 1 in 20. I would rather write that here than discover it on the 21st.

## Rules I hold myself to

- No invented sales, reviews, ratings, scarcity or "as seen in".
- No money in this file that is not in `revenue/ledger.csv` with a payment reference.
- No work outside this folder. No accounts created, no messages sent on your behalf.
