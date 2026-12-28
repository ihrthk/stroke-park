// ============================================
// 构建前准备：把作品用到的汉字笔顺数据复制到 public/hanzi/
// ============================================
import { copyFile, mkdir, rm, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { existsSync } from 'node:fs';
import { ROOT, WORKS_DIR } from './lib.mjs';

const src = join(ROOT, 'node_modules', 'hanzi-writer-data');
const dest = join(ROOT, 'public', 'hanzi');
await rm(dest, { recursive: true, force: true });
await mkdir(dest, { recursive: true });

const chars = new Set();
for (const f of await readdir(WORKS_DIR)) {
  if (!f.endsWith('.ts')) continue;
  const w = (await import(new URL(`../src/data/works/${f}`, import.meta.url).href)).default;
  if (w.hanzi) for (const c of w.hanzi) if (!/\s/.test(c)) chars.add(c);
}
let missing = 0;
for (const c of chars) {
  const file = join(src, `${c}.json`);
  if (!existsSync(file)) { console.warn(`  没有这个字的笔顺数据：${c}`); missing++; continue; }
  await copyFile(file, join(dest, `${c}.json`));
}
console.log(`已复制 ${chars.size - missing} 个汉字的笔顺数据到 public/hanzi/`);
