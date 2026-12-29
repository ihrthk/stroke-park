// ============================================
// 生成站点图标和分享图：node scripts/assets.mjs
// 用无头 Chrome 把 SVG 模板渲染成 PNG（与日常用的 Chrome 互不影响）
// ============================================
import { writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { loadWorks, workSvg, ROOT, measure } from './lib.mjs';
import { CATEGORIES } from '../src/data/categories.ts';

const works = await loadWorks();
const steps = works.reduce((s, w) => s + w.steps.length, 0);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const tmp = join(ROOT, '.og-tmp');
await mkdir(tmp, { recursive: true });

const shoot = async (name, svg, w, h, out) => {
  const f = join(tmp, `${name}.svg`);
  await writeFile(f, svg, 'utf8');
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--user-data-dir=${join(tmp, 'profile')}`, `--screenshot=${out}`, `--window-size=${w},${h}`, 'file://' + f],
    { stdio: 'ignore', timeout: 60000 });
  console.log('生成', out);
};

// ---------- 图标 ----------
const icon = (size, extra = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">${extra}
  <rect width="100" height="100" fill="#ffc94d"/>
  <rect x="10" y="10" width="80" height="80" rx="22" fill="none" stroke="#22252e" stroke-width="5"/>
  <path d="M27 76 L32 57 L62 27 Q66 23 70 27 L74 31 Q78 35 74 39 L44 69 Z" fill="#ff6b4a" stroke="#22252e" stroke-width="5" stroke-linejoin="round"/>
  <path d="M57 32 L69 44" fill="none" stroke="#22252e" stroke-width="5" stroke-linecap="round"/></svg>`;
await shoot('icon-192', icon(192), 192, 192, join(ROOT, 'public/icons/icon-192.png'));
await shoot('icon-512', icon(512), 512, 512, join(ROOT, 'public/icons/icon-512.png'));
await shoot('icon-180', icon(180), 180, 180, join(ROOT, 'public/icons/apple-touch-icon.png'));

// ---------- 分享图 1200×630 ----------
const sticker = (w, color, x, y, rot, size) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect width="${size}" height="${size}" rx="34" fill="${color}" stroke="#22252e" stroke-width="6"/>
    <g transform="translate(14 14)">${workSvg(w, { size: size - 28, pad: 6 })}</g></g>`;

const pick = (list) => [list[Math.floor(list.length * 0.2)], list[Math.floor(list.length * 0.5)], list[Math.floor(list.length * 0.8)]].filter(Boolean);

const og = (title, sub, chips, trio) => {
  const [a, b, c] = trio;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#22252e" opacity="0.08"/></pattern></defs>
  <rect width="1200" height="630" fill="#fffaf0"/><rect width="1200" height="630" fill="url(#dots)"/>
  <rect x="16" y="16" width="1168" height="598" rx="40" fill="none" stroke="#22252e" stroke-width="6"/>
  <g transform="translate(80 92) rotate(-6)">
    <rect width="92" height="92" rx="26" fill="#ffc94d" stroke="#22252e" stroke-width="6"/>
    <path d="M24 70 L29 51 L58 22 Q62 18 66 22 L70 26 Q74 30 70 34 L41 63 Z" fill="#ff6b4a" stroke="#22252e" stroke-width="5" stroke-linejoin="round"/>
  </g>
  <text x="192" y="168" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="104" font-weight="900" fill="#22252e">${title}</text>
  <text x="84" y="268" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="36" font-weight="600" fill="#475467">${sub}</text>
  <path d="M84 300 Q200 292 330 298 T560 296" fill="none" stroke="#ffc94d" stroke-width="12" stroke-linecap="round"/>
  ${chips.map((t, i) => `<g transform="translate(${84 + i * 250} 348)">
    <rect width="230" height="62" rx="31" fill="#fff" stroke="#22252e" stroke-width="5"/>
    <text x="115" y="42" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="27" font-weight="800" fill="#22252e">${t}</text>
    <rect x="6" y="6" width="230" height="62" rx="31" fill="none" stroke="#22252e" stroke-width="5"/></g>`).join('')}
  <text x="84" y="520" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="26" font-weight="700" fill="#8a94a6">yunxiao.love/stroke-park</text>
  ${a ? sticker(a, '#ff8fab', 650, 96, -7, 250) : ''}
  ${b ? sticker(b, '#2ec4b6', 870, 250, 6, 280) : ''}
  ${c ? sticker(c, '#ffc94d', 640, 330, -3, 220) : ''}
</svg>`;
};

await shoot('og-default', og('一笔画', '一笔一笔，把喜欢的东西画出来', [`${works.length} 个作品`, `${steps} 个步骤`, '免费 · 不用注册'], pick(works)), 1200, 630, join(ROOT, 'public/og/default.png'));
for (const c of CATEGORIES) {
  const list = works.filter((w) => w.category === c.id);
  if (!list.length) continue;
  await shoot(`og-${c.id}`, og(c.seo, c.intro.length > 26 ? `${c.intro.slice(0, 25)}…` : c.intro, [`${list.length} 个作品`, '分步骤 · 有动画', '免费 · 不用注册'], pick(list)), 1200, 630, join(ROOT, 'public/og', `${c.id}.png`));
}
void measure;
