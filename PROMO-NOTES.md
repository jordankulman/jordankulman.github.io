# Promo Notes — manual follow-ups

## Bundle upsell
- The bundle page and homepage already link to `https://medinaskat.gumroad.com/l/template-bundle-access` (€99). If you create a dedicated "All Templates Bundle" product in Gumroad, replace that link everywhere (homepage hero, bundle page, blog posts).
- The €109 branded bundle link (`bundle-plus-branding`) is live.

## Affiliate recommendations page
- `/affiliates/` uses placeholder affiliate IDs (`TODO_AFFILIATE_ID`) for Notion and Gumroad. Sign up for their affiliate programs, then replace those placeholders with real IDs before promoting the page.
- Other links (Obsidian, GitHub Pages, Cloudflare, PayPal) are plain references with no commission.

## Lead capture / email
- The homepage and blog capture leads to the Freebuff lead worker (`templates-lead-capture-...`). If you prefer a no-backend form, create a Formspree form and replace the `LEAD_ENDPOINT` / form action in `index.html` and `blog/index.html`.
- Free sample delivery is handled by the worker; keep the `.leads-token` file private.
- Free starter pack is now downloadable at `/free/` (ZIP + individual files). Update the worker to send the ZIP link if you want email delivery.

## Product landing pages
- 25 SEO product pages are live under `/templates/<slug>/` using mailto order links (no invented Gumroad IDs). If you create individual Gumroad products, replace each mailto CTA with the real product link.

## Partner program
- `/partners/` recruits affiliates for 20% commission with manual payouts. Replace the TODO Gumroad affiliate profile link once approved.

## Paid services
- `/services/` offers branded setup, migration and custom work with placeholder pricing. Adjust prices and scope before promoting.

## Promotion
- Use `docs/promotion-kit.md` and `/promo/` for social posts, outreach, UTM links and tracking checklist.
- Submit the updated `sitemap.xml` (now 49 URLs) to Google Search Console and Bing Webmaster Tools.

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
