// ============================================
// 分步描线播放器
// 一笔一笔把线稿「画」出来。首页预览、作品页、猜一猜共用。
// 不依赖 DOM 测量：长度和笔尖位置都由路径采样算出，隐藏状态下也能用
// ============================================

import type { Step } from '../data/kit';
import { parsePath } from './path';

export interface PlayerOptions {
  /** 画完一步后自动画下一步 */
  autoplay?: boolean;
  /** 全部画完后从头再来 */
  loop?: boolean;
  speed?: number;
  /** 显示辅助十字线 */
  grid?: boolean;
  /** 把后面的步骤显示成淡淡的样子 */
  ghost?: boolean;
  /** 一步画完后停留多久：返回毫秒数，或者一个等待完成后结束的 Promise（比如朗读） */
  hold?: (step: Step, index: number) => number | void | Promise<number | void>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Fn = (...a: any[]) => void;

const NS = 'http://www.w3.org/2000/svg';
let uid = 0;

const el = <T extends Element>(tag: string, attrs: Record<string, string | number> = {}): T => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  return n as unknown as T;
};

const pathAttrs = (s: Step) => {
  const a: Record<string, string | number> = {
    d: s.d,
    fill: s.fill ? 'var(--ink)' : 'none',
    stroke: 'var(--ink)',
    'stroke-width': 2.4,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
  };
  if (s.dash) a['stroke-dasharray'] = '3.2 3.2';
  return a;
};

export class Player {
  readonly svg: SVGSVGElement;
  readonly steps: Step[];
  readonly opts: Required<PlayerOptions>;
  step = 0;
  progress = 0;
  playing = false;

  private gGrid: SVGGElement;
  private gGhost: SVGGElement;
  private gDone: SVGGElement;
  private cur: SVGPathElement;
  private maskPath: SVGPathElement;
  private start: SVGCircleElement;
  private nib: SVGCircleElement;
  private pts: { x: number; y: number; at: number }[] = [];
  private len = 0;
  private duration = 0;
  private t0 = 0;
  private raf = 0;
  private token = 0;
  private handlers: Record<string, Set<Fn>> = { step: new Set(), progress: new Set(), done: new Set(), state: new Set() };
  private onDocHidden = () => { if (document.hidden) this.pause(); };

  constructor(svg: SVGSVGElement, steps: Step[], opts: PlayerOptions = {}) {
    this.svg = svg;
    this.steps = steps;
    this.opts = {
      autoplay: false,
      loop: false,
      speed: 1,
      grid: false,
      ghost: false,
      hold: () => 1200,
      ...opts,
    };
    svg.setAttribute('viewBox', '-3 -3 106 106');
    svg.classList.add('player');
    const id = `pm${++uid}`;
    const defs = el<SVGDefsElement>('defs');
    const mask = el<SVGMaskElement>('mask', { id, maskUnits: 'userSpaceOnUse', x: -5, y: -5, width: 110, height: 110 });
    mask.appendChild(el('rect', { x: -5, y: -5, width: 110, height: 110, fill: '#000' }));
    this.maskPath = el<SVGPathElement>('path', {
      fill: 'none', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    });
    mask.appendChild(this.maskPath);
    defs.appendChild(mask);
    svg.appendChild(defs);

    this.gGrid = el<SVGGElement>('g', { class: 'p-grid' });
    for (const [x1, y1, x2, y2] of [[50, 0, 50, 100], [0, 50, 100, 50]])
      this.gGrid.appendChild(el('line', { x1, y1, x2, y2, class: 'p-gridline' }));
    const c = el('circle', { cx: 50, cy: 50, r: 1.4, class: 'p-gridline' });
    this.gGrid.appendChild(c);
    this.gGhost = el<SVGGElement>('g', { class: 'p-ghost' });
    this.gDone = el<SVGGElement>('g', { class: 'p-done' });
    this.start = el<SVGCircleElement>('circle', { r: 2.3, class: 'p-start' });
    this.cur = el<SVGPathElement>('path', { class: 'p-cur', mask: `url(#${id})` });
    this.nib = el<SVGCircleElement>('circle', { r: 1.5, class: 'p-nib' });
    svg.append(this.gGrid, this.gGhost, this.gDone, this.start, this.cur, this.nib);

    this.setGrid(this.opts.grid);
    this.setGhost(this.opts.ghost);
    this.goTo(0, false);
    document.addEventListener('visibilitychange', this.onDocHidden);
  }

  on(name: 'step' | 'progress' | 'done' | 'state', fn: Fn): () => void {
    this.handlers[name].add(fn);
    return () => this.handlers[name].delete(fn);
  }

  private emit(name: string, ...a: unknown[]) {
    this.handlers[name].forEach((f) => f(...a));
  }

  get total() {
    return this.steps.length;
  }

  get finished() {
    return this.step === this.steps.length - 1 && this.progress >= 1;
  }

  setGrid(on: boolean) {
    this.opts.grid = on;
    this.gGrid.style.display = on ? '' : 'none';
  }

  setGhost(on: boolean) {
    this.opts.ghost = on;
    this.gGhost.style.display = on ? '' : 'none';
  }

  setSpeed(s: number) {
    this.opts.speed = Math.max(0.25, Math.min(3, s));
  }

  setAutoplay(on: boolean) {
    this.opts.autoplay = on;
  }

