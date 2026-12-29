import { bulge, earc, line, wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 一片棕榈叶：两头尖，用两道弧合成
function leaf(ax: number, ay: number, bx: number, by: number, hw = 3.6) {
  const c = Math.hypot(bx - ax, by - ay);
  const r = (c * c) / 4 / hw / 2 + hw / 2;
  return join(bulge(ax, ay, bx, by, r), bulge(bx, by, ax, ay, r));
}

export default {
  id: 'island',
  name: '小岛',
  pinyin: 'xiǎo dǎo',
  en: 'Island',
  category: 'nature',
  tags: ['风景'],
  difficulty: 3,
  hanzi: '岛',
  desc: '海里一个扁扁的小岛，岛上长着一棵椰子树',
  fact: '岛就是四面都被水围住的一块陆地，有的岛很大，有的只有操场那么小。',
  steps: [
    { d: earc(50, 70, 32, 15, 180, 360), tip: '画一个扁扁的半圆当小岛' },
    { d: 'M45 59 Q46 42 55 28', tip: '从岛上往右上方画一道弯线' },
    { d: 'M54 59 Q55 46 63 28', tip: '旁边再画一道，合成树干' },
    { d: join(line(48, 43, 56.8, 44.8), line(46, 50.7, 54.9, 52.2)), tip: '树干上画两道小横线' },
    { d: join(leaf(59, 28, 40, 13), leaf(59, 28, 41, 39)), tip: '树顶往左画两片长叶子' },
    { d: join(leaf(59, 28, 78, 13), leaf(59, 28, 77, 39)), tip: '往右也画两片' },
    { d: join(wave(4, 70, 14, 1.5, 1), wave(82, 70, 14, 1.5, 1)), tip: '小岛两边各画一道水波' },
  ],
} satisfies Work;
