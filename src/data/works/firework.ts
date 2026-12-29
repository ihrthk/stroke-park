import { line, circle, star, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

const CX = 50;
const CY = 46;
// 长射线：从 r=8 到 r=26
const ray = (a: number) => line(...pt(CX, CY, 8, a), ...pt(CX, CY, 26, a));
// 射线之间的小火花：从 r=13 到 r=19
const spark = (a: number) => line(...pt(CX, CY, 13, a), ...pt(CX, CY, 19, a));
const dot = (a: number) => circle(...pt(CX, CY, 32, a), 2.2);

export default {
  id: 'firework',
  name: '烟花',
  pinyin: 'yān huā',
  en: 'Firework',
  category: 'festival',
  tags: ['春节'],
  difficulty: 3,
  hanzi: '烟',
  desc: '从中间向四面八方飞出小火花',
  fact: '烟花飞上天后会炸开，不同金属燃烧会发出不同颜色的光。',
  steps: [
    { d: join(...[180, 225, 270, 315].map(ray)), tip: '从中间往左上画四条长线' },
    { d: join(...[0, 45, 90, 135].map(ray)), tip: '右上和下面也画四条长线' },
    { d: join(...[202.5, 247.5, 292.5, 337.5].map(spark)), tip: '长线中间夹四条短线' },
    { d: join(...[22.5, 67.5, 112.5, 157.5].map(spark)), tip: '右边也夹四条短线' },
    { d: join(...[180, 225, 270, 315].map(dot)), tip: '左边长线头上各点一个小圆', fill: true },
    { d: join(...[0, 45, 90, 135].map(dot)), tip: '右边长线头上也各点一个', fill: true },
    { d: join(star(13, 17, 4.5), star(87, 22, 4)), tip: '天上再画两颗小星星' },
    { d: join(circle(16, 76, 1.6), circle(84, 72, 1.8), circle(76, 8, 1.5)), tip: '空的地方撒几颗小点点', fill: true },
  ],
} satisfies Work;
