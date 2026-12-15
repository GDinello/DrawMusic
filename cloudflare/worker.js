// DrawMusic short links — a Cloudflare Worker with one KV namespace bound as LINKS.
// POST /s?ttl=86400   body: the compressed score (deflate-raw bytes, as the app makes them)  → {"id":"Ab3dE9xQ","expires":…}
// GET  /s/<id>        → the same bytes, or 404 once the link has expired.
// Every link deletes itself when its time is up (1 hour, 1 day or 1 week; 1 day if not said).

const DEFAULT_ORIGINS = ['https://gdinello.github.io'];  // where DrawMusic runs; or set the variable ORIGINS (comma-separated) in the Worker's settings
const TTLS = [3600, 86400, 604800];                      // 1 hour, 1 day, 1 week
const MAX_BYTES = 512 * 1024;                            // a big orchestral score is ~20 KB, so this is generous
const ID_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';

let ORIGINS = DEFAULT_ORIGINS;
function cors(req) {
  const o = req.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin',
  };
}
const json = (req, status, obj) => new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors(req) } });
const newId = () => { const b = crypto.getRandomValues(new Uint8Array(8)); return [...b].map(x => ID_CHARS[x % ID_CHARS.length]).join(''); };

// only real DrawMusic scores are kept: the bytes must unpack to a score with parts and bars
async function isScore(bytes) {
  try {
    const text = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    if (text.length > 20 * 1024 * 1024) return false;
    const x = JSON.parse(text);
    return !!(x && Array.isArray(x.parts) && Array.isArray(x.measures));
  } catch (e) { return false; }
}

export default {
  async fetch(req, env) {
    ORIGINS = env.ORIGINS ? String(env.ORIGINS).split(',').map(x => x.trim()).filter(Boolean) : DEFAULT_ORIGINS;
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(req) });

    if (req.method === 'POST' && url.pathname === '/s') {
      const origin = req.headers.get('Origin');
      if (origin && !ORIGINS.includes(origin)) return json(req, 403, { error: 'not allowed' });
      const len = +req.headers.get('Content-Length') || 0;
      if (len > MAX_BYTES) return json(req, 413, { error: 'too big' });
      const bytes = new Uint8Array(await req.arrayBuffer());
      if (!bytes.length || bytes.length > MAX_BYTES) return json(req, 413, { error: 'too big' });
      if (!(await isScore(bytes))) return json(req, 400, { error: 'not a DrawMusic score' });
      const ttl = TTLS.includes(+url.searchParams.get('ttl')) ? +url.searchParams.get('ttl') : 86400;
      let id = newId();
      for (let k = 0; k < 3 && (await env.LINKS.get(id, 'arrayBuffer')); k++) id = newId();
      await env.LINKS.put(id, bytes, { expirationTtl: ttl });
      return json(req, 200, { id, expires: Date.now() + ttl * 1000 });
    }

    const m = /^\/s\/([A-Za-z0-9]{6,16})$/.exec(url.pathname);
    if (req.method === 'GET' && m) {
      const data = await env.LINKS.get(m[1], 'arrayBuffer');
      if (!data) return json(req, 404, { error: 'expired' });
      return new Response(data, { headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'no-store', ...cors(req) } });
    }
    return json(req, 404, { error: 'not found' });
  },
};
