// ============================================
// 在线涂色：点一下，一块颜色就填满
// 做法：线稿当「墙」，从点击处向外漫延，遇到墙就停
// ============================================

import type { Work } from '../data/kit';

export interface Painter {
  setColor(hex: string): void;
  /** 橡皮：把一块颜色擦回白色 */
  setEraser(on: boolean): void;
  undo(): void;
  clear(): void;
  exportPng(): string | null;
  destroy(): void;
}

export const CRAYONS = [
  '#22252e', '#5b606f', '#9aa3b2', '#e5484d', '#ff6b4a', '#ff8fab', '#f4a259', '#ffc94d',
  '#fff3bf', '#6bcb77', '#2f9e44', '#2ec4b6', '#4d9de0', '#2563eb', '#8b6cf6', '#d6409f',
  '#a0522d', '#c98a5e', '#ffe0b2', '#ffffff',
];

const N = 1024;
const WHITE = 0xffffffff;

const hexToRgb = (hex: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return [255, 255, 255];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
// ImageData 在内存里是 ABGR，直接用 32 位整数写最快
const pack = ([r, g, b]: [number, number, number]) => (0xff000000 | (b << 16) | (g << 8) | r) >>> 0;

export function mountPainter(stage: HTMLElement, work: Work, onChange?: (fills: number) => void): Painter {
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  cv.className = 'paint-canvas';
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', `${work.name}涂色画板，点一下空白处就能填色`);
  stage.appendChild(cv);
  const ctx = cv.getContext('2d')!;

  // 线稿：放大到 N 像素，虚线也画成实线，保证每个区域是封住的
  const lineCv = document.createElement('canvas');
  lineCv.width = lineCv.height = N;
  const lc = lineCv.getContext('2d')!;
  const k = N / 100;
  lc.setTransform(k, 0, 0, k, 0, 0);
  lc.fillStyle = lc.strokeStyle = '#000';
  lc.lineWidth = 2.7;
  lc.lineCap = lc.lineJoin = 'round';
  for (const s of work.steps) {
    const p = new Path2D(s.d);
    if (s.fill) lc.fill(p);
    lc.stroke(p);
  }
  const line = lc.getImageData(0, 0, N, N);
  const la = line.data; // 只有 alpha 有意义：每 4 个字节的第 4 个
  const walls = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) walls[i] = la[i * 4 + 3] > 70 ? 1 : 0;

  const color = new Uint32Array(N * N); // 0 = 还没涂
  const img = ctx.createImageData(N, N);
  const out = new Uint32Array(img.data.buffer);
  const compose = () => {
    for (let i = 0; i < N * N; i++) {
      const a = la[i * 4 + 3];
      const c = color[i] || WHITE;
      const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
      // 线稿盖在颜色上面，边缘是半透明的黑，所以不会有白边
      out[i] = (0xff000000 | (((b * (255 - a)) / 255) << 16) | (((g * (255 - a)) / 255) << 8) | ((r * (255 - a)) / 255)) >>> 0;
    }
    ctx.putImageData(img, 0, 0);
  };

  const undoStack: { idx: number[]; before: number[] }[] = [];
  let brush = CRAYONS[3];
  let eraser = false;
  let fills = 0;
  compose();

  const fill = (px: number, py: number) => {
    const x = Math.max(0, Math.min(N - 1, px)), y = Math.max(0, Math.min(N - 1, py));
    const start = y * N + x;
    if (walls[start]) return false; // 点在线上：不动
    const from = color[start];
    const to = eraser ? 0 : pack(hexToRgb(brush));
    if (from === to) return false;
    const seen = new Uint8Array(N * N);
    const idx: number[] = [];
    const before: number[] = [];
    const stack = [start];
    seen[start] = 1;
    while (stack.length) {
      const i = stack.pop()!;
      idx.push(i);
      before.push(color[i]);
      color[i] = to;
      const cx = i % N;
      // 上下左右四个邻居
      if (cx > 0) { const j = i - 1; if (!seen[j] && !walls[j] && color[j] === from) { seen[j] = 1; stack.push(j); } }
      if (cx < N - 1) { const j = i + 1; if (!seen[j] && !walls[j] && color[j] === from) { seen[j] = 1; stack.push(j); } }
      if (i >= N) { const j = i - N; if (!seen[j] && !walls[j] && color[j] === from) { seen[j] = 1; stack.push(j); } }
      if (i < N * (N - 1)) { const j = i + N; if (!seen[j] && !walls[j] && color[j] === from) { seen[j] = 1; stack.push(j); } }
    }
    // 只重画被改的像素
    for (let n = 0; n < idx.length; n++) {
      const i = idx[n];
      const a = la[i * 4 + 3];
      const c = color[i] || WHITE;
      const r = c & 255, g = (c >> 8) & 255, b = (c >> 16) & 255;
      out[i] = (0xff000000 | (((b * (255 - a)) / 255) << 16) | (((g * (255 - a)) / 255) << 8) | ((r * (255 - a)) / 255)) >>> 0;
    }
    ctx.putImageData(img, 0, 0);
    undoStack.push({ idx, before });
    if (undoStack.length > 60) undoStack.shift();
    if (!eraser) fills++;
    onChange?.(fills);
    return true;
  };

  let downAt: [number, number] | null = null;
  cv.style.touchAction = 'manipulation';
  cv.addEventListener('pointerdown', (e) => {
    downAt = [e.clientX, e.clientY];
  });
  cv.addEventListener('pointerup', (e) => {
    if (!downAt) return;
    const moved = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]);
    downAt = null;
    if (moved > 12) return; // 手指滑了一下，不算点击
    const r = cv.getBoundingClientRect();
    if (fill(Math.round(((e.clientX - r.left) / r.width) * N), Math.round(((e.clientY - r.top) / r.height) * N))) {
      cv.classList.remove('pop');
      void cv.offsetWidth;
      cv.classList.add('pop');
    }
  });

  return {
    setColor(hex) {
      brush = hex;
      eraser = false;
    },
    setEraser(on) {
      eraser = on;
    },
    undo() {
      const op = undoStack.pop();
      if (!op) return;
      op.idx.forEach((i, n) => (color[i] = op.before[n]));
      compose();
      onChange?.(fills);
    },
    clear() {
      color.fill(0);
      undoStack.length = 0;
      fills = 0;
      compose();
      onChange?.(fills);
    },
    exportPng: () => cv.toDataURL('image/png'),
    destroy: () => cv.remove(),
  };
}
