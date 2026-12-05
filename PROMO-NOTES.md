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

## SEO
- Submit the updated `sitemap.xml` to Google Search Console and Bing Webmaster Tools after deploy.
- Add a real analytics snippet if you want traffic data (not included to keep the site free of trackers).
