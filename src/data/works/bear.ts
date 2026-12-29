import { circle, arc, line, poly, ellipse, join, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bear',
  name: '小熊',
  pinyin: 'xiǎo xióng',
  en: 'Bear',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 3,
  hanzi: '熊',
  desc: '圆耳朵、胖肚子、短短的胳膊',
  fact: '熊冬天要睡长长的觉，睡前会吃得胖胖的。',
  steps: [
    { d: circle(50, 38, 22), tip: '画一个圆当脑袋' },
    {
      d: join(arc(32, 25.4, 8, 114.5, 315.5), arc(50, 38, 22, 236, 194.1).replace(/^M/, 'L'), Z, arc(68, 25.4, 8, 224.5, 425.5), arc(50, 38, 22, 345.9, 304).replace(/^M/, 'L'), Z),
      tip: '头顶两边各鼓起一只圆耳朵',
      detail: '从圆的线上出发，鼓出半圆，再回到圆的线上。',
    },
    { d: join(circle(42, 34, 1.8), circle(58, 34, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: poly([46, 44, 54, 44, 50, 49]), tip: '画一个小三角鼻子', fill: true },
    { d: join(line(50, 49, 50, 52), arc(44.5, 52, 5.5, 0, 80), arc(55.5, 52, 5.5, 100, 180)), tip: '鼻子下面画个小 w 嘴' },
    { d: 'M65.6 53.6 Q80 66 74 84 Q50 94 26 84 Q20 66 34.4 53.6', tip: '脑袋下面画一个胖胖的身体' },
    { d: join(arc(30, 66, 6, 255.8, 510.4), arc(70, 66, 6, 284.2, 29.6)), tip: '身体两边各画一只圆胳膊' },
    { d: join(ellipse(40, 84, 6, 4.5), ellipse(60, 84, 6, 4.5)), tip: '肚子下面画两只脚丫' },
  ],
} satisfies Work;
