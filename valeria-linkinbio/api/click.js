import { createClient } from '@vercel/kv';

/** Incrementa el contador de clics por clave (sin cookies) */
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const kv = createClient({ url: process.env.KV_REST_API_URL, token: process.env.KV_REST_API_TOKEN });
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const key = body.key;
    if (!key) return res.status(400).json({ error: 'Missing key' });
    const total = await kv.incr(`clicks:${key}`);
    res.status(200).json({ ok: true, key, total });
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Internal error' });
  }
}
