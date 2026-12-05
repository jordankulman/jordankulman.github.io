# Monetization Roadmap — Digital Templates Store

## Phase 1 (now): capture and convert
1. Keep the free starter pack as the primary lead magnet and deliver it from /free/.
2. Route every blog post and product page to the bundle, free sample, and services.
3. Use the Freebuff lead worker for email capture; add Formspree only if you want no backend.
4. Promote the €99 bundle as the default paid CTA.

## Phase 2 (0-30 days): traffic
1. Post the ready-to-post copy in LinkedIn, X, Reddit and Indie Hackers.
2. Send 20 targeted outreach emails per week.
3. Publish two more SEO posts targeting high-intent template keywords.
4. Submit the sitemap to Google Search Console and Bing Webmaster Tools.

## Phase 3 (30-90 days): revenue expansion
1. Launch Notion and Google Sheets premium versions of the top 5 templates.
2. Sell branded setup packages (€29-€199) through /services/.
3. Add a monthly template club via Gumroad membership.
4. Recruit affiliates through /partners/ and replace placeholder affiliate IDs.
5. Add sponsored tool recommendations on /affiliates/ once traffic justifies it.

## Phase 4 (90+ days): scale
1. White-label licensing for agencies.
2. Bundle upgrades (Freelancer, Business, Complete).
3. Optional migration from GitHub Pages to a host with cleaner analytics and forms.

## Additional logical revenue streams

### 1. Template customization service
- **Offer:** adapt any template to the client's brand, currency, tax rules, and workflow.
- **Price:** €29 (light edits), €79 (full brand + workflow), €149 (multi-file set).
- **Implementation:** reuse `/customization/` and `/services/` pages; add a short intake form (name, template, brand assets, deadline) that posts to the lead worker with `source=customization`; deliver via email/Gumroad private link.
- **Upsell:** bundle customization with the template purchase.

### 2. White-label licensing for agencies
- **Offer:** agencies resell the templates under their own brand.
- **Price:** €199 one-time license or €29/month for updates.
- **Implementation:** `/branded-setup/` page already exists; add a license key field stored in a simple JSON file per client; deliver branded PDFs/Sheets; track renewals in the Monthly Budget Tracker.
- **Upsell:** branded onboarding package and monthly retainer.

### 3. Store affiliate program
- **Offer:** referral terms are not published. Any rate is agreed in writing before a partner shares anything.
- **Price:** not published. Any compensation is agreed in writing before a partner shares anything.
- **Implementation:** the `/partners/` application route exists. If terms are agreed in writing, the owner decides coupon codes, tracking and payment method; no payout schedule is promised on the site.
- **Upsell:** top affiliates get early access to new templates.

### 4. Membership / template club
- **Offer:** new template every month plus updates to existing ones.
- **Price:** €9/month or €89/year.
- **Implementation:** use Gumroad membership; gate a private "members" folder; announce new drops via the nurture email list; track churn with the budget tracker.
- **Upsell:** annual plan discount and lifetime upgrade.

### 5. Sponsored tool recommendations
- **Offer:** one sponsored slot on `/affiliates/` and in the newsletter once traffic justifies it.
- **Price:** €50-€200 per placement.
- **Implementation:** keep recommendations labeled as sponsored; only accept tools already used in the templates; rotate monthly; disclose in the privacy policy.
