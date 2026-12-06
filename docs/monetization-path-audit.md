# Monetization-Path Audit — Digital Templates Store

## Revenue pages (existing)
/offers/, /bundle/, /services/, /affiliates/, /referral/, /customization/, /branded-setup/, /white-label-templates/, /partners/.

## Primary CTAs per page type
- Homepage: bundle CTA (€99), free sample, offers, referral strip.
- /start/: free sample CTA, bundle, offers, services, referral strip.
- /free-sample/: free template request, bundle, offers, services, referral.
- /free/: download pack, bundle, white-label, offers.
- Template pages (25): order by email (€7-15), bundle on Gumroad (€99), referral.
- Blog posts: bundle CTA, referral footer.
- Guide pages: customization/setup links, bundle, offers, referral.
- /services/: inquiry form, bundle upsell, offers, referral.
- /affiliates/: bundle CTA, referral recruitment CTA.
- /offers/, /bundle/: Product/Service JSON-LD with prices.

## Dead-ends found and fixed
- /services/ body had no upsell to bundle/offers/referral -> added strip.
- /affiliates/ body lacked affiliate-recruitment CTA -> added "Refer & earn 10%".
- /start/ and /free-sample/ lacked services upsell -> added "Need it branded?" links.
- /free-sample/ lacked bundle/offers CTAs in body -> added upsell links.
- /start/ and /free-sample/ gained bundle Product JSON-LD.

## Verification
- Full HTTP 200 + meta/JSON-LD audit run after changes (see commit).
- No prices, products, testimonials, or analytics invented.
