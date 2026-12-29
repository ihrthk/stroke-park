// ============================================
// 跟着画：在底稿上临摹，画完打分
// ============================================

import type { Step } from '../data/kit';
import { getStroke } from 'perfect-freehand';
import { parsePath } from './path';

export type TraceMode = 'copy' | 'blind';

export interface TraceResult {
  score: number;
  /** 目标线条被画到的比例 0-1 */
  coverage: number;
  /** 画得准的比例 0-1 */
  accuracy: number;
}

type Pt = [number, number];

const TOL = 4.6; // 容差：离目标线多远以内算画到了（画布为 100）
const CELL = 6;
const INK = '#2f6fed'; // 孩子的笔：蓝色，和黑色底稿分得清

/** 把一组步骤的目标线条变成均匀的采样点 */
export function targetPoints(steps: Step[], step = 0.6): Pt[] {
  const out: Pt[] = [];
  for (const s of steps) {
    if (s.fill) continue; // 实心小点不要求临摹
    for (const p of parsePath(s.d, step).points) out.push(p);
  }
  return out;
}

/** 把点放进网格，方便查「附近有没有点」 */
function index(pts: Pt[]): Map<number, Pt[]> {
  const m = new Map<number, Pt[]>();
  for (const p of pts) {
    const k = Math.floor(p[0] / CELL) * 4096 + Math.floor(p[1] / CELL);
    const arr = m.get(k);
    if (arr) arr.push(p);
    else m.set(k, [p]);
  }
  return m;
}

function nearest(grid: Map<number, Pt[]>, x: number, y: number, maxR: number): number {
  const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
  const reach = Math.ceil(maxR / CELL);
  let best = Infinity;
  for (let i = -reach; i <= reach; i++)
    for (let j = -reach; j <= reach; j++) {
      const arr = grid.get((cx + i) * 4096 + cy + j);
      if (!arr) continue;
      for (const p of arr) {
        const d = Math.hypot(p[0] - x, p[1] - y);
        if (d < best) best = d;
      }
    }
  return best;
}

/** 打分：画全了占 65 分 + 画准了占 35 分 */
export function score(user: Pt[], target: Pt[]): TraceResult {
  if (user.length < 2 || !target.length) return { score: 0, coverage: 0, accuracy: 0 };
  const ug = index(user);
  let hit = 0;
  for (const t of target) if (nearest(ug, t[0], t[1], TOL) <= TOL) hit++;
  const coverage = hit / target.length;
  const tg = index(target);
  const stride = Math.max(1, Math.floor(user.length / 900));
  let acc = 0, n = 0;
  for (let i = 0; i < user.length; i += stride) {
    acc += Math.max(0, 1 - nearest(tg, user[i][0], user[i][1], TOL * 2) / (TOL * 2));
    n++;
  }
  const accuracy = acc / n;
  return { score: Math.round(100 * (0.65 * coverage + 0.35 * accuracy)), coverage, accuracy };
}

/** 目标线条上还没被画到的点（用来提示「这里漏了」） */
export function uncovered(user: Pt[], target: Pt[]): Pt[] {
  if (user.length < 2) return target;
  const ug = index(user);
  return target.filter((t) => nearest(ug, t[0], t[1], TOL) > TOL);
}

export const starsOf = (s: number) => (s >= 90 ? 3 : s >= 75 ? 2 : s >= 50 ? 1 : 0);

export const verdictOf = (s: number) =>
  s >= 90 ? '画得太棒了！' : s >= 75 ? '画得很好！' : s >= 50 ? '不错，再描准一点会更好' : '慢慢沿着线画，再来一次吧';

// ----------------------------------------
// 画板：两层画布，底层是画完的笔，顶层是正在画的那一笔
// ----------------------------------------
export interface Board {
  /** 所有落笔点（0-100 坐标），打分用 */
  points(): Pt[];
  /** 笔画数 */
  readonly count: number;
  undo(): void;
  clear(): void;
  destroy(): void;
}

export function mountBoard(stage: HTMLElement, onChange?: () => void): Board {
  const base = document.createElement('canvas');
  const live = document.createElement('canvas');
  base.className = live.className = 'ink-canvas';
  base.setAttribute('aria-hidden', 'true');
  live.setAttribute('aria-hidden', 'true');
  stage.append(base, live);
  const bctx = base.getContext('2d')!;
  const lctx = live.getContext('2d')!;
  const strokes: Pt[][] = [];
  let cur: Pt[] | null = null;
  let size = 1;
  let dpr = 1;

  const outline = (pts: Pt[]) =>
    getStroke(
      pts.map(([x, y]) => ({ x, y, pressure: 0.5 })),
      { size: 2.8, thinning: 0.2, smoothing: 0.5, streamline: 0.4, simulatePressure: false },
    );

  const draw = (ctx: CanvasRenderingContext2D, pts: Pt[]) => {
    if (pts.length < 2) {
      if (!pts.length) return;
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc((pts[0][0] / 100) * size, (pts[0][1] / 100) * size, size * 0.014, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    const o = outline(pts);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo((o[0][0] / 100) * size, (o[0][1] / 100) * size);
    for (let i = 1; i < o.length; i++) ctx.lineTo((o[i][0] / 100) * size, (o[i][1] / 100) * size);
    ctx.closePath();
    ctx.fill();
  };

  const repaintBase = () => {
    bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bctx.clearRect(0, 0, size, size);
    for (const s of strokes) draw(bctx, s);
  };

  const resize = () => {
    size = Math.max(1, stage.getBoundingClientRect().width);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const c of [base, live]) {
      c.width = Math.round(size * dpr);
      c.height = Math.round(size * dpr);
    }
    repaintBase();
    if (cur) draw(lctx, cur);
  };

  const toXY = (e: PointerEvent): Pt => {
    const r = live.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
  };

  const down = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (cur) return;
    e.preventDefault();
    try { live.setPointerCapture(e.pointerId); } catch { /* 个别环境不支持指针捕获，不影响画 */ }
    cur = [toXY(e)];
    strokes.push(cur);
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lctx.clearRect(0, 0, size, size);
    draw(lctx, cur);
    let dirty = false;
    const move = (ev: PointerEvent) => {
      if (!cur) return;
      const p = toXY(ev);
      const l = cur[cur.length - 1];
      if (Math.hypot(p[0] - l[0], p[1] - l[1]) < 0.2) return;
      cur.push(p);
      dirty = true;
    };
    const loop = () => {
      if (!cur) return;
      if (dirty) {
        dirty = false;
        lctx.clearRect(0, 0, size, size);
        draw(lctx, cur);
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    const up = () => {
      live.removeEventListener('pointermove', move);
      live.removeEventListener('pointerup', up);
      live.removeEventListener('pointercancel', up);
      if (!cur) return;
      const done = cur;
      cur = null;
      lctx.clearRect(0, 0, size, size);
      draw(bctx, done);
      onChange?.();
    };
    live.addEventListener('pointermove', move);
    live.addEventListener('pointerup', up);
    live.addEventListener('pointercancel', up);
  };

  live.addEventListener('pointerdown', down);
  new ResizeObserver(resize).observe(stage);
  resize();

  return {
    get count() {
      return strokes.length;
    },
    points: () => strokes.flat(),
    undo() {
      strokes.pop();
      repaintBase();
      onChange?.();
    },
    clear() {
      strokes.length = 0;
      repaintBase();
      onChange?.();
    },
    destroy() {
      base.remove();
      live.remove();
    },
  };
}
