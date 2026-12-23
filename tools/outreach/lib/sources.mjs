// Keyless public sources. No API keys, no paid models, no scraping of private data.
// Every source returns the same normalized shape:
// { id, source, title, text, url, author, createdAt, community }

const UA = "digital-templates-store-outreach/1.0 (+https://digital-templates-store.sitey.my)";

async function getJSON(url, { timeout = 20000 } = {}) {
  const res = await fetch(url, {
    headers: { "user-agent": UA, accept: "application/json" },
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) {
    const err = new Error(`${res.status} ${res.statusText} for ${url}`);
    err.status = res.status;
    err.headers = res.headers;
    throw err;
  }
  return res.json();
}

export function stripHTML(html = "") {
  return String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Hacker News via the free Algolia index. Comments are where people ask for
// recommendations, so comments are the primary target.
async function hackernews(query, { daysBack, perSourceHits }) {
  const since = Math.floor(Date.now() / 1000) - daysBack * 86400;
  const url =
    "https://hn.algolia.com/api/v1/search?" +
    new URLSearchParams({
      query,
      tags: "comment",
      hitsPerPage: String(perSourceHits),
      numericFilters: `created_at_i>${since}`,
    });
  const data = await getJSON(url);
  return (data.hits || []).map((hit) => ({
    id: `hn-${hit.objectID}`,
    source: "hackernews",
    title: stripHTML(hit.story_title || hit.title || "").slice(0, 140),
    text: stripHTML(hit.comment_text || "").slice(0, 1200),
    url: `https://news.ycombinator.com/item?id=${hit.objectID}`,
    author: hit.author || "",
    createdAt: hit.created_at || "",
    community: "Hacker News",
  }));
}

// GitHub issues search: public, keyless (10 searches/minute unauthenticated).
async function github(query, { daysBack, perSourceHits }) {
  const since = new Date(Date.now() - daysBack * 86400e3).toISOString().slice(0, 10);
  // type:issue drops pull requests, which are code work, not buyers.
  const q = `${query} type:issue created:>=${since}`;
  const url =
    "https://api.github.com/search/issues?" +
    new URLSearchParams({ q, sort: "created", order: "desc", per_page: String(Math.min(perSourceHits, 30)) });
  const data = await getJSON(url);
  return (data.items || []).map((item) => ({
    id: `gh-${item.id}`,
    source: "github",
    title: String(item.title || "").slice(0, 140),
    text: stripHTML(item.body || "").slice(0, 1200),
    url: item.html_url,
    author: item.user?.login || "",
    createdAt: item.created_at || "",
    community: `github:${String(item.repository_url || "").split("/").slice(-2).join("/")}`,
  }));
}

// Reddit blocks the JSON endpoint from some networks. It is best-effort:
// old.reddit first, then www. A block is reported, not treated as zero results.
async function reddit(query, { daysBack, perSourceHits, subreddits }) {
  const out = [];
  const errors = [];
  for (const sub of subreddits) {
    const url =
      `https://old.reddit.com/r/${encodeURIComponent(sub)}/search.json?` +
      new URLSearchParams({
        q: query,
        restrict_sr: "1",
        sort: "new",
        t: daysBack > 30 ? "month" : "week",
        limit: "10",
      });
    try {
      const data = await getJSON(url, { timeout: 15000 });
      for (const child of data?.data?.children || []) {
        const p = child.data || {};
        out.push({
          id: `rd-${p.id}`,
          source: "reddit",
          title: String(p.title || "").slice(0, 140),
          text: String(p.selftext || p.title || "").slice(0, 1200),
          url: `https://www.reddit.com${p.permalink || ""}`,
          author: p.author || "",
          createdAt: new Date((p.created_utc || 0) * 1000).toISOString(),
          community: `r/${p.subreddit || sub}`,
        });
      }
    } catch (err) {
      errors.push(`r/${sub}: ${err.message}`);
    }
  }
  if (!out.length && errors.length) {
    const err = new Error(`reddit unavailable (${errors[0]})`);
    err.blocked = true;
    throw err;
  }
  return out.slice(0, perSourceHits);
}

// Stack Overflow: people asking how to invoice / manage freelance work.
async function stackoverflow(query, { daysBack, perSourceHits }) {
  const since = Math.floor(Date.now() / 1000) - daysBack * 86400;
  const url =
    "https://api.stackexchange.com/2.3/search/advanced?" +
    new URLSearchParams({
      order: "desc",
      sort: "creation",
      q: query,
      site: "stackoverflow",
      fromdate: String(since),
      pagesize: String(Math.min(perSourceHits, 30)),
      filter: "default",
    });
  const data = await getJSON(url);
  return (data.items || []).map((item) => ({
    id: `so-${item.question_id}`,
    source: "stackoverflow",
    title: String(item.title || "").slice(0, 140),
    text: stripHTML(item.body || "").slice(0, 1200),
    url: item.link,
    author: item.owner?.display_name || "",
    createdAt: new Date((item.creation_date || 0) * 1000).toISOString(),
    community: "Stack Overflow",
  }));
}

// DEV.to: articles tagged freelance/small-business.
async function devto(query, { daysBack, perSourceHits }) {
  const url =
    "https://dev.to/api/articles?" +
    new URLSearchParams({
      tag: "freelance",
      per_page: String(Math.min(perSourceHits, 30)),
      top: String(daysBack),
    });
  const data = await getJSON(url);
  return (Array.isArray(data) ? data : []).map((item) => ({
    id: `devto-${item.id}`,
    source: "devto",
    title: String(item.title || "").slice(0, 140),
    text: String(item.description || "").slice(0, 1200),
    url: item.url,
    author: item.user?.username || "",
    createdAt: item.published_at || "",
    community: "DEV.to",
  }));
}

const SOURCES = { hackernews, github, stackoverflow, devto, reddit };

export async function scanSource(sourceName, query, opts) {
  const fn = SOURCES[sourceName];
  if (!fn) throw new Error(`unknown source: ${sourceName}`);
  return fn(query, opts);
}

export const sourceNames = Object.keys(SOURCES);
