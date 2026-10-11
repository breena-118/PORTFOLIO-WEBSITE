import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { build } from './scripts/build.mjs';
import projectHandler from './api/projects.js';
import profileHandler from './api/profile.js';
import contactHandler from './api/contact.js';

try { process.loadEnvFile(); } catch (error) { if (error.code !== 'ENOENT') throw error; }
const root = resolve(import.meta.dirname, 'dist');
try { await stat(resolve(root, 'index.html')); } catch { await build(); }
const api = new Map([['/api/projects', projectHandler], ['/api/profile', profileHandler], ['/api/contact', contactHandler]]);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.pdf':'application/pdf','.xml':'application/xml; charset=utf-8'};
const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  try {
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname.length > 1 && pathname.endsWith('/')) pathname = pathname.slice(0, -1);
    if (api.has(pathname)) return await api.get(pathname)(req, res);
    if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405, {Allow:'GET, HEAD'}); return res.end('Method not allowed'); }
    if (pathname.includes('\0')) { res.writeHead(400); return res.end('Invalid path'); }
    let file = pathname === '/' ? 'index.html' : pathname.slice(1);
    if (!extname(file)) file += '.html';
    let absolute = resolve(root, file);
    if (!absolute.startsWith(root + sep)) { res.writeHead(403); return res.end('Forbidden'); }
    let data;
    try { data = await readFile(absolute); }
    catch { absolute = resolve(root, '404.html'); data = await readFile(absolute); res.statusCode = 404; }
    res.setHeader('Content-Type', types[extname(absolute)] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch { if (!res.headersSent) res.writeHead(500); res.end('Something went wrong.'); }
});
const portIndex = process.argv.indexOf('--port');
const port = Number(portIndex >= 0 ? process.argv[portIndex + 1] : process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Invalid port');
server.listen(port, '0.0.0.0', () => console.log('Portfolio running at http://localhost:' + server.address().port));
