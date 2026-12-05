# Formspree fallback for lead capture

Lead capture uses the Freebuff worker by default. If that worker is removed, switch to Formspree without changing page markup.

## Steps
1. Create a Formspree form at https://formspree.io/ and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. In `index.html`, `blog/index.html`, and every `templates/*/index.html`, set:
   `var FORMSPREE_ENDPOINT = 'https://formspree.io/f/abcdwxyz';`
3. Leave `LEAD_ENDPOINT` as-is or blank it; the JavaScript tries Formspree automatically when the worker fails.
4. Test with a real email and confirm the Formspree dashboard receives the submission.
5. Update `PROMO-NOTES.md` with the new endpoint and date.

## Notes
- Formspree free tier has a monthly submission cap; upgrade or rotate providers if exceeded.
- Keep the mailto fallback enabled for users with JavaScript disabled.
