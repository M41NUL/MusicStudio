// POST /api/app  {"id":"<anonymous install id>"}  -> call once per app launch from the Android app
// Counts unique installs (HyperLogLog), so repeated launches by the same id are counted once.
const db = require('./_redis');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !db.enabled) return res.status(204).end();
  try {
    let b = req.body; if (typeof b === 'string') b = JSON.parse(b || '{}');
    if (b && db.validId(b.id)) await db.pipeline([['PFADD', 'ms:users', b.id]]);
  } catch (e) {}
  res.status(204).end();
};
