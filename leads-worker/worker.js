const ALLOWED_TEMPLATES = new Set([
  'Freelancer Starter Pack',
  'Invoice Template',
  'Monthly Budget Tracker',
  'Freelance Proposal Template'
]);

const ALLOWED_ORIGINS = new Set([
  'https://digital-templates-store.sitey.my',
  'https://www.digital-templates-store.sitey.my',
  'https://jordankulman.github.io',
  'http://127.0.0.1:8140',
  'http://localhost:8140'
]);

let schemaReady = null;

function ensureSchema(env) {
  if (!schemaReady) {
    schemaReady = (async function () {
      await env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS leads (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
        "email TEXT NOT NULL, " +
        "template TEXT NOT NULL, " +
        "source TEXT, " +
        "created_at TEXT NOT NULL DEFAULT (datetime('now')))"
      ).run();
      await env.DB.prepare(
        "CREATE TABLE IF NOT EXISTS views (" +
        "id INTEGER PRIMARY KEY AUTOINCREMENT, " +
        "kind TEXT NOT NULL DEFAULT 'analytics', " +
        "event TEXT NOT NULL DEFAULT 'pageview', " +
        "path TEXT, " +
        "source TEXT, " +
        "created_at TEXT NOT NULL DEFAULT (datetime('now')))"
      ).run();
    })().catch(function (err) { schemaReady = null; throw err; });
  }
  return schemaReady;
}

function cors(req) {
  const origin = req.headers.get('Origin') || '';
  const allow = ALLOWED_ORIGINS.has(origin) ? origin : 'https://digital-templates-store.sitey.my';
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff'
  };
}

function json(body, headers, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, headers)
  });
}

function validEmail(value) {
  return typeof value === 'string' && value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function tokenMatches(provided, expected) {
  if (!provided || !expected || provided.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < provided.length; i++) diff |= provided.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = cors(request);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: headers });
    }

    if (url.pathname === '/' && request.method === 'GET') {
      return new Response('Templates lead capture endpoint. POST /api/leads to submit.', {
        headers: Object.assign({ 'Content-Type': 'text/plain; charset=utf-8' }, headers)
      });
    }

    if (url.pathname === '/health' && request.method === 'GET') {
      return json({ ok: true }, headers);
    }

    if (url.pathname === '/api/leads' && request.method === 'POST') {
      let body;
      try {
        body = await request.json();
      } catch (err) {
        return json({ ok: false, error: 'invalid_json' }, headers, 400);
      }
      if (body.company) {
        return json({ ok: true, id: null }, headers);
      }
      const email = (body.email || '').trim().toLowerCase();
      const template = ALLOWED_TEMPLATES.has(body.template) ? body.template : 'Freelancer Starter Pack';
      const source = (body.source || '').toString().slice(0, 200);
      if (!validEmail(email)) {
        return json({ ok: false, error: 'invalid_email' }, headers, 400);
      }
      try {
        await ensureSchema(env);
        const result = await env.DB.prepare(
          'INSERT INTO leads (email, template, source) VALUES (?, ?, ?)'
        ).bind(email, template, source).run();
        return json({ ok: true, id: result.meta ? result.meta.last_row_id : null }, headers);
      } catch (err) {
        return json({ ok: false, error: 'storage_failed' }, headers, 500);
      }
    }

    if (url.pathname === '/api/leads' && request.method === 'GET') {
      const auth = request.headers.get('Authorization') || '';
      const provided = auth.indexOf('Bearer ') === 0 ? auth.slice(7) : (url.searchParams.get('token') || '');
      if (!env.LEADS_TOKEN || !tokenMatches(provided, env.LEADS_TOKEN)) {
        return json({ ok: false, error: 'unauthorized' }, headers, 401);
      }
      try {
        await ensureSchema(env);
        const rows = await env.DB.prepare(
          'SELECT id, email, template, source, created_at FROM leads ORDER BY id DESC LIMIT 500'
        ).all();
        return json({ ok: true, count: rows.results.length, leads: rows.results }, headers);
      } catch (err) {
        return json({ ok: false, error: 'storage_failed' }, headers, 500);
      }
    }

    if (url.pathname === '/api/track' && request.method === 'POST') {
      let body;
      try {
        body = await request.json();
      } catch (err) {
        return json({ ok: false, error: 'invalid_json' }, headers, 400);
      }
      if (body && body.company) {
        return json({ ok: true }, headers);
      }
      const kind = (body && body.kind ? body.kind : 'analytics').toString().slice(0, 32);
      const event = (body && body.event ? body.event : 'pageview').toString().slice(0, 64);
      const path = (body && body.path ? body.path : '').toString().slice(0, 200);
      let source = (body && body.source ? body.source : '').toString().slice(0, 200);
      if (!source) {
        const utm = [];
        ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(function (k) {
          if (body && body[k]) utm.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(body[k]).slice(0, 100)));
        });
        source = path + (utm.length ? '?' + utm.join('&') : '');
        source = source.slice(0, 200);
      }
      try {
        await ensureSchema(env);
        await env.DB.prepare(
          'INSERT INTO views (kind, event, path, source) VALUES (?, ?, ?, ?)'
        ).bind(kind, event, path, source).run();
        return json({ ok: true }, headers);
      } catch (err) {
        return json({ ok: false, error: 'storage_failed' }, headers, 500);
      }
    }

    if (url.pathname === '/api/views' && request.method === 'GET') {
      const auth = request.headers.get('Authorization') || '';
      const provided = auth.indexOf('Bearer ') === 0 ? auth.slice(7) : (url.searchParams.get('token') || '');
      if (!env.LEADS_TOKEN || !tokenMatches(provided, env.LEADS_TOKEN)) {
        return json({ ok: false, error: 'unauthorized' }, headers, 401);
      }
      try {
        await ensureSchema(env);
        const rows = await env.DB.prepare(
          'SELECT id, kind, event, path, source, created_at FROM views ORDER BY id DESC LIMIT 500'
        ).all();
        return json({ ok: true, count: rows.results.length, views: rows.results }, headers);
      } catch (err) {
        return json({ ok: false, error: 'storage_failed' }, headers, 500);
      }
    }

    return json({ ok: false, error: 'not_found' }, headers, 404);
  }
};
