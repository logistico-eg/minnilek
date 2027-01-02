import http from 'node:http';
import worker from './dist/worker.js';

const PORT = process.env.PORT || 7860;
const ENV_RE = /^(HF_|GITHUB_|GIFTS_|RESEND_|EMAIL_|CALLMEBOT_|NOTIFY_|ADMIN_|PUBLIC_|SESSION_)/;
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => ENV_RE.test(k)));
if (!env.SESSION_SECRET) env.SESSION_SECRET = 'minnilek-prod-secret';

const server = http.createServer(async (req, res) => {
  try {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const url = 'https://' + (req.headers.host || 'localhost') + req.url;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) {
      if (k === 'host' || k === 'content-length' || k === 'connection') continue;
      headers.set(k, Array.isArray(v) ? v.join(',') : v);
    }
    const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    if (ip) headers.set('x-forwarded-for', ip);
    const request = new Request(url, { method: req.method, headers, body: body && req.method !== 'GET' && req.method !== 'HEAD' ? body : undefined });
    const response = await worker.fetch(request, env);
    res.statusCode = response.status;
    response.headers.forEach((v, k) => res.setHeader(k, v));
    const buf = Buffer.from(await response.arrayBuffer());
    res.end(buf);
  } catch (e) {
    res.statusCode = 500;
    res.end('server error');
  }
});
server.listen(PORT, () => console.log('minnilek on ' + PORT));
