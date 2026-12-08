// Minimal Upstash / Vercel KV (Redis REST) helper. Needs env vars from the Vercel Storage integration.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
exports.enabled = !!(URL_ && TOKEN);
exports.pipeline = async function (cmds) {
  const r = await fetch(URL_ + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds)
  });
  if (!r.ok) throw new Error('redis ' + r.status);
  return (await r.json()).map(x => x.result);
};
exports.validId = id => typeof id === 'string' && /^[a-zA-Z0-9-]{8,64}$/.test(id);
