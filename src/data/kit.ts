// ============================================
// 作品数据格式与画图辅助函数
// 坐标系：0..100，原点在左上角，y 向下
// 角度：顺时针，0° 正右，90° 正下，180° 正左，270° 正上
// ============================================

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type CategoryId =
  | 'animals'
  | 'fruit'
  | 'food'
  | 'transport'
  | 'nature'
  | 'people'
  | 'things'
  | 'festival'
  | 'basics';

// ----------------------------------------
// 一步 = 一笔（或同时画下的几笔）
// ----------------------------------------
export interface Step {
  /** SVG 路径 */
  d: string;
  /** 一句话提示，口语化，不超过 16 字 */
  tip: string;
  /** 补充说明，给家长看的 1-2 句 */
  detail?: string;
  /** 虚线（地面线、辅助线） */
  dash?: boolean;
  /** 画完后涂黑（眼珠、鼻头） */
  fill?: boolean;
}

export interface Work {
  /** 唯一英文 id，也是网址 */
  id: string;
  name: string;
  /** 带声调的拼音 */
  pinyin: string;
  en: string;
  category: CategoryId;
  tags?: string[];
  difficulty: Difficulty;
  /** 这个作品对应的 1-2 个汉字，用于「写一写」 */
  hanzi?: string;
  /** 一句话介绍 */
  desc: string;
  /** 小知识，画完讲给孩子听 */
  fact?: string;
  steps: Step[];
}

// ----------------------------------------
// 基础拼接
// ----------------------------------------
const r1 = (n: number) => Math.round(n * 10) / 10;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** 椭圆上一点 */
const on = (cx: number, cy: number, rx: number, ry: number, deg: number): [number, number] => [
  r1(cx + rx * Math.cos(rad(deg))),
  r1(cy + ry * Math.sin(rad(deg))),
];
const xy = ([x, y]: [number, number]) => `${x} ${y}`;

/** 圆上一点的坐标，方便把零件精确接在圆上 */
export const pt = (cx: number, cy: number, r: number, deg: number): [number, number] =>
  on(cx, cy, r, r, deg);

export const M = (x: number, y: number) => `M${r1(x)} ${r1(y)}`;
export const L = (...coords: number[]) =>
  'L' +
  Array.from({ length: coords.length / 2 }, (_, i) => `${r1(coords[i * 2])} ${r1(coords[i * 2 + 1])}`).join(
    ' ',
  );
export const Q = (cx: number, cy: number, x: number, y: number) =>
  `Q${r1(cx)} ${r1(cy)} ${r1(x)} ${r1(y)}`;
export const C = (a: number, b: number, c: number, d: number, x: number, y: number) =>
  `C${r1(a)} ${r1(b)} ${r1(c)} ${r1(d)} ${r1(x)} ${r1(y)}`;
export const Z = 'Z';
export const join = (...parts: string[]) => parts.join('');

// ----------------------------------------
// 常用形状（返回完整的 path 片段）
// ----------------------------------------

/** 椭圆弧：从 deg0 画到 deg1，角度增加为顺时针；跨度 ≥360° 自动闭合成整圈 */
export function earc(cx: number, cy: number, rx: number, ry: number, deg0: number, deg1: number): string {
  const span = deg1 - deg0;
  if (Math.abs(span) >= 360) {
    const mid = deg0 + span / 2;
    return (
      `M${xy(on(cx, cy, rx, ry, deg0))} A${r1(rx)} ${r1(ry)} 0 0 1 ${xy(on(cx, cy, rx, ry, mid))} ` +
      `A${r1(rx)} ${r1(ry)} 0 0 1 ${xy(on(cx, cy, rx, ry, deg0))} Z`
    );
  }
  const large = Math.abs(span) > 180 ? 1 : 0;
  const sweep = span > 0 ? 1 : 0;
  return `M${xy(on(cx, cy, rx, ry, deg0))} A${r1(rx)} ${r1(ry)} 0 ${large} ${sweep} ${xy(
    on(cx, cy, rx, ry, deg1),
  )}`;
}

/** 圆：从顶点起笔，顺时针一整圈 */
export const circle = (cx: number, cy: number, r: number) => earc(cx, cy, r, r, 270, 630);

/** 椭圆：从顶点起笔，顺时针一整圈 */
export const ellipse = (cx: number, cy: number, rx: number, ry: number) => earc(cx, cy, rx, ry, 270, 630);

/** 圆弧：deg0 到 deg1。例：arc(50,50,12,0,180) 是下半个圆 */
export const arc = (cx: number, cy: number, r: number, deg0: number, deg1: number) =>
  earc(cx, cy, r, r, deg0, deg1);

/** 直线 */
export const line = (x1: number, y1: number, x2: number, y2: number) => `${M(x1, y1)} ${L(x2, y2)}`;

