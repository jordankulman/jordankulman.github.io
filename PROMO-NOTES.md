# Promo Notes — manual follow-ups

## Bundle upsell
- The bundle page and homepage already link to `https://medinaskat.gumroad.com/l/template-bundle-access` (€99). If you create a dedicated "All Templates Bundle" product in Gumroad, replace that link everywhere (homepage hero, bundle page, blog posts).
- The €109 branded bundle link (`bundle-plus-branding`) is live.

## Affiliate recommendations page
- `/affiliates/` uses placeholder affiliate IDs (`TODO_AFFILIATE_ID`) for Notion and Gumroad. Sign up for their affiliate programs, then replace those placeholders with real IDs before promoting the page.
- Other links (Obsidian, GitHub Pages, Cloudflare, PayPal) are plain references with no commission.

## Lead capture / email
- Lead forms now post to `https://templates-lead-capture-qzc3z6-preview.freebuff.site/api/leads` from the homepage, bundle, offers, all 25 product pages, customization, branded-setup, the three new landing pages, the collection pages and `/free/`.
- The worker stores `{email, template, source}` in D1. It does **not** send an automatic email or attach a file. Form copy says the request is saved and points to `/free/` for direct downloads.
- Worker CORS now allows `https://digital-templates-store.sitey.my` and the old GitHub Pages origin.
- Free starter pack is downloadable at `/free/` (ZIP + individual files) with the full 25-template list, formats, license, €99 vs €299, delivery and the 14-day file-quality guarantee.
- Team/agency/white-label licensing is still owner-only. `/free/` labels it as not available yet and points to the existing €99 bundle; no new license or price is published.
- Keep the `.leads-token` file private; GET listing is owner-only.

## Buyer-intent discovery layer
- `/buying-guides/` is the hub for the new guide pages: format guide, invoice guide, contract guide, proposal guide, bundle-vs-singles guide, and customization-vs-branded-setup guide.
- Every guide carries the existing lead form, the /free/ CTA, and the same Gumroad €99 value stack with USDC below the card comparison.
- Existing money pages link back to the hub; the hub links to all 25 product pages and the service/partner routes.
- Sitemap is now 59 URLs. New pages use only existing catalog prices (€7–€15 single, €29 customization, €79 branded setup, €99 bundle, €299 separate total). No new product, discount, commission or license was created.
- Team/agency/white-label licensing remains owner-only; `/free/` and the bundle guide label it as unavailable and point to the existing €99 bundle.

## Product landing pages
- 25 SEO product pages are live under `/templates/<slug>/` using mailto order links (no invented Gumroad IDs). If you create individual Gumroad products, replace each mailto CTA with the real product link.

## Partner program
- `/partners/` is now an application route. It states no commission rate and promises no payout; terms are agreed in writing first.

## Paid services
- `/services/` offers branded setup, migration and custom work with placeholder pricing. Adjust prices and scope before promoting.

## Promotion
- Use `docs/promotion-kit.md` and `/promo/` for social posts, outreach, UTM links and tracking checklist.
- Submit the updated `sitemap.xml` (now 59 URLs) to Google Search Console and Bing Webmaster Tools.

## New revenue ideas (logical, low cost)
- Notion/Google Sheets premium versions of the top 5 templates (higher price, less competition).
- "Done-for-you" setup service (already scaffolded at /services/) for recurring revenue.
- Template licensing tiers: personal, team, white-label (white-label page exists).
- Monthly "template club" via Gumroad membership for new templates.
- Bundle upgrades: Freelancer/ Business bundles already listed; promote them separately.
- Sponsored tool recommendations on /affiliates/ once traffic justifies it.

## Clean URL (free subdomain)
- Primary URL is now `https://digital-templates-store.sitey.my/` (free CNAME via sitey.my, expires 2027-01-05).
- Renew inside the last 14 days using the saved owner token (stored locally in `.sitey-owner-token`, gitignored).
- Old GitHub URL redirects to the new one.

