import http from 'node:http';
import worker from './dist/worker.js';

const PORT = process.env.PORT || 7860;
const env = {
  HF_TOKEN: process.env.HF_TOKEN,
  HF_REPO: process.env.HF_REPO,
  GITHUB_TOKEN: process.env.GITHUB_TOKEN,
  GIFTS_REPO: process.env.GIFTS_REPO,
  RESEND_APIKEY: process.env.RESEND_APIKEY,
  EMAIL_TO: process.env.EMAIL_TO,
  EMAIL_FROM: process.env.EMAIL_FROM,
  CALLMEBOT_APIKEY: process.env.CALLMEBOT_APIKEY,
  NOTIFY_PHONE: process.env.NOTIFY_PHONE,
  PUBLIC_ORIGIN: process.env.PUBLIC_ORIGIN,
  SESSION_SECRET: process.env.SESSION_SECRET || 'minnilek-prod-secret',
};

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
