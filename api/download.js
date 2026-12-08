// GET /download  -> counts the download, then redirects to the APK on GitHub
const db = require('./_redis');
const APK = 'https://github.com/M41NUL/MusicStudio/releases/latest/download/Music.Studio.apk';
module.exports = async (req, res) => {
  try { if (db.enabled) await db.pipeline([['INCR', 'ms:downloads']]); } catch (e) {}
  res.setHeader('Cache-Control', 'no-store');
  res.redirect(302, APK);
};
