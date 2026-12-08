# Lead capture endpoint

The storefront's free-template forms post to this Worker, which stores each request in D1.

- Preview base URL: `https://templates-lead-capture-qzc3z6-preview.freebuff.site`
- `POST /api/leads` with JSON `{"email": "...", "template": "...", "source": "/path/"}`
- `GET /api/leads` with `Authorization: Bearer <LEADS_TOKEN>` returns the 500 most recent leads.
- `POST /api/track` with JSON `{"kind":"analytics","event":"pageview","path":"/free/","utm_source":"..."}` stores a pageview/event row in the `views` table (no email required). Used by `/assets/tracking.js`.
- `GET /api/views` with `Authorization: Bearer <LEADS_TOKEN>` returns the 500 most recent tracked views.
- `GET /health` returns `{"ok":true}`.

The `LEADS_TOKEN` secret lives in the Sites project (`Templates Lead Capture`, preview environment). A local copy used for setup is in `.leads-token` and is git-ignored.

## Retrieving leads

```bash
curl -s -H "Authorization: Bearer $(cat .leads-token)" \
  https://templates-lead-capture-qzc3z6-preview.freebuff.site/api/leads
```

## Manual delivery to-do

Delivery is manual: reply to each lead's email with the requested file attached (from `products/` or `starter-pack/`). Mark the lead handled in your own notes; the endpoint is append-only.

## Allowed origins

`https://digital-templates-store.sitey.my`, `http://127.0.0.1:8140`, `http://localhost:8140`. Requests from other origins get no CORS approval.
