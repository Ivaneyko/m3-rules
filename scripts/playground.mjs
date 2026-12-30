#!/usr/bin/env node
// Serves playground/ on the loopback address only.
//
//   npm run playground            (port 4173, or PORT=…)
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'playground');
// The theme builder's colour library, installed by npm install.
const VENDOR = '/vendor/material-color-utilities/';
const LIBRARY = resolve(ROOT, '..', 'node_modules', '@material', 'material-color-utilities');
const PORT = Number(process.env.PORT) || 4173;
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const root = path.startsWith(VENDOR) ? LIBRARY : ROOT;
    const file = join(root, root === LIBRARY ? path.slice(VENDOR.length) : path === '/' ? 'index.html' : path);
    if (!file.startsWith(root + sep)) throw new Error('outside root');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': `${TYPES[extname(file)] ?? 'application/octet-stream'}; charset=utf-8`, 'cache-control': 'no-store' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain' });
    res.end('Not found');
  }
}).listen(PORT, '127.0.0.1', () => console.log(`playground: http://127.0.0.1:${PORT}`));