/** 多边形，自动闭合 */
export const poly = (coords: number[]) => `${M(coords[0], coords[1])} ${L(...coords.slice(2))} Z`;

/** 圆角矩形：从左上圆角末端起笔，顺时针 */
export function roundRect(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.min(r, w / 2, h / 2);
  const k = (px: number, py: number) => `A${r1(r)} ${r1(r)} 0 0 1 ${r1(px)} ${r1(py)}`;
  return (
    `${M(x + r, y)} H${r1(x + w - r)} ${k(x + w, y + r)} V${r1(y + h - r)} ${k(x + w - r, y + h)} ` +
    `H${r1(x + r)} ${k(x, y + h - r)} V${r1(y + r)} ${k(x + r, y)} Z`
  );
}

/** 五角星（或多角星）：从顶点起笔，顺时针 */
export function star(cx: number, cy: number, R: number, points = 5, inner = 0.42): string {
  const r = R * inner;
  let d = `M${xy(pt(cx, cy, R, 270))}`;
  for (let i = 1; i <= points * 2; i++) {
    const a = 270 + (i * 180) / points;
    d += ` ${L(...pt(cx, cy, i % 2 ? r : R, a))}`;
  }
  return d + ' Z';
}

/** 波浪线：从 (x,y) 向右，先向上弯。w 总宽，amp 波高，n 完整波数 */
export function wave(x: number, y: number, w: number, amp: number, n = 2): string {
  const hw = w / (n * 2);
  let d = M(x, y);
  for (let i = 0; i < n * 2; i++) {
    const up = i % 2 === 0;
    d += ` ${Q(x + hw * (i + 0.5), y + (up ? -amp * 2 : amp * 2), x + hw * (i + 1), y)}`;
  }
  return d;
}

/** 锯齿线：从 (x,y) 向右，先向上跳。w 总宽，h 齿高，n 齿数 */
export function zigzag(x: number, y: number, w: number, h: number, n = 4): string {
  const tw = w / n;
  let d = M(x, y);
  for (let i = 0; i < n; i++) d += ` ${L(x + tw * (i + 0.5), y - h, x + tw * (i + 1), y)}`;
  return d;
}

/** 水滴 / 树叶形：尖朝上，底是半圆 */
export function drop(cx: number, y: number, w: number, h: number): string {
  const r = w / 2;
  return (
    `${M(cx, y)} ${C(cx + r * 0.9, y + h * 0.35, cx + r, y + h - r, cx + r, y + h - r)} ` +
    `A${r1(r)} ${r1(r)} 0 0 1 ${r1(cx - r)} ${r1(y + h - r)} ` +
    `${C(cx - r, y + h - r, cx - r * 0.9, y + h * 0.35, cx, y)} Z`
  );
}

/** 花瓣 / 叶子 / 火焰：从圆上 (a-half)° 出发，尖端正对 a°、离圆心 r1，回到 (a+half)° */
export function petal(
  cx: number, cy: number, r0: number, r1: number, a: number, half = 26,
): string {
  const [x0, y0] = pt(cx, cy, r0, a - half);
  const [x1, y1] = pt(cx, cy, r0, a + half);
  const [tx, ty] = pt(cx, cy, r1, a);
  const [ax, ay] = pt(cx, cy, r1 * 0.8, a - half * 0.95);
  const [bx, by] = pt(cx, cy, r1 * 0.8, a + half * 0.95);
  return `${M(x0, y0)} ${Q(ax, ay, tx, ty)} ${Q(bx, by, x1, y1)}`;
}

/**
 * 凸弧：从 A 画到 B，弧向「行进方向的左边」鼓起，半径 r。
 * 例：bulge(30,40, 50,40, 10) 是一个向上的拱；A、B 换个方向就变成向下
 * 用来画耳朵、鱼鳍、山丘、帽檐、嘴唇
 */
export function bulge(ax: number, ay: number, bx: number, by: number, r: number): string {
  const dx = bx - ax, dy = by - ay;
  const c = Math.hypot(dx, dy);
  if (c === 0) return M(ax, ay);
  // 半径比弦的一半还小，画不成弧，退化为直线
  if (c / 2 > r + 1e-9) return `${M(ax, ay)} ${L(bx, by)}`;
  const h = Math.sqrt(Math.max(0, r * r - (c / 2) * (c / 2)));
  // 圆心放在行进方向的右侧，弧就向左侧鼓起
  const cx = (ax + bx) / 2 - (dy / c) * h;
  const cy = (ay + by) / 2 + (dx / c) * h;
  const a0 = (Math.atan2(ay - cy, ax - cx) * 180) / Math.PI;
  const th = (2 * Math.asin(Math.min(1, c / (2 * r))) * 180) / Math.PI;
  return earc(cx, cy, r, r, a0, a0 + th);
}
