// ============================================
// 本地预览服务器：npm run preview   （或 node scripts/serve.mjs 4321）
// 和线上一致：挂在 /stroke-park/ 下，找不到的页面显示 404.html
// ============================================
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { ROOT } from './lib.mjs';

const port = Number(process.argv[2] || 4321);
// 从站点配置里读子路径，和正式构建保持一致
const BASE = /base:\s*['"]([^'"]+)['"]/.exec(await readFile(join(ROOT, 'astro.config.mjs'), 'utf8'))?.[1] ?? '/';
const PREFIX = BASE.endsWith('/') ? BASE : BASE + '/';
// 站点文件整体在 dist/<子路径>/ 下（见 postbuild.mjs）
const ROOT_DIR = join(ROOT, 'dist', BASE.replace(/^\/|\/$/g, ''));

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

createServer(async (req, res) => {
  const send = (code, body, type = 'text/html; charset=utf-8') => {
    res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
  };
  const notFound = async () => send(404, await readFile(join(ROOT_DIR, '404.html')));
  try {
    const reqPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    // 站点挂在 PREFIX 下，别的路径一律 404
    if (!reqPath.startsWith(PREFIX)) return notFound();
    const rel = reqPath.slice(PREFIX.length);
    if (rel.split('/').some((seg) => seg === '..')) return send(403, '禁止访问');
    let file = join(ROOT_DIR, rel);
    let s = await stat(file).catch(() => null);
    if (s?.isDirectory()) {
      if (!reqPath.endsWith('/')) {
        res.writeHead(301, { Location: reqPath + '/' });
        return res.end();
      }
      file = join(file, 'index.html');
      s = await stat(file).catch(() => null);
    }
    if (!s) return notFound();
    const body = await readFile(file);
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file)] || 'application/octet-stream',
      'Content-Length': body.length,
      'Cache-Control': 'no-store',
    });
    res.end(body);
  } catch (e) {
    send(500, String(e));
  }
}).listen(port, () => console.log(`预览：http://localhost:${port}${PREFIX}`));
