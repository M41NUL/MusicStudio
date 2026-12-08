const db = require('./_redis');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !db.enabled) return res.status(204).end();
  try {
    let b = req.body; if (typeof b === 'string') b = JSON.parse(b || '{}'); b = b || {};
    if (db.validId(b.id)) await db.pipeline([['PFADD', 'ms:visitors', b.id]]);
  } catch (e) {}
  res.status(204).end();
};
