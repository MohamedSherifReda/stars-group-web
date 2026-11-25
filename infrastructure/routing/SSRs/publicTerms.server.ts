import sanitizeHtml from 'sanitize-html';

export interface PublicTerms {
  terms: string;
  policy: string;
  updatedAt: string | null;
}

// Crawlers (Meta, Google) don't run JavaScript, so the public Terms/Privacy pages are rendered on the server.
// A short cache keeps crawler bursts off the API; on an API error the last good copy is served.
const CACHE_TTL_MS = 60_000;
const FETCH_TIMEOUT_MS = 5_000;
let cache: { at: number; value: PublicTerms } | null = null;

// Inside the deployment the CMS container reaches the API directly (API_INTERNAL_URL, e.g. http://api:3202):
// the server can't call its own public domain. Locally the public base URL works.
const apiBase = () =>
  (process.env.API_INTERNAL_URL || import.meta.env.VITE_BASE_URL || '').replace(/\/+$/, '');

const clean = (html: unknown) =>
  sanitizeHtml(typeof html === 'string' ? html : '', {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'u', 's', 'span']),
    allowedAttributes: {
      '*': ['class'],
      a: ['href', 'name', 'target', 'rel'],
      img: ['src', 'alt', 'width', 'height'],
    },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
  });

export async function loadPublicTerms(): Promise<PublicTerms | null> {
  if (cache && Date.now() - cache.at < CACHE_TTL_MS) return cache.value;
  try {
    const res = await fetch(`${apiBase()}/terms/active`, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`terms/active returned ${res.status}`);
    const row = (await res.json())?.data?.[0];
    if (!row) throw new Error('terms/active returned no row');
    const value: PublicTerms = {
      terms: clean(row.terms),
      policy: clean(row.policy),
      updatedAt: typeof row.updated_at === 'string' ? row.updated_at : null,
    };
    cache = { at: Date.now(), value };
    return value;
  } catch (error) {
    console.error('Failed to load public terms for server rendering', error);
    // The page still loads the text in the browser when this is null
    return cache?.value ?? null;
  }
}
