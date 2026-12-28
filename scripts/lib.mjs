// ============================================
// 脚本公用：从 src/data/works 读取全部作品
// ============================================
import { readdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parsePath } from '../src/lib/path.ts';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const WORKS_DIR = join(ROOT, 'src', 'data', 'works');

export async function loadWorks({ category, id } = {}) {
  const files = (await readdir(WORKS_DIR)).filter((f) => f.endsWith('.ts')).sort();
  const out = [];
  for (const f of files) {
    const mod = await import(pathToFileURL(join(WORKS_DIR, f)).href);
    const w = mod.default;
    w.__file = f;
    if (category && w.category !== category) continue;
    if (id && w.id !== id) continue;
    out.push(w);
  }
  out.sort((a, b) => a.difficulty - b.difficulty || a.steps.length - b.steps.length || a.name.localeCompare(b.name, 'zh'));
  return out;
}

/** 整幅画的外框与总步数 */
export function measure(w) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const s of w.steps) {
    const i = parsePath(s.d);
    minX = Math.min(minX, i.minX); minY = Math.min(minY, i.minY);
    maxX = Math.max(maxX, i.maxX); maxY = Math.max(maxY, i.maxY);
  }
  return { minX, minY, maxX, maxY, w: maxX - minX, h: maxY - minY };
}

/** 把一组步骤渲染成 SVG 片段（不带外层 svg 标签） */
export function renderSteps(steps, { color = '#22252e', width = 2.4, fill = '#22252e' } = {}) {
  return steps
    .map(
      (s) =>
        `<path d="${s.d}" fill="${s.fill ? fill : 'none'}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${s.dash ? ' stroke-dasharray="3 3"' : ''}/>`,
    )
    .join('');
}

export function workSvg(w, { size = 120, pad = 4, bg = 'none', extra = '' } = {}) {
  const m = measure(w);
  // 主体自动居中并缩放到留出 pad 的方框里
  const span = Math.max(m.w, m.h, 1);
  const scale = (100 - pad * 2) / span;
  const tx = 50 - ((m.minX + m.maxX) / 2) * scale;
  const ty = 50 - ((m.minY + m.maxY) / 2) * scale;
  const lw = 2.4 / scale;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}">` +
    (bg !== 'none' ? `<rect width="100" height="100" fill="${bg}"/>` : '') +
    `<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${scale.toFixed(4)})">${renderSteps(w.steps, { width: lw })}</g>${extra}</svg>`
  );
}

/** 解析命令行参数：--cat=animals 和 --cat animals 都支持 */
export function parseArgs(argv = process.argv.slice(2)) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const eq = a.indexOf('=');
    if (eq > 0) out[a.slice(2, eq)] = a.slice(eq + 1);
    else {
      const next = argv[i + 1];
      if (next !== undefined && !next.startsWith('--')) { out[a.slice(2)] = next; i++; }
      else out[a.slice(2)] = '1';
    }
  }
  return out;
}
