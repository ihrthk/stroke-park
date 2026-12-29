// ============================================
// 构建后处理：站点挂在 yunxiao.love/stroke-park/ 下，
// 所以要把 dist 里的所有文件整体挪进 dist/stroke-park/
// ============================================
import { rename, readdir, mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { ROOT } from './lib.mjs';

const dist = join(ROOT, 'dist');
const sub = join(dist, 'stroke-park');
if (existsSync(sub)) await rm(sub, { recursive: true, force: true });
await mkdir(sub);
for (const f of await readdir(dist)) {
  if (f === 'stroke-park') continue;
  await rename(join(dist, f), join(sub, f));
}

// 缓存规则：带指纹的脚本和步骤图可以长期缓存
await writeFile(
  join(sub, '_headers'),
  [
    '# 一笔画 Stroke Park：静态资源缓存规则',
    '/_astro/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/art/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/icons/*',
    '  Cache-Control: public, max-age=604800',
    '/og/*',
    '  Cache-Control: public, max-age=604800',
    '/hanzi/*',
    '  Cache-Control: public, max-age=604800',
    '/favicon.svg',
    '  Cache-Control: public, max-age=604800',
    '/site.webmanifest',
    '  Content-Type: application/manifest+json',
    '',
  ].join('\n'),
);
console.log('已把站点放进 dist/stroke-park/，并写入缓存规则');
