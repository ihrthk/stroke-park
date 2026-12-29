import { ellipse, line, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'corn',
  name: '玉米',
  pinyin: 'yù mǐ',
  en: 'Corn',
  category: 'fruit',
  tags: ['蔬菜'],
  difficulty: 2,
  hanzi: '米',
  desc: '一根竖着的棒子，包着两片叶',
  fact: '玉米粒总是排成双数行，一般是 14 行或 16 行。',
  steps: [
    { d: ellipse(50, 52, 15, 32), tip: '画一个竖着的长椭圆当玉米棒' },
    { d: join(M(42.5, 80), Q(14, 72, 15, 22), Q(31, 50, 37.7, 70)), tip: '左下边画一片大大的叶子' },
    { d: join(M(57.5, 80), Q(86, 72, 85, 22), Q(69, 50, 62.3, 70)), tip: '右下边也画一片叶子' },
    { d: join(line(44, 22.7, 44, 81.3), line(56, 22.7, 56, 81.3)), tip: '棒子上画两条竖线' },
    { d: join(M(36.5, 38), Q(50, 41, 63.5, 38), line(35, 52, 65, 52), M(36.5, 66), Q(50, 69, 63.5, 66)), tip: '再画三条横线，变成小格子' },
    { d: join(M(46, 21), Q(43, 15, 44, 10), line(50, 20, 50, 9), M(54, 21), Q(57, 15, 56, 10)), tip: '顶上画几根细细的玉米须' },
  ],
} satisfies Work;
