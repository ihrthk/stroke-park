// ============================================
// 校验全部作品数据：node scripts/validate.mjs
// 有错误时退出码为 1
// ============================================
import { measure, loadWorks, LOAD_ERRORS, ROOT, parseArgs } from './lib.mjs';
import { CATEGORIES } from '../src/data/categories.ts';
import { parsePath } from '../src/lib/path.ts';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

const cats = new Set(CATEGORIES.map((c) => c.id));
// --ids a,b,c：只检查指定作品
const idsArg = parseArgs().ids || '';
const only = idsArg ? new Set(idsArg.split(',').map((x) => x.trim())) : null;
const works = await loadWorks();
// 只要别人写到一半的文件不在我要检查的范围内，就不拿它的加载错误来烦我
for (const e of LOAD_ERRORS) {
  const f = e.split(':')[0].replace(/\.ts$/, '');
  if (!only || only.has(f)) errors.push(e);
}
const files = only ? [] : (await readdir(join(ROOT, 'src', 'data', 'works'))).filter((f) => f.endsWith('.ts'));
const errors = [];
const warns = [];
const ids = new Map();
const stepRange = { 1: [3, 5], 2: [5, 8], 3: [7, 10], 4: [9, 13], 5: [12, 22] };
const basicsRange = [1, 4];

for (const w of works) {
  const tag = `${w.__file}(${w.id ?? '?'})`;
  const err = (m) => errors.push(`${tag}: ${m}`);
  const warn = (m) => warns.push(`${tag}: ${m}`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.id ?? '')) err('id 只能用小写字母、数字和连字符');
  if (w.__file !== `${w.id}.ts`) err(`文件名应为 ${w.id}.ts`);
  if (ids.has(w.id)) err(`id 重复，已出现在 ${ids.get(w.id)}`);
  ids.set(w.id, w.__file);
  for (const k of ['name', 'pinyin', 'en', 'desc']) if (!w[k] || typeof w[k] !== 'string') err(`缺少 ${k}`);
  if (!cats.has(w.category)) err(`分类不合法：${w.category}`);
  if (!(w.difficulty >= 1 && w.difficulty <= 5)) err('difficulty 必须是 1-5');
  if (!Array.isArray(w.steps) || !w.steps.length) { err('没有步骤'); continue; }
  if (w.hanzi && ![...w.hanzi].length > 2) err('hanzi 最多 2 个字');
  if (w.hanzi && /[A-Za-z ]/.test(w.name) === false && !w.hanzi.split('').every((c) => w.name.includes(c))) warn(`汉字「${w.hanzi}」不在名称「${w.name}」里`);
  const [lo, hi] = w.category === 'basics' ? basicsRange : (stepRange[w.difficulty] ?? [0, 99]);
  if (w.steps.length < lo || w.steps.length > hi) warn(`难度 ${w.difficulty} 有 ${w.steps.length} 步，建议 ${lo}-${hi} 步`);
  w.steps.forEach((s, i) => {
    const n = i + 1;
    if (!s.tip || typeof s.tip !== 'string') err(`第 ${n} 步缺少 tip`);
    else if ([...s.tip].length > 18) err(`第 ${n} 步 tip 太长（${[...s.tip].length} 字）：${s.tip}`);
    try {
      const p = parsePath(s.d);
      if (p.length < 0.8) err(`第 ${n} 步太短`);
      if (s.fill && (s.d.match(/[Zz]/g) || []).length !== p.subpaths) err(`第 ${n} 步要涂黑，但每条子路径都必须闭合（以 Z 结尾）`);
      if (p.subpaths > 6) err(`第 ${n} 步有 ${p.subpaths} 条子路径，超过 6 条`);
      if (p.minX < 3 || p.minY < 3 || p.maxX > 97 || p.maxY > 97) err(`第 ${n} 步超出画布：${[p.minX, p.minY, p.maxX, p.maxY].map((v) => v.toFixed(1)).join(',')}`);
      if (Number.isNaN(p.minX + p.minY + p.maxX + p.maxY)) err(`第 ${n} 步出现 NaN`);
    } catch (e) { err(`第 ${n} 步路径无法解析：${e.message}`); }
  });
  try {
    const m = measure(w);
    if (w.category === 'basics') {
      // 基础线条练习本来就又细又长，只要求横向铺开、位置居中
      if (m.w < 50) err(`练习太短：宽 ${m.w.toFixed(0)}，建议横向占 60 以上`);
    } else {
      if (m.w < 34 || m.h < 34) warn(`主体偏小：${m.w.toFixed(0)}×${m.h.toFixed(0)}，建议占画面 55-80`);
      if (m.w < 20 || m.h < 20) err(`主体太小：${m.w.toFixed(0)}×${m.h.toFixed(0)}`);
    }
    if (Math.abs((m.minX + m.maxX) / 2 - 50) > 12 || Math.abs((m.minY + m.maxY) / 2 - 50) > 12)
      warn(`主体不居中，中心在 (${((m.minX + m.maxX) / 2).toFixed(0)},${((m.minY + m.maxY) / 2).toFixed(0)})`);
  } catch { /* 已在上面报错 */ }
}

for (const f of files) if (![...ids.values()].includes(f)) warns.push(`${f}: 没有被加载（缺少 default 导出？）`);
console.log(`共 ${works.length} 个作品，${works.reduce((s, w) => s + w.steps.length, 0)} 步`);
for (const w of warns) console.log('  警告  ' + w);
for (const e of errors) console.log('  错误  ' + e);
if (errors.length) { console.log(`\n${errors.length} 个错误`); process.exit(1); }
console.log(warns.length ? `\n通过，${warns.length} 条警告` : '\n全部通过');
