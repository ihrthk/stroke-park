// ============================================
// 构建后处理：站点挂在 yunxiao.love/stroke-park/ 下，
// 所以要把 dist 里的所有文件整体挪进 dist/stroke-park/
// ============================================
import { rename, readdir, mkdir, copyFile, rm } from 'node:fs/promises';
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

// 找不到页面时显示的内容要放在根目录，Cloudflare 才会认
await copyFile(join(sub, '404.html'), join(dist, '404.html'));

console.log('已把站点放进 dist/stroke-park/');
