import http from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isIP } from 'node:net';

const root = resolve(dirname(fileURLToPath(import.meta.url)), 'dist');
const production = Boolean(process.env.RAILWAY_ENVIRONMENT_ID || process.env.NODE_ENV === 'production');
const upstream = new URL(process.env.API_INTERNAL_URL || 'http://127.0.0.1:8000');
const secret = process.env.PROXY_SHARED_SECRET || '';
const proxySecret = secret ? Buffer.from(secret, 'utf8').toString('base64url') : '';
const allowedOrigins = (process.env.PUBLIC_ORIGINS || '').split(',').map(x => x.trim()).filter(Boolean);
if (production && (!process.env.API_INTERNAL_URL || secret.length < 32)) {
  throw new Error('Set API_INTERNAL_URL and a PROXY_SHARED_SECRET of at least 32 characters.');
}
if (production && (!allowedOrigins.length || allowedOrigins.some(origin => {
  try { const url = new URL(origin); return url.protocol !== 'https:' || url.origin !== origin; }
  catch { return true; }
}))) throw new Error('Set PUBLIC_ORIGINS to exact HTTPS origins.');
if (!['http:', 'https:'].includes(upstream.protocol) || upstream.username || upstream.password ||
    upstream.pathname !== '/' || upstream.search || upstream.hash) {
  throw new Error('API_INTERNAL_URL must be an HTTP(S) origin without credentials or a path.');
}
if (!existsSync(join(root, 'index.html'))) throw new Error('Run npm run build first.');

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};
const securityHeaders = {
  'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:",
};
function respond(res, status, body, type = 'text/plain; charset=utf-8') {
  res.writeHead(status, { ...securityHeaders, 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

http.createServer(async (req, res) => {
  let path;
  try { path = new URL(req.url, 'http://localhost').pathname; }
  catch { return respond(res, 400, 'Invalid request'); }
  if (path === '/healthz') return respond(res, 200, 'ok');
  if (path.startsWith('/api/')) {
    if (path !== '/api/chat' || req.method !== 'POST') return respond(res, 404, 'Not found');
    const origin = req.headers.origin;
    if (production && !origin) return respond(res, 403, 'Origin required');
    if (origin) {
      try {
        if (allowedOrigins.length ? !allowedOrigins.includes(origin) : new URL(origin).host !== req.headers.host) {
          return respond(res, 403, 'Origin not allowed');
        }
      } catch { return respond(res, 403, 'Origin not allowed'); }
    }
    if (!req.headers['content-type']?.toLowerCase().startsWith('application/json')) return respond(res, 415, 'JSON required');
    let size = 0;
    const parts = [];
    try {
      for await (const part of req) {
        size += part.length;
        if (size > 16000) return respond(res, 413, 'Request too large');
        parts.push(part);
      }
      const edgeIp = process.env.RAILWAY_ENVIRONMENT_ID && isIP(req.headers['x-real-ip'] || '') ? req.headers['x-real-ip'] : req.socket.remoteAddress;
      const response = await fetch(new URL('/api/chat', upstream), {
        method: 'POST', body: Buffer.concat(parts), signal: AbortSignal.timeout(65000), redirect: 'error',
        headers: { 'Content-Type': 'application/json', ...(proxySecret ? { 'X-QE-Proxy-Secret': proxySecret } : {}),
          'X-QE-Client-IP': edgeIp || 'unknown' },
      });
      return respond(res, response.status, await response.text(), 'application/json; charset=utf-8');
    } catch { return respond(res, 502, JSON.stringify({ detail: 'Assistant temporarily unavailable' }), 'application/json'); }
  }
  if (!['GET', 'HEAD'].includes(req.method)) return respond(res, 405, 'Method not allowed');
  let file;
  try {
    file = resolve(root, '.' + decodeURIComponent(path));
    if (file !== root && !file.startsWith(root + sep)) return respond(res, 403, 'Forbidden');
    if (path === '/' || path === '/privacy' || path === '/terms') file = join(root, 'index.html');
    let encoding;
    const accepted = req.headers['accept-encoding'] || '';
    for (const [name, suffix] of [['br', '.br'], ['gzip', '.gz']]) {
      if (!new RegExp(`(?:^|,)\\s*${name}(?:\\s*;\\s*q=(?!0(?:\\.0*)?(?:\\s*,|\\s*$))[^,]*)?\\s*(?:,|$)`, 'i').test(accepted)) continue;
      try { if ((await stat(file + suffix)).isFile()) { encoding = { name, suffix }; break; } } catch { /* Uncompressed file. */ }
    }
    const info = await stat(encoding ? file + encoding.suffix : file);
    if (!info.isFile()) return respond(res, 404, 'Not found');
    res.writeHead(200, { ...securityHeaders, 'Content-Type': types[extname(file)] || 'application/octet-stream',
      'Content-Length': info.size, 'Vary': 'Accept-Encoding', ...(encoding ? { 'Content-Encoding': encoding.name } : {}),
      'Cache-Control': path.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    createReadStream(encoding ? file + encoding.suffix : file).on('error', () => res.destroy()).pipe(res);
  } catch { return respond(res, 404, 'Not found'); }
}).listen(Number(process.env.PORT || 3000), '::');
