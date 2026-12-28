// ============================================
// SVG 路径解析与采样（浏览器和 Node 通用，不依赖 DOM）
// 用途：校验数据合法性、计算外框、给「跟着画」打分提供目标点
// ============================================

export type Pt = [number, number];

export interface PathInfo {
  /** 细分后的折线点，按书写顺序 */
  points: Pt[];
  /** 子路径数量 */
  subpaths: number;
  /** 近似总长度 */
  length: number;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

const ARGS: Record<string, number> = {
  M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7, Z: 0,
};

function tokenize(d: string): [string, number[]][] {
  const out: [string, number[]][] = [];
  const re = /([MmLlHhVvQqCcAaZz])|(-?\d*\.?\d+(?:e[-+]?\d+)?)/g;
  let cur: [string, number[]] | null = null;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    if (m[1]) {
      if (cur) out.push(cur);
      cur = [m[1], []];
    } else if (cur) {
      cur[1].push(parseFloat(m[2]));
    } else {
      throw new Error('路径必须以命令字母开头');
    }
  }
  if (cur) out.push(cur);
  return out;
}

function arcToCubics(
  x1: number, y1: number, rx: number, ry: number, phi: number,
  large: number, sweep: number, x2: number, y2: number,
): number[][] {
  // 标准的 SVG 弧转三次贝塞尔算法
  if (x1 === x2 && y1 === y2) return [];
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  if (rx === 0 || ry === 0) return [[x1, y1, x1, y1, x2, y2]];
  const rad = (phi * Math.PI) / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  const dx2 = (x1 - x2) / 2, dy2 = (y1 - y2) / 2;
  const x1p = cos * dx2 + sin * dy2, y1p = -sin * dx2 + cos * dy2;
  let lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lambda > 1) {
    const s = Math.sqrt(lambda);
    rx *= s;
    ry *= s;
  }
  const sign = large === sweep ? -1 : 1;
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  const coef = sign * Math.sqrt(Math.max(0, num / den || 0));
  const cxp = coef * ((rx * y1p) / ry), cyp = coef * (-(ry * x1p) / rx);
  const cx = cos * cxp - sin * cyp + (x1 + x2) / 2;
  const cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
  const angle = (ux: number, uy: number, vx: number, vy: number) => {
    const dot = ux * vx + uy * vy;
    const len = Math.sqrt(ux * ux + uy * uy) * Math.sqrt(vx * vx + vy * vy);
    let a = Math.acos(Math.min(1, Math.max(-1, dot / len)));
    if (ux * vy - uy * vx < 0) a = -a;
    return a;
  };
  const t1 = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dt = angle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!sweep && dt > 0) dt -= 2 * Math.PI;
  if (sweep && dt < 0) dt += 2 * Math.PI;
  const segs = Math.max(1, Math.ceil(Math.abs(dt) / (Math.PI / 2)));
  const out: number[][] = [];
  for (let i = 0; i < segs; i++) {
    const a0 = t1 + (dt * i) / segs, a1 = t1 + (dt * (i + 1)) / segs;
    const alpha = (4 / 3) * Math.tan((a1 - a0) / 4);
    const p = (a: number): Pt => [cos * rx * Math.cos(a) - sin * ry * Math.sin(a) + cx, sin * rx * Math.cos(a) + cos * ry * Math.sin(a) + cy];
    const d = (a: number): Pt => [cos * -rx * Math.sin(a) - sin * ry * Math.cos(a), sin * -rx * Math.sin(a) + cos * ry * Math.cos(a)];
    const s = p(a0), e = p(a1), sd = d(a0), ed = d(a1);
    const sds: Pt = [s[0] + alpha * sd[0], s[1] + alpha * sd[1]];
    const eds: Pt = [e[0] - alpha * ed[0], e[1] - alpha * ed[1]];
    out.push([s[0], s[1], sds[0], sds[1], eds[0], eds[1], e[0], e[1]]);
  }
  return out;
}

