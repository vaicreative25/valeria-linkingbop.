import { createClient } from '@vercel/kv';

/** Devuelve JSON con todos los contadores: { key: count } */
export default async function handler(_req, res) {
  try {
    const kv = createClient({ url: process.env.KV_REST_API_URL, token: process.env.KV_REST_API_TOKEN });
    const stats = {};
    const iterator = kv.scanIterator ? kv.scanIterator({ match: 'clicks:*', count: 1000 }) : null;
    if (iterator) {
      for await (const key of iterator) {
        const value = await kv.get(key);
        const shortKey = key.replace('clicks:', '');
        stats[shortKey] = Number(value || 0);
      }
    }
    res.status(200).json({ ok: true, stats });
  } catch (e) {
    res.status(500).json({ error: e?.message || 'Internal error' });
  }
}
