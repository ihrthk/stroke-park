import { circle, ellipse, arc, pt, join, M, L, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

const leg = (...c: number[]) => `${M(c[0], c[1])} ${L(c[2], c[3], c[4], c[5])}`;

export default {
  id: 'ant',
  name: '蚂蚁',
  pinyin: 'mǎ yǐ',
  en: 'Ant',
  category: 'animals',
  tags: ['昆虫'],
  difficulty: 3,
  hanzi: '蚁',
  desc: '三个圆球连一串，六条细细的腿',
  fact: '蚂蚁不会自己长出食物，它们会养“蚜虫”当奶牛，挤蚜虫的甜汁喝。',
  steps: [
    { d: circle(26, 52, 11), tip: '画一个大圆当脑袋' },
    { d: circle(44, 52, 7), tip: '右边接一个小圆当胸口' },
    { d: ellipse(68, 54, 16, 13), tip: '再接一个大椭圆当肚子' },
    { d: join(`${M(...pt(26, 52, 11, 250))} ${Q(14, 34, 12, 26)}`, `${M(...pt(26, 52, 11, 290))} ${Q(30, 34, 36, 26)}`), tip: '头顶伸出两根触角' },
    { d: join(leg(39.5, 46.6, 30, 34, 22, 32), leg(44, 45, 40, 32, 32, 28), leg(48.5, 46.6, 56, 34, 64, 32)), tip: '胸口向上画三条腿' },
    { d: join(leg(39.5, 57.4, 30, 70, 22, 72), leg(44, 59, 40, 72, 32, 76), leg(48.5, 57.4, 56, 70, 64, 72)), tip: '胸口向下也画三条腿' },
    { d: circle(22, 49, 1.8), tip: '脑袋上点上眼睛', fill: true },
    { d: arc(26, 54, 3.5, 20, 160), tip: '眼睛下面画一个笑' },
  ],
} satisfies Work;
