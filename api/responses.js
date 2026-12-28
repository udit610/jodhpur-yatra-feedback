import { list, get } from '@vercel/blob';
const KEY = process.env.RESPONSES_KEY;
export default async function handler(req, res) {
  if (req.query.key !== KEY) return res.status(401).json({ ok: false });
  try {
    const { blobs } = await list({ prefix: 'responses/' });
    const out = [];
    for (const b of blobs) {
      const r = await get(b.pathname, { access: 'private' });
      const text = await new Response(r.stream).text();
      out.push(JSON.parse(text));
    }
    return res.status(200).json({ ok: true, count: out.length, responses: out });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e && e.message || e) });
  }
}
