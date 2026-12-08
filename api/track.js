// POST /api/track  {"type":"visit"|"download","id":"<anonymous visitor id>"}
const db = require('./_redis');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST' || !db.enabled) return res.status(204).end();
  try {
    let b = req.body; if (typeof b === 'string') b = JSON.parse(b || '{}'); b = b || {};
    const cmds = [];
    if (b.type === 'download') cmds.push(['INCR', 'ms:downloads']);
    else { cmds.push(['INCR', 'ms:visits']); if (db.validId(b.id)) cmds.push(['PFADD', 'ms:visitors', b.id]); }
    await db.pipeline(cmds);
  } catch (e) {}
  res.status(204).end();
};
