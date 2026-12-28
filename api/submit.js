import { put } from '@vercel/blob';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  try {
    const name = `responses/${Date.now()}-${Math.random().toString(36).slice(2,8)}.json`;
    await put(name, JSON.stringify({ at: new Date().toISOString(), ...req.body }), { access: 'private', contentType: 'application/json' });
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e && e.message || e) });
  }
}
