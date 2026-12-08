# Outreach playbook — Digital Templates Store

Goal: reach freelancers, consultants and small agencies who need invoice/proposal/contract templates and done-for-you branding, without spamming or scraping personal data.

## What NOT to do

- Do not scrape email addresses, phone numbers or DMs from forums, LinkedIn, Reddit or directories.
- Do not send unsolicited bulk email from the store's Gmail account. Gmail suspends accounts for mass unsolicited mail, and unsolicited commercial email without an opt-out and physical address violates CAN-SPAM / GDPR.
- Do not impersonate a customer or fabricate testimonials/reviews.
- Do not auto-DM people on Reddit/LinkedIn/Facebook.

Safe alternative: reply publicly to people who already asked for help, with a link to the relevant page. That is opt-in, consented and reversible.

## Where prospects already ask (public, opt-in)

Reddit (search these communities; reply to recent posts only):
- r/freelancing, r/smallbusiness, r/Entrepreneur, r/agency, r/consulting
- r/freelance, r/graphic_design, r/videography, r/photography, r/ASLinterpreters
- r/BEFreelance, r/GeneralContractor, r/VIDEOENGINEERING
- r/Notion, r/googlesheets, r/excel (template-format questions)

Search queries (Reddit search, last 30 days):
- "invoice template" OR "proposal template" OR "contract template"
- "need invoice" "freelance" template
- "how do you invoice clients" template
- "white label" OR "rebrand" templates agency
- "branded invoice" OR "invoice branding"
- "template bundle" freelancer

Facebook groups (reply, do not DM):
- Freelance and small-business groups (search "freelance", "small business", "freelancers hub").
- Industry-specific groups (designers, video editors, consultants, interpreters, contractors).

LinkedIn (comment on posts, do not cold-DM at scale):
- Posts from freelancers/agency owners about invoicing, onboarding, templates, SOPs.
- Search: "freelance invoice template", "proposal template freelancer".

Forums/communities:
- Indie Hackers, Hacker News (Show HN for templates), Product Hunt (launch the free pack).
- Notion template galleries, Gumroad discover (if allowed by ToS).

## Value-first reply template (public, no spam)

"Hey [name] — I had the same problem when I started. I keep a small store of editable invoice/proposal/contract templates (CSV + Markdown, no subscription). The invoice template is €9 and the full 25-template bundle is €99 (€299 separately). If useful, here's the free starter pack so you can check the format first: [link to /free/]. Happy to answer questions. (Not affiliated with any invoicing SaaS.)"

Rules for replies:
- Only reply when the person asked for a template/tool.
- One reply per thread. No follow-up spam.
- Disclose that you run the store.
- Link to /free/ first, not the paid page.
- Never claim sales, ratings or testimonials that do not exist.

## Done-for-you / higher-ticket outreach (manual, qualified only)

Only after a prospect replies or books a call:
- Send the scoped inquiry form link: /services/ or /branded-setup/.
- Quote €29 (one template) or €79 (up to five), delivered by email after payment, one revision.
- For agencies: point to /white-label-templates/ (€199, up to 25 end clients).
- For partners: point to /referral/ (10% on paid, non-refunded orders, terms in writing).

## Referral / partner recruiting

- Target: consultants, agencies, course creators, freelancers with an audience.
- Channel: public posts + the /partners/ application route.
- Terms are agreed by email before anyone shares a link. No automatic enrollment, no promised payouts.

## Lead capture on the site (already live)

- Free starter pack: /free/ (direct download links + lead form).
- Request-a-quote form: /services/ (name, email, service tier €29/€79/€199/custom, project message). Submits via fetch() to the lead endpoint below with Origin header; shows success (with returned lead id) or error and a mailto fallback.
- Lead endpoint: https://templates-lead-capture-qzc3z6-preview.freebuff.site/api/leads (POST JSON: name, email, service, message, template, source). Returns {ok, id}. Verified end-to-end (lead id 26). Submissions are stored in that backend; whether it forwards to email is controlled by that service. If email delivery is required, swap the endpoint for Web3Forms/Formspree/Getform and set an access key (document which one and where submissions land).
- Offers: /offers/, /bundle/, /services/, /white-label-templates/, /referral/, /affiliates/.
- Guides: /buying-guides/ and the new SEO pages.

## Daily routine (manual, 30 minutes)

1. Search the Reddit queries above, sort by new, last 24h.
2. Reply helpfully to 3-5 posts where a template is genuinely the answer.
3. Post one useful tip in a relevant Facebook/LinkedIn group (no links in the first post; link only if asked).
4. Check the lead endpoint / email for replies; respond within 1 business day.
5. Log what worked (which community, which phrasing) in this file.

## Metrics to track (manual, honest)

- Replies sent (public, opt-in).
- Clicks to /free/ and /offers/ (if analytics is later added).
- Leads captured via the lead form.
- Paid orders (Gumroad reports; currently zero — do not fabricate).
- No fake testimonials, ratings or social proof anywhere.

## Blockers

- No analytics account configured (ANALYTICS_HOOK_PLACEHOLDER not replaced) — traffic source tracked via /assets/tracking.js beacons to the lead endpoint (kind=analytics) as an interim.
- Gumroad reports zero sales — no real proof to cite.
- No external ad/social publishing account available — all promotion is manual and organic.
- No CRM — leads are captured by email only.
- Care plan (€29/month) is an unvalidated experiment.

## Related docs

- tools/outreach/ — local outreach desk (leads, prospect URLs, public posts; drafts replies, sends nothing)
- docs/outreach-sequences.md
- docs/channel-posts.md
- docs/referral-affiliate-offer.md
- docs/launch-checklist.md
