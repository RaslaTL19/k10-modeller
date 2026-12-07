// Local-only runner: executes the real middleware.ts in front of a tiny
// static file server, without linking a Vercel project.
// Usage: node scripts/local-dev.mjs [port]      (Node >= 22.18)
// Reads NOTES_ACCESS_CODE from .env.local (gitignored) if not already set.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const port = Number(process.argv[2] ?? 3210);

const envFile = join(root, '.env.local');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2];
  }
}

const { default: middleware } = await import('../middleware.ts');
const vercelHeaders = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
  .headers.flatMap((rule) => rule.headers);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
};

async function resolveFile(pathname) {
  const rel = normalize(decodeURIComponent(pathname)).replace(/^([/\\])+/, '');
  if (rel.split(/[/\\]/).some((part) => part.startsWith('.'))) return null; // no dotfiles
  let file = join(root, rel);
  if (file !== root && !file.startsWith(root + sep)) return null;
  const info = await stat(file).catch(() => null);
  if (info?.isDirectory()) file = join(file, 'index.html'); // never a listing
  else if (!info) return null;
  return (await stat(file).catch(() => null))?.isFile() ? file : null;
}

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host ?? 'localhost'}`);
  const gate = await middleware(new Request(url, { method: 'GET', headers: req.headers }));

  if (gate.headers.get('x-middleware-next') !== '1') {
    res.writeHead(gate.status, Object.fromEntries(gate.headers));
    return res.end(await gate.text());
  }

  const headers = {};
  for (const { key, value } of vercelHeaders) headers[key.toLowerCase()] = value;
  for (const [key, value] of gate.headers) if (key !== 'x-middleware-next') headers[key] = value;

  const file = await resolveFile(url.pathname).catch(() => null);
  if (!file) {
    res.writeHead(404, { ...headers, 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not Found\n');
  }
  res.writeHead(200, { ...headers, 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(await readFile(file));
}).listen(port, '127.0.0.1', () => console.log(`K10-noter local: http://127.0.0.1:${port}/`));