/** 解析路径为细分折线。step 是细分的最小间距（坐标单位） */
export function parsePath(d: string, step = 0.5): PathInfo {
  const points: Pt[] = [];
  let subpaths = 0;
  let length = 0;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let cx = 0, cy = 0, sx = 0, sy = 0;

  const push = (x: number, y: number, move = false) => {
    if (move) {
      subpaths++;
    } else {
      length += Math.hypot(x - cx, y - cy);
    }
    points.push([x, y]);
    cx = x; cy = y;
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  };

  const curve = (kind: 'Q' | 'C', v: number[]) => {
    const p0: Pt = [cx, cy];
    const cps: Pt[] = [];
    for (let i = 0; i < v.length; i += 2) cps.push([v[i], v[i + 1]]);
    const p3 = cps[cps.length - 1];
    const approx = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]) + cps.reduce((s, c, i) => i ? s + Math.hypot(c[0] - cps[i - 1][0], c[1] - cps[i - 1][1]) : s, 0);
    const n = Math.max(2, Math.ceil(approx / step));
    for (let i = 1; i <= n; i++) {
      const t = i / n, u = 1 - t;
      let x: number, y: number;
      if (kind === 'Q') {
        x = u * u * p0[0] + 2 * u * t * cps[0][0] + t * t * p3[0];
        y = u * u * p0[1] + 2 * u * t * cps[0][1] + t * t * p3[1];
      } else {
        x = u * u * u * p0[0] + 3 * u * u * t * cps[0][0] + 3 * u * t * t * cps[1][0] + t * t * t * p3[0];
        y = u * u * u * p0[1] + 3 * u * u * t * cps[0][1] + 3 * u * t * t * cps[1][1] + t * t * t * p3[1];
      }
      push(x, y);
    }
  };

  for (const [cmd, raw] of tokenize(d)) {
    const n = ARGS[cmd.toUpperCase()];
    if (n === undefined) throw new Error(`不认识的路径命令：${cmd}`);
    const rel = cmd !== cmd.toUpperCase();
    if (n === 0) {
      if (raw.length) throw new Error(`Z 命令不应带参数：${cmd}${raw.join(' ')}`);
      push(sx, sy);
      continue;
    }
    if (raw.length === 0 || raw.length % n !== 0) throw new Error(`命令 ${cmd} 的参数数量不对：${raw.length} 个`);
    for (let i = 0; i < raw.length; i += n) {
      const v = raw.slice(i, i + n);
      const at = (k: number, base: number) => (rel ? base : 0) + v[k];
      const eff = i > 0 && 'Mm'.includes(cmd) ? (rel ? 'l' : 'L') : cmd;
      switch (eff.toUpperCase()) {
        case 'M': {
          const x = at(0, cx), y = at(1, cy);
          push(x, y, true);
          sx = x; sy = y;
          break;
        }
        case 'L':
          push(at(0, cx), at(1, cy));
          break;
        case 'H':
          push(at(0, cx), cy);
          break;
        case 'V':
          push(cx, at(0, cy));
          break;
        case 'Q':
          curve('Q', [at(0, cx), at(1, cy), at(2, cx), at(3, cy)]);
          break;
        case 'C':
          curve('C', [at(0, cx), at(1, cy), at(2, cx), at(3, cy), at(4, cx), at(5, cy)]);
          break;
        case 'A': {
          const x2 = at(5, cx), y2 = at(6, cy);
          for (const c of arcToCubics(cx, cy, v[0], v[1], v[2], v[3] ? 1 : 0, v[4] ? 1 : 0, x2, y2))
            curve('C', [c[2], c[3], c[4], c[5], c[6], c[7]]);
          break;
        }
      }
    }
  }
  if (!points.length) throw new Error('空路径');
  return { points, subpaths, length, minX, minY, maxX, maxY };
}
