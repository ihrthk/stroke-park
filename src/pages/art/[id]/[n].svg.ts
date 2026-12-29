// ============================================
// 步骤图文件：/art/<作品>/<第几步>.svg
// n = 0 是整幅画，1..N 是画到第 n 步的样子
// 用在：搜索引擎的结构化数据、文字版步骤、「我的」页缩略图
// ============================================
import { WORKS } from '../../../data';
import { parsePath } from '../../../lib/path';

export function getStaticPaths() {
  return WORKS.flatMap((w) =>
    [{ params: { id: w.id, n: '0' } }, ...w.steps.map((_, i) => ({ params: { id: w.id, n: String(i + 1) } }))],
  );
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// 和 Art 组件同一套算法：按整幅画的范围缩放居中，各步骤之间才能对照
const box = (steps: { d: string }[]) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of steps) {
    const b = parsePath(s.d);
    x0 = Math.min(x0, b.minX); y0 = Math.min(y0, b.minY); x1 = Math.max(x1, b.maxX); y1 = Math.max(y1, b.maxY);
  }
  const k = 94 / Math.max(x1 - x0, y1 - y0, 1);
  return { k, tx: (50 - ((x0 + x1) / 2) * k).toFixed(2), ty: (50 - ((y0 + y1) / 2) * k).toFixed(2) };
};

export function GET({ params }: { params: { id: string; n: string } }) {
  const w = WORKS.find((x) => x.id === params.id);
  if (!w) return new Response('Not found', { status: 404 });
  const n = Number(params.n);
  const shown = n === 0 ? w.steps : w.steps.slice(0, n);
  const { k, tx, ty } = box(w.steps);
  const lw = 2.6 / k;
  const lws = lw.toFixed(2);
  const body = shown
    .map(
      (s) =>
        `<path d="${esc(s.d)}" fill="${s.fill ? '#22252e' : 'none'}" stroke="#22252e" stroke-width="${lws}" stroke-linecap="round" stroke-linejoin="round"${s.dash ? ` stroke-dasharray="${(lw * 1.3).toFixed(2)} ${(lw * 1.3).toFixed(2)}"` : ''}/>`,
    )
    .join('');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="400" height="400" role="img" aria-label="${esc(`${w.name}简笔画${n ? `第 ${n} 步` : ''}`)}">` +
    `<rect width="100" height="100" fill="#fff"/><g transform="translate(${tx} ${ty}) scale(${k.toFixed(4)})">${body}</g></svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8', 'Cache-Control': 'public, max-age=31536000, immutable' } });
}