  /** 跳到第 index 步的开头；animate 为 true 时立刻开始画这一步 */
  goTo(index: number, animate: boolean) {
    this.token++;
    cancelAnimationFrame(this.raf);
    this.playing = false;
    this.step = Math.max(0, Math.min(this.steps.length - 1, index));
    this.progress = 0;
    const s = this.steps[this.step];

    this.gDone.replaceChildren(...this.steps.slice(0, this.step).map((x) => el('path', pathAttrs(x))));
    this.gGhost.replaceChildren(
      ...this.steps.slice(this.step + 1).map((x) => el('path', { ...pathAttrs(x), class: 'p-ghost-path' })),
    );
    this.cur.classList.remove('is-filled');
    for (const [k, v] of Object.entries(pathAttrs(s))) this.cur.setAttribute(k, String(v));
    this.maskPath.setAttribute('d', s.d);

    const info = parsePath(s.d, 0.4);
    this.len = Math.max(0.01, info.length);
    this.pts = [];
    let at = 0;
    info.points.forEach((p, i) => {
      if (i) at += Math.hypot(p[0] - info.points[i - 1][0], p[1] - info.points[i - 1][1]);
      this.pts.push({ x: p[0], y: p[1], at });
    });
    this.start.setAttribute('cx', String(this.pts[0].x));
    this.start.setAttribute('cy', String(this.pts[0].y));
    this.emit('step', this.step, this.steps.length);
    if (animate) this.play();
    else this.emit('state', false);
  }

  /** 从当前进度继续画 */
  play() {
    if (this.playing) return;
    if (this.progress >= 1) {
      if (this.step < this.steps.length - 1) this.goTo(this.step + 1, true);
      else this.goTo(0, true);
      return;
    }
    const full = (Math.min(2.6, Math.max(0.45, this.len / 95)) * 1000) / this.opts.speed;
    this.duration = full * (1 - this.progress);
    this.t0 = performance.now();
    this.playing = true;
    this.cur.classList.remove('is-filled');
    this.emit('state', true);
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    const p = Math.min(1, (now - this.t0) / Math.max(1, this.duration));
    this.applyProgress(p);
    if (p >= 1) this.completeStep();
    else this.raf = requestAnimationFrame(this.tick);
  };

  /** 直接展示整张画完的样子（不想要动画时用） */
  showAll() {
    this.token++;
    cancelAnimationFrame(this.raf);
    this.playing = false;
    this.step = this.steps.length - 1;
    this.progress = 1;
    const s = this.steps[this.step];
    this.gDone.replaceChildren(...this.steps.slice(0, this.step).map((x) => el('path', pathAttrs(x))));
    this.gGhost.replaceChildren();
    this.cur.classList.toggle('is-filled', !!s.fill);
    for (const [k, v] of Object.entries(pathAttrs(s))) this.cur.setAttribute(k, String(v));
    this.maskPath.setAttribute('d', s.d);
    this.maskPath.setAttribute('stroke-dasharray', 'none');
    this.maskPath.setAttribute('stroke-dashoffset', '0');
    this.nib.style.opacity = '0';
    this.start.style.opacity = '0';
    this.emit('state', false);
  }

  pause() {
    if (!this.playing) return;
    this.token++;
    cancelAnimationFrame(this.raf);
    this.playing = false;
    this.emit('state', false);
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }

  next() {
    if (this.finished) return;
    this.goTo(this.progress > 0 && this.progress < 1 ? this.step : this.step + 1, true);
  }

  prev() {
    this.goTo(this.step > 0 ? this.step - 1 : 0, true);
  }

  replay() {
    this.goTo(0, true);
  }

  /** 外部用：直接设置当前步进度（拖动进度条时用） */
  seek(p: number) {
    this.token++;
    cancelAnimationFrame(this.raf);
    this.playing = false;
    this.applyProgress(Math.max(0, Math.min(1, p)));
    this.emit('state', false);
    if (p >= 1 && !(this.step === this.steps.length - 1)) this.cur.classList.add('is-filled');
  }

  private applyProgress(p: number) {
    this.progress = p;
    this.maskPath.setAttribute('stroke-dasharray', `${this.len + 2} ${this.len + 4}`);
    this.maskPath.setAttribute('stroke-dashoffset', String(this.len * (1 - p)));
    const at = this.len * p;
    let i = 1;
    while (i < this.pts.length - 1 && this.pts[i].at < at) i++;
    const a = this.pts[i - 1], b = this.pts[i];
    const k = b.at > a.at ? Math.max(0, Math.min(1, (at - a.at) / (b.at - a.at))) : 1;
    this.nib.setAttribute('cx', (a.x + (b.x - a.x) * k).toFixed(2));
    this.nib.setAttribute('cy', (a.y + (b.y - a.y) * k).toFixed(2));
    this.nib.style.opacity = p >= 1 ? '0' : '1';
    this.start.style.opacity = p >= 1 ? '0' : '1';
    if (p > 0.999 && this.steps[this.step].fill) this.cur.classList.add('is-filled');
    this.emit('progress', p, this.step);
  }

  private completeStep() {
    this.playing = false;
    this.applyProgress(1);
    this.emit('state', false);
    const last = this.step === this.steps.length - 1;
    if (last) this.emit('done');
    if (!this.opts.autoplay) return;
    const token = this.token;
    const wait = last ? (this.opts.loop ? 1600 : 0) : this.opts.hold(this.steps[this.step], this.step);
    Promise.resolve(wait).then(() => {
      if (token !== this.token || document.hidden) return;
      if (last) { if (this.opts.loop) this.goTo(0, true); }
      else this.goTo(this.step + 1, true);
    });
  }

  /** 彻底不用了：停动画、移除事件、清空画布（同一个 svg 还可以给下一个播放器用） */
  destroy() {
    this.token++;
    cancelAnimationFrame(this.raf);
    document.removeEventListener('visibilitychange', this.onDocHidden);
    this.svg.replaceChildren();
    this.svg.classList.remove('player');
    this.svg.removeAttribute('viewBox');
    this.playing = false;
  }
}
