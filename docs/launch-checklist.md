# Launch checklist — growth & revenue pass

## Tracking / analytics
- [x] /assets/tracking.js created (UTM capture + dtsTrack + pageview + data-track auto-bind).
- [x] Script injected into all 68 public HTML pages.
- [x] UTM params attached to quote form submissions.
- [x] quote_submit / quote_success / quote_error events fired.
- [x] data-track on primary CTAs (bundle buy, white-label buy, quote submit, care plan).
- [ ] Replace placeholder with a real privacy-friendly provider (Plausible/Umami/GoatCounter) if account available — currently beacons to lead endpoint (kind=analytics).

## Lead magnet / audit offer
- [x] "Free template audit (lead magnet)" tier added to /services/ quote form.
- [x] Note in form section.

## New revenue experiment
- [x] Template care plan €29/month added to /offers/ table and /services/ (#care-plan) with CTA.
- [ ] Confirm demand before scaling; terms in writing.

## Outreach assets
- [x] tools/outreach/ local desk: leads, prospect URLs, public posts, drafts, overnight loop (no subscription, sends nothing).
- [x] docs/outreach-sequences.md (A/B/C/D).
- [x] docs/channel-posts.md (Reddit/LinkedIn/Facebook/IH/HN).
- [x] docs/referral-affiliate-offer.md.
- [x] docs/outreach-playbook.md updated.

## Verification
- [x] All public pages HTTP 200 + meta/JSON-LD (audit: 0 issues, only intentional website/ duplicate).
- [x] Quote form live on deployed /services/.
- [x] End-to-end test submission: HTTP 200, lead id returned (verified with Origin header).
- [x] Tracking script loads (check browser console: window.dtsTrack defined).
- [ ] Visual check of form rendering at mobile width (not done — user to verify).

## Commit / push
- [x] Committed and pushed; Pages build 'built'.
- Blockers: no analytics account; zero Gumroad sales; no ad/social accounts; care plan is experimental (unvalidated).
