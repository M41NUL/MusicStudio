// Vercel serverless function: proxies GitHub releases with edge caching,
// so visitors never hit GitHub's per-IP API rate limit.
// Optional: set GITHUB_TOKEN in Vercel env vars for a higher limit.
module.exports = async (req, res) => {
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'musicstudio-site' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
    const r = await fetch('https://api.github.com/repos/M41NUL/MusicStudio/releases?per_page=100', { headers });
    if (!r.ok) throw new Error('GitHub ' + r.status);
    const data = await r.json();
    const out = data.map((x) => ({
      tag_name: x.tag_name, name: x.name, draft: x.draft, prerelease: x.prerelease,
      published_at: x.published_at, html_url: x.html_url, body: (x.body || '').slice(0, 500),
      assets: (x.assets || []).map((a) => ({ name: a.name, size: a.size, download_count: a.download_count, browser_download_url: a.browser_download_url })),
    }));
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=3600');
    res.status(200).json(out);
  } catch (e) {
    res.status(502).json({ error: String(e.message || e) });
  }
};
