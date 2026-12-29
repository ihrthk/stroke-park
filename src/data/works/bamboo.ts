import { bulge, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 一片竹叶：两头尖，用两道弧合成
function leaf(ax: number, ay: number, bx: number, by: number, hw = 3.2) {
  const c = Math.hypot(bx - ax, by - ay);
  const r = (c * c) / 4 / hw / 2 + hw / 2;
  return join(bulge(ax, ay, bx, by, r), bulge(bx, by, ax, ay, r));
}

export default {
  id: 'bamboo',
  name: '竹子',
  pinyin: 'zhú zi',
  en: 'Bamboo',
  category: 'nature',
  tags: ['植物'],
  difficulty: 3,
  hanzi: '竹',
  desc: '三根一节一节的竹竿，顶着几片尖叶',
  fact: '竹子长起来特别快，有的竹笋一天就能长高几十厘米。',
  steps: [
    { d: 'M42 90 V14 A6 6 0 0 1 54 14 V90', tip: '先画中间最粗的一根竹竿' },
    { d: join(line(42, 32, 54, 32), line(42, 54, 54, 54), line(42, 76, 54, 76)), tip: '竹竿上画三道横线当竹节' },
    { d: join('M28 90 V43.5 A3.5 3.5 0 0 1 35 43.5 V90', line(28, 66, 35, 66)), tip: '左边画一根矮一点的，加一道节' },
    { d: join('M62 90 V30 A4 4 0 0 1 70 30 V90', line(62, 50, 70, 50), line(62, 72, 70, 72)), tip: '右边也画一根，加两道节' },
    { d: join(leaf(42, 18, 20, 8), leaf(42, 24, 18, 26)), tip: '竹竿顶上往左画两片尖叶子' },
    { d: join(leaf(54, 14, 74, 6), leaf(54, 20, 78, 16)), tip: '往右也画两片' },
    { d: join(leaf(70, 32, 86, 24), leaf(70, 36, 88, 44)), tip: '右边那根的顶上也画两片' },
  ],
} satisfies Work;
