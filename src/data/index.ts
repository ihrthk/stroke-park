// ============================================
// 作品加载（Astro / Vite 侧）
// ============================================

/// <reference types="astro/client" />
import type { Work, CategoryId, Difficulty } from './kit';

const modules = import.meta.glob<{ default: Work }>('./works/*.ts', { eager: true, import: 'default' });

function rank(w: Work) {
  return [w.difficulty, w.steps.length, w.name] as const;
}

export const WORKS: Work[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.difficulty - b.difficulty || a.steps.length - b.steps.length || a.name.localeCompare(b.name, 'zh'));

export const WORK_MAP: Record<string, Work> = Object.fromEntries(WORKS.map((w) => [w.id, w]));

export const byCategory = (id: CategoryId) => WORKS.filter((w) => w.category === id);

export const byDifficulty = (d: Difficulty) => WORKS.filter((w) => w.difficulty === d);

/** 同分类的其它作品 */
export const related = (w: Work, n = 6) =>
  byCategory(w.category)
    .filter((x) => x.id !== w.id)
    .sort(
      (a, b) =>
        Math.abs(a.difficulty - w.difficulty) - Math.abs(b.difficulty - w.difficulty) ||
        a.steps.length - b.steps.length,
    )
    .slice(0, n);

export const totalSteps = () => WORKS.reduce((s, w) => s + w.steps.length, 0);

/** 按日期取「今日一画」：同一天所有人看到同一个 */
export const pickOfDay = (date = new Date()): Work => {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  // 用昨天的正午，避免时区把日期推到前后一天
  const dayNo = Math.floor(Date.UTC(y, m, d, 12) / 86400000);
  return WORKS[dayNo % WORKS.length];
};

export { rank };
