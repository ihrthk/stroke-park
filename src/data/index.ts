// ============================================
// 作品加载（Astro / Vite 侧）
// ============================================

/// <reference types="astro/client" />
import type { Work, CategoryId, Difficulty } from './kit';

const modules = import.meta.glob<Work>('./works/*.ts', { eager: true, import: 'default' });

function rank(w: Work) {
  return [w.difficulty, w.steps.length, w.name] as const;
}

// import: 'default' 的意思是 glob 直接给出每个文件的默认导出
const loaded: Work[] = Object.values(modules);
if (loaded.some((w) => !w || !w.id)) {
  throw new Error('有作品文件没有正确的默认导出');
}

export const WORKS: Work[] = loaded
  .slice()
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

const FEATURED = WORKS.filter((w) => w.category !== 'basics' && w.difficulty <= 3);

/** 按日期取「今日一画」：同一天所有人看到同一个，隔天一定换一个 */
export const pickOfDay = (date = new Date()): Work => {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  // 用当天正午，避免时区把日期推到前后一天
  const dayNo = Math.floor(Date.UTC(y, m, d, 4) / 86400000);
  return FEATURED[(dayNo * 7) % FEATURED.length];
};

/** 新手起步推荐：固定从太阳开始 */
export const STARTER: Work = WORK_MAP['sun'] ?? WORKS.find((w) => w.category !== 'basics') ?? WORKS[0];
