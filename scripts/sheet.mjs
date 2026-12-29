// ============================================
// 生成审图长图：node scripts/sheet.mjs [--cat animals] [--id cat] [--rows 12] [--svg]
// 输出到 sheets/ 目录：每行一个作品 = 完成图 + 信息 + 每一步的累积图 + 步骤提示
// ============================================
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { loadWorks, workSvg, ROOT, parseArgs } from './lib.mjs';
import { CATEGORY_MAP } from '../src/data/categories.ts';

const args = parseArgs();
const cat = args.cat, id = args.id;
const ids = args.ids ? args.ids.split(',').map((x) => x.trim()).filter(Boolean) : null;
const rows = Number(args.rows || 9);
const outDir = join(ROOT, args.out || 'sheets');
// 不指定 --out 时才清空目录（默认目录是公共的，指定了就是某个批次的私有目录）
if (!args.out) await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
const profile = '/tmp/stroke-park-shot-' + outDir.replace(/[^a-z0-9]/gi, '').slice(-24);

let works = await loadWorks({ category: cat, id });
if (ids) works = ids.map((i) => works.find((w) => w.id === i)).filter(Boolean);
if (!works.length) { console.log('没有匹配的作品'); process.exit(0); }
const maxSteps = Math.max(...works.map((w) => w.steps.length));
const CW = 112, LEFT = 150, INFO = 200, RH = 176, TOP = 10;
const W = LEFT + INFO + CW * Math.max(maxSteps, 4) + 20;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// --finish：只看成品图的密集总览，用来快速过一遍全部作品
if (args.finish) {
  let fn = 0;
  const COLS = Number(args.cols || 12), CW2 = Number(args.cw || 118), CH = CW2 + 22;
  for (let i = 0; i < works.length; i += COLS * 16) {
    const page = works.slice(i, i + COLS * 16);
    const rows = Math.ceil(page.length / COLS);
    const W = 8 + COLS * CW2, H = 8 + rows * CH;
    let body = `<rect width="100%" height="100%" fill="#fbfbfd"/>`;
    page.forEach((w, k) => {
      const x = 8 + (k % COLS) * CW2, y = 8 + Math.floor(k / COLS) * CH;
      const col = CATEGORY_MAP[w.category]?.color ?? '#ddd';
      body += `<rect x="${x + 3}" y="${y + 3}" width="${CW2 - 10}" height="${CW2 - 10}" rx="10" fill="${col}26"/>`;
      body += `<g transform="translate(${x + 3} ${y + 3})">${workSvg(w, { size: CW2 - 10 })}</g>`;
      body += `<text x="${x + 8}" y="${y + CH - 6}" font-size="12" font-weight="700" fill="#22252e">${esc(w.name)}</text>`;
      body += `<text x="${x + CW2 - 9}" y="${y + CH - 6}" text-anchor="end" font-size="11" fill="#ff6b4a">${w.id}</text>`;
    });
    const base = join(outDir, `finish-${String(++fn).padStart(2, '0')}`);
    await writeFile(base + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`, 'utf8');
    if (!existsSync(CHROME)) { console.log(base + '.svg'); continue; }
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      `--user-data-dir=${profile}`, `--screenshot=${base}.png`, `--window-size=${W},${H}`, 'file://' + base + '.svg'],
      { stdio: 'ignore', timeout: 60000 });
    console.log(base + '.png');
  }
  process.exit(0);
}

const pages = [];
for (let i = 0; i < works.length; i += rows) pages.push(works.slice(i, i + rows));

let n = 0;
for (const page of pages) {
  const H = TOP + page.length * (RH + 12) + 10;
  let body = '';
  page.forEach((w, r) => {
    const y = TOP + r * (RH + 12);
    const col = CATEGORY_MAP[w.category]?.color ?? '#ddd';
    body += `<rect x="4" y="${y}" width="${W - 8}" height="${RH}" rx="10" fill="#ffffff" stroke="#e3e6ee"/>`;
    body += `<rect x="10" y="${y + 8}" width="128" height="128" rx="10" fill="${col}22"/>`;
    body += `<g transform="translate(10 ${y + 8})">${workSvg(w, { size: 128 })}</g>`;
    body += `<text x="${LEFT + 10}" y="${y + 24}" font-size="16" font-weight="700" fill="#22252e">${esc(w.name)}  ${esc(w.pinyin)}</text>`;
    body += `<text x="${LEFT + 10}" y="${y + 44}" font-size="12" fill="#667085">${esc(w.id)} · ${esc(w.category)} · 难度${w.difficulty} · ${w.steps.length}步</text>`;
    body += `<text x="${LEFT + 10}" y="${y + 62}" font-size="12" fill="#667085">${esc(w.desc ?? '')}</text>`;
    body += `<text x="${LEFT + 10}" y="${y + 80}" font-size="12" fill="#667085">汉字:${esc(w.hanzi ?? '-')}</text>`;
    w.steps.forEach((s, k) => {
      const x = LEFT + INFO + k * CW;
      body += `<rect x="${x + 8}" y="${y + 28}" width="96" height="96" rx="8" fill="#f6f7fb"/>`;
      // 当前这一笔用红色标出来，方便检查「这一步画了什么」
      body += `<g transform="translate(${x + 8} ${y + 28})">${workSvg({ steps: w.steps.slice(0, k + 1), __cur: k === 0 ? '#ff6b4a' : undefined }, { size: 96, full: w })}</g>`;
      if (k > 0) body += `<g transform="translate(${x + 8} ${y + 28})">${workSvg({ steps: [w.steps[k]], __cur: '#ff6b4a' }, { size: 96, full: w })}</g>`;
      body += `<circle cx="${x + 13}" cy="${y + 33}" r="9" fill="#ff6b4a"/><text x="${x + 13}" y="${y + 37.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#fff">${k + 1}</text>`;
      body += `<foreignObject x="${x + 5}" y="${y + 128}" width="104" height="44"><div xmlns="http://www.w3.org/1999/xhtml" style="font:11.5px/1.35 -apple-system,'PingFang SC',sans-serif;color:#475467">${esc(s.tip)}${s.fill ? ' ●涂黑' : ''}${s.dash ? ' ┄虚线' : ''}${s.detail ? '<br/><span style="color:#98a2b3">' + esc(s.detail) + '</span>' : ''}</div></foreignObject>`;
    });
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="#fbfbfd"/>${body}</svg>`;
  n++;
  const base = join(outDir, `${cat || id || (ids ? 'ids' : 'all')}-${String(n).padStart(2, '0')}`);
  await writeFile(base + '.svg', svg, 'utf8');
  if (args.svg) { console.log(base + '.svg'); continue; }
  if (!existsSync(CHROME)) { console.log('找不到 Chrome，只输出 SVG：' + base + '.svg'); continue; }
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${profile}`, `--screenshot=${base}.png`, `--window-size=${W},${H}`, 'file://' + base + '.svg'],
    { stdio: 'ignore', timeout: 60000 });
  console.log(base + '.png');
}
