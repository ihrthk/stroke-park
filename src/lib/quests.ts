// ============================================
// 闯关关卡：把全部作品按难度排好，4 个一关
// 同一关里尽量不放重复分类，一站对应一个等级称号
// ============================================

import type { Work } from '../data/kit';

export interface Quest {
  n: number;
  works: Work[];
}

export const PER_QUEST = 4;
const STATIONS = ['小画虫', '涂鸦新手', '小画家', '线条小达人', '配色高手', '神笔小马良', '插画小能手', '画画小老师', '创意大师', '传奇画神'];

export function buildQuests(works: Work[]): Quest[] {
  const pool = [...works].filter((w) => w.category !== 'basics');
  const out: Quest[] = [];
  let cur: Work[] = [];
  while (pool.length) {
    // 优先挑一个和本关已有作品分类不同的
    let i = pool.findIndex((w) => !cur.some((x) => x.category === w.category));
    if (i < 0) i = 0;
    cur.push(pool.splice(i, 1)[0]);
    if (cur.length === PER_QUEST) {
      out.push({ n: out.length + 1, works: cur });
      cur = [];
    }
  }
  // 最后不满 4 个的并进上一关
  if (cur.length && out.length) out[out.length - 1].works.push(...cur);
  else if (cur.length) out.push({ n: 1, works: cur });
  return out;
}

export const stationOf = (questNo: number, total: number) => {
  const per = Math.max(1, Math.ceil(total / STATIONS.length));
  const s = Math.min(STATIONS.length, Math.ceil(questNo / per));
  return { no: s, title: STATIONS[s - 1], per };
};
