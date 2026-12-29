// ============================================
// 本地进度：等级经验、打卡、收藏、每个作品的学习记录
// 全部存在浏览器 localStorage，不上传任何数据
// ============================================

export interface WorkRec {
  /** 看完教程的次数 */
  watched?: number;
  /** 上次看到第几步（从 1 开始，0 表示刚开始） */
  step?: number;
  /** 跟着画的最好得分 */
  trace?: number;
  stars?: number;
  /** 涂色次数 */
  painted?: number;
}

export interface Opts {
  sound: boolean;
  read: boolean;
  speed: number;
  grid: boolean;
  ghost: boolean;
  bigText: boolean;
}

export interface State {
  v: 1;
  xp: number;
  days: string[];
  favs: string[];
  works: Record<string, WorkRec>;
  guessBest: number;
  opts: Opts;
  /** 今天已经拿到“看完”经验的作品 */
  watchedDay: string;
  watchedToday: string[];
}

const KEY = 'strokepark.v1';
const DEFAULT_OPTS: Opts = { sound: true, read: false, speed: 1, grid: false, ghost: false, bigText: false };

let cache: State | null = null;
const listeners = new Set<(s: State) => void>();

function load(): State {
  if (cache) return cache;
  let saved: Partial<State> = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
  } catch {
    saved = {};
  }
  cache = {
    v: 1,
    xp: Number(saved.xp) || 0,
    days: Array.isArray(saved.days) ? saved.days.filter((d) => typeof d === 'string') : [],
    favs: Array.isArray(saved.favs) ? saved.favs.filter((d) => typeof d === 'string') : [],
    works: saved.works && typeof saved.works === 'object' ? saved.works : {},
    guessBest: Number(saved.guessBest) || 0,
    watchedDay: typeof saved.watchedDay === 'string' ? saved.watchedDay : '',
    watchedToday: Array.isArray(saved.watchedToday) ? saved.watchedToday : [],
    opts: { ...DEFAULT_OPTS, ...(saved.opts || {}) },
  };
  return cache;
}

export function get(): State {
  return load();
}

function commit<T>(mut: (s: State) => T): T {
  const s = load();
  const r = mut(s);
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* 存储满了或被禁用：本次会话内仍然有效 */
  }
  listeners.forEach((l) => l(s));
  return r;
}

export function subscribe(fn: (s: State) => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setOpt<K extends keyof Opts>(k: K, v: Opts[K]): void {
  commit((s) => {
    s.opts[k] = v;
  });
}

/** 本地时区的日期，如 2026-12-28 */
export const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

function markDay(s: State) {
  const t = today();
  if (!s.days.includes(t)) s.days.push(t);
}

export function addXp(n: number): void {
  commit((s) => {
    s.xp += n;
    if (n > 0) markDay(s);
  });
}

export function toggleFav(id: string): boolean {
  return commit((s) => {
    const i = s.favs.indexOf(id);
    if (i >= 0) s.favs.splice(i, 1);
    else s.favs.push(id);
    return i < 0;
  });
}

export function setStep(id: string, step: number): void {
  commit((s) => {
    const w = (s.works[id] = s.works[id] || {});
    w.step = step;
  });
}

/** 看完一遍教程。每天前 10 个作品各加 10 经验，返回本次得到的经验 */
export function markWatched(id: string): number {
  return commit((s) => {
    const w = (s.works[id] = s.works[id] || {});
    w.watched = (w.watched || 0) + 1;
    w.step = 0;
    if (s.watchedDay !== today()) {
      s.watchedDay = today();
      s.watchedToday = [];
    }
    if (!s.watchedToday.includes(id) && s.watchedToday.length < 10) {
      s.watchedToday.push(id);
      s.xp += 10;
      markDay(s);
      return 10;
    }
    return 0;
  });
}

export function recordTrace(id: string, score: number): { stars: number; gained: number; best: number } {
  const stars = score >= 90 ? 3 : score >= 75 ? 2 : score >= 50 ? 1 : 0;
  return commit((s) => {
    const w = (s.works[id] = s.works[id] || {});
    const gained = Math.max(0, stars - (w.stars || 0)) * 10;
    w.trace = Math.max(w.trace || 0, score);
    w.stars = Math.max(w.stars || 0, stars);
    if (gained) {
      s.xp += gained;
      markDay(s);
    }
    return { stars, gained, best: w.trace };
  });
}

export function recordPaint(id: string): number {
  return commit((s) => {
    const w = (s.works[id] = s.works[id] || {});
    w.painted = (w.painted || 0) + 1;
    if (w.painted === 1) {
      s.xp += 5;
      markDay(s);
      return 5;
    }
    return 0;
  });
}

export function recordGuess(correctCount: number): boolean {
  return commit((s) => {
    if (correctCount > s.guessBest) {
      s.guessBest = correctCount;
      return true;
    }
    return false;
  });
}

/** 连续打卡天数（今天没打卡时，显示到昨天为止的连续天数） */
export function streak(): number {
  const set = new Set(load().days);
  const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate() - 1);
  let n = 0;
  while (n < 5000) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if (!set.has(key)) break;
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function todayDone(): boolean {
  return load().days.includes(today());
}

const TITLES = ['小画虫', '涂鸦新手', '小画家', '线条小达人', '配色高手', '神笔小马良', '插画小能手', '画画小老师', '创意大师', '传奇画神'];
const THRESHOLDS = [0, 60, 150, 300, 500, 800, 1200, 1800, 2600, 3600];

export function levelOf(xp = load().xp) {
  let level = 0;
  for (let i = 0; i < THRESHOLDS.length; i++) if (xp >= THRESHOLDS[i]) level = i;
  const base = THRESHOLDS[level];
  const need = level === THRESHOLDS.length - 1 ? 0 : THRESHOLDS[level + 1] - base;
  return {
    level: level + 1,
    title: TITLES[level],
    into: xp - base,
    need,
    pct: need ? Math.min(100, Math.round(((xp - base) / need) * 100)) : 100,
    max: level === THRESHOLDS.length - 1,
  };
}

export function totalStars(): number {
  return Object.values(load().works).reduce((s, w) => s + (w.stars || 0), 0);
}

/** 最值得“接着画”的作品：看过但没跟着画过的，取最近打开的 */
export function resumeId(): string | null {
  const s = load();
  let best: { id: string; score: number } | null = null;
  for (const [id, w] of Object.entries(s.works)) {
    if (w.stars) continue;
    const score = (w.watched || 0) * 2 + (w.step ?? 0);
    if (!best || score > best.score) best = { id, score };
  }
  return best?.id ?? null;
}

/** 清空全部进度和设置 */
export function resetAll(): void {
  cache = null;
  try { localStorage.removeItem(KEY); } catch { /* 本来就存不进去 */ }
  const s = load();
  listeners.forEach((l) => l(s));
}

/** 用另一台设备导出的进度覆盖本机（字段不对的会被忽略） */
export function importState(obj: unknown): void {
  cache = null;
  const merged = { ...(obj && typeof obj === 'object' ? obj : {}), v: 1 };
  try { localStorage.setItem(KEY, JSON.stringify(merged)); } catch { /* 存不进去 */ }
  const s = load();
  listeners.forEach((l) => l(s));
}
