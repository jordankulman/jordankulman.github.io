# Paste-ready posts (UTM-tagged)

Copy and paste as-is. Every link carries UTM tags so you can count which channel sent traffic via the worker's `/api/views` (or the leads `source` column when someone submits the form).

- r/freelance free-pack link: `https://digital-templates-store.sitey.my/free/?utm_source=reddit_freelance&utm_medium=community&utm_campaign=free_starter_pack`
- Indie Hackers free-pack link: `https://digital-templates-store.sitey.my/free/?utm_source=indiehackers&utm_medium=community&utm_campaign=free_starter_pack`
- Facebook (freelancers) free-pack link: `https://digital-templates-store.sitey.my/free/?utm_source=facebook_freelancers&utm_medium=community&utm_campaign=free_starter_pack`
- Facebook (small business) free-pack link: `https://digital-templates-store.sitey.my/free/?utm_source=facebook_smallbiz&utm_medium=community&utm_campaign=free_starter_pack`

Bundle link (use only when asked): `https://digital-templates-store.sitey.my/bundle/?utm_source=<source>&utm_medium=community&utm_campaign=bundle`

Prices cited below are the existing catalog prices (invoice €9, monthly budget tracker €12, proposal €12, full 25-template bundle €99, €299 bought separately, white-label €199, done-for-you €29/€79). No sales, ratings or testimonials are claimed.

---

## 1. Reddit — r/freelance (text post)

Title: `How I stopped losing invoices: the 9 fields I keep on every freelance invoice (free starter pack inside)`

Body:

```
After losing track of two invoices in one month I wrote down the fields that actually matter. Sharing in case it helps someone else.

My invoice checklist:
1. Invoice number in YYYY-NN format (never reuse, never skip)
2. Issue date + due date in days (Net 14, not "on receipt")
3. Client name + billing address + PO/reference line
4. Line items: description, qty, rate, subtotal
5. Tax line (rate + amount, separate from subtotal)
6. Discount line (if any, shown explicitly)
7. Total in the client's currency
8. Payment terms + late-fee line
9. Bank details + IBAN on the invoice itself

I keep this as a Google Sheets CSV so I can duplicate the tab per client and export to PDF. I also keep a monthly budget tracker and a proposal template in the same format.

I run a small store of editable templates (CSV + Markdown, no subscription). The invoice template is €9, the monthly budget tracker is €12, the proposal template is €12, and the full 25-template bundle is €99 (€299 if bought one at a time). No subscription, no upsell required to use the files.

If you want to check the format before buying anything, here is a free 3-template starter pack (invoice, budget tracker, proposal): https://digital-templates-store.sitey.my/free/?utm_source=reddit_freelance&utm_medium=community&utm_campaign=free_starter_pack

Happy to answer questions about the format or the workflow. I am the store owner, disclosing that up front. Not affiliated with any invoicing SaaS.
```

Rules: check r/freelance self-promo rules first; one post per week max; reply to comments within 24h.

---

## 2. Indie Hackers — Show IH post

Title: `Show IH: a small store of editable business templates (CSV/Markdown) — €99 bundle, €299 separately, done-for-you branding`

Body:

```
I built a small store of editable business templates for freelancers and small agencies. Formats are CSV (Excel/Sheets/Numbers) and Markdown (any editor, Notion, Obsidian). No subscription, no upsell required to use the files.

What is in it:
- 25 templates: invoice, budget tracker, proposal, contract, content calendar, SEO audit, SOP, KPI dashboard, and more.
- Invoice €9, most single templates €7–€15.
- Full 25-template bundle €99 (€299 bought one at a time).
- White-label license €199 (rebrand all 25 for one business, up to 25 end clients).
- Done-for-you branding: €29 for one template, €79 for up to five, delivered by email, one revision.

Why I built it: I kept rebuilding the same invoice/proposal/contract files for each client and wanted them in a format that opens anywhere without a SaaS account.

Free starter pack (3 templates, no card, no signup wall, direct downloads): https://digital-templates-store.sitey.my/free/?utm_source=indiehackers&utm_medium=community&utm_campaign=free_starter_pack

Feedback welcome on pricing and positioning. I run the store; no sales or testimonials to cite yet — this is an early-stage project and I am posting to learn, not to claim traction.
```

---

## 3. Facebook group — freelancers (short post)

```
Freelancers: if you need editable invoice / proposal / contract templates (CSV + Markdown, opens in Excel, Google Sheets, Notion or any text editor — no subscription), I keep a small store.

Free 3-template starter pack to check the format first (invoice, monthly budget tracker, proposal — direct downloads, no card): https://digital-templates-store.sitey.my/free/?utm_source=facebook_freelancers&utm_medium=community&utm_campaign=free_starter_pack

Paid options if useful: invoice template €9, full 25-template bundle €99 (€299 separately), done-for-you branding €29/€79, white-label €199. I run the store and am happy to answer questions. No fake reviews or sales claims — just the files.
```

---

## 4. Facebook group — small business owners (short post)

```
Small business owners: I put together a free starter pack of three editable templates — invoice, monthly budget tracker and proposal — in CSV and Markdown (opens in Excel, Google Sheets, LibreOffice, Numbers, Notion, Obsidian; no subscription).

Direct downloads, no card, no signup wall: https://digital-templates-store.sitey.my/free/?utm_source=facebook_smallbiz&utm_medium=community&utm_campaign=free_starter_pack

If they fit your workflow, the full library is 25 templates for €99 (€299 one at a time), with optional done-for-you branding (€29 for one template, €79 for up to five) and a white-label license (€199). I run the store; ask me anything. No inflated claims — just the files.
```

---

## After posting (how to count to ten visitors)

1. Post all four. Wait 24–48 hours.
2. Count visitors: `curl -s -H "Authorization: Bearer $(cat .leads-token)" https://templates-lead-capture-qzc3z6-preview.freebuff.site/api/views` — group by `source`.
3. Count leads: same with `/api/leads`.
4. Double-check the free-pack form still works end to end on the live page (it did on 2026-12-08).
5. Do not post again in the same community within a week; reply to every comment instead.