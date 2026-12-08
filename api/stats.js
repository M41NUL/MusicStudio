// GET /api/stats -> {ok, users, downloads, visitors}
const db = require('./_redis');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
  if (!db.enabled) return res.status(200).json({ ok: false });
  try {
    const [, vis, dl, usr] = await db.pipeline([['GET', 'ms:visits'], ['PFCOUNT', 'ms:visitors'], ['GET', 'ms:downloads'], ['PFCOUNT', 'ms:users']]);
    res.status(200).json({ ok: true, users: +usr || 0, downloads: +dl || 0, visitors: +vis || 0 });
  } catch (e) { res.status(200).json({ ok: false }); }
};
