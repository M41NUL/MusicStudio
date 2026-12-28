const db = require('./_redis');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
  if (!db.enabled) return res.status(200).json({ ok: false });
  try {
    const [visitors] = await db.pipeline([['PFCOUNT', 'ms:visitors']]);
    res.status(200).json({ ok: true, visitors: +visitors || 0 });
  } catch (e) { res.status(200).json({ ok: false }); }
};