## Conversion pass completed
- Replaced affiliate placeholder URLs with direct, working links and documented the pending affiliate IDs.
- Added lead-capture forms to all 25 product landing pages.
- Added a comparison section to the homepage.
- Expanded promotion kit with SEO keywords, a 30-day calendar, outreach sequence, and tracking columns.
- Added docs/monetization-roadmap.md.

## Remaining blockers
- Notion and Gumroad affiliate IDs are not configured; affiliate links currently pay no commission.
- Gumroad individual product IDs are not available; product pages still use mailto ordering.
- Lead capture depends on the Freebuff lead worker; if it is removed, switch to Formspree and update LEAD_ENDPOINT in index.html, blog/index.html, and templates/*/index.html.
- No real testimonials or sales data yet; avoid inventing social proof.

## SEO and resilience pass completed
- Confirmed robots.txt and sitemap.xml are present and return 200.
- Added WebSite JSON-LD to the homepage and blog index; all pages already have canonical, Open Graph, and Twitter tags; JSON-LD validated.
- Added privacy-friendly analytics placeholder hook to all 50 HTML pages with activation instructions.
- Added Formspree fallback constant and documented activation steps in docs/FORMSPREE-FALLBACK.md.
- Created docs/promotion-content/ with 3 publishable blog posts, 5 social posts, and a 5-email nurture sequence.
- Extended docs/monetization-roadmap.md with 5 additional revenue streams with pricing and implementation points.

## Remaining blockers
- Analytics is disabled until a provider account and site ID are added.
- Formspree fallback is documented but inactive until FORMSPREE_ENDPOINT is set.
- /website/ is a duplicate of the homepage and is intentionally not in the sitemap.
- Affiliate commission IDs and Gumroad product IDs are still unavailable.

## Gumroad-first payment pass
- Made Gumroad card checkout the primary payment CTA on the homepage, bundle, offers, customization, branded setup, collection pages, and product pages.
- Moved USDC behind an "on request" disclosure; removed the public USDC address from the main FAQ and marketing docs.
- Added direct Gumroad CTAs to product pages ("Get all 25 on Gumroad"), customization, and branded setup.
- Updated FAQ, README, marketing playbook, promotional content, marketplace listings, terms, product docs, and the promotion email sequence to lead with Gumroad.
- Kept PayPal and bank transfer as the email fallback.

## Remaining payment blockers
- Individual template Gumroad product IDs are still unavailable, so single-template pages send buyers to the Gumroad bundle or email ordering.
- Gumroad account approval and payout settings must be verified by the owner.
- USDC remains available on request only; no public address is promoted on the main pages.

## Value stack + high-intent landing pages pass
- Added a reusable value stack to every page with a Gumroad link: price, exact 25-template list, formats, license, instant delivery, 14-day file-quality guarantee, and a card-vs-USDC comparison.
- Added three high-intent landing pages:
  - /invoice-template-for-consultants/
  - /contract-template-for-freelance-designers/
  - /proposal-template-for-web-designers/
- Wired the new pages into the homepage footer, the freelance templates page, and sitemap.xml.
- Changed product-page delivery wording to distinguish instant Gumroad bundle delivery from manual single-template email orders.

## Claims: real vs needs confirmation
- Real: 25 templates, €99 bundle, €299 separate total, CSV/Markdown formats, commercial-use license, Gumroad receipt/download, 14-day replacement/refund for corrupted, wrong, or undelivered files.
- Real but limited: refunds are not general change-of-mind refunds after download; the guarantee is the file-quality guarantee in LICENSE_AND_REFUND_POLICY.md.
- Real: USDC is manual and has no automatic receipt or platform refund flow. Manual USDC refunds still exist under the same policy, so the page does not claim "no refund path".
- Needs owner confirmation: Gumroad product settings, payout/account approval, and whether each product is configured for instant delivery exactly as described.
- Missing account access: single-template Gumroad product IDs. New landing pages therefore use a clearly labeled bundle CTA pointing at the existing Gumroad bundle; single-template checkout is marked as not live yet.
