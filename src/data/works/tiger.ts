import { circle, arc, line, poly, join, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'tiger',
  name: '老虎',
  pinyin: 'lǎo hǔ',
  en: 'Tiger',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 3,
  hanzi: '虎',
  desc: '圆耳朵、一身条纹，额头像个王字',
  fact: '老虎身上的条纹每只都不一样，就像我们的指纹。',
  steps: [
    { d: circle(50, 40, 26), tip: '画一个大圆当脑袋' },
    {
      d: join(arc(28.7, 25.1, 8.5, 115.6, 314.4), arc(50, 40, 26, 233.8, 196.2).replace(/^M/, 'L'), Z, arc(71.3, 25.1, 8.5, 225.6, 424.4), arc(50, 40, 26, 343.8, 306.2).replace(/^M/, 'L'), Z),
      tip: '头顶两边各鼓起一只圆耳朵',
      detail: '从圆的线上出发，鼓出半圆，再回到圆的线上。',
    },
    { d: join('M50 15 V24', 'M41 17 L44 25', 'M59 17 L56 25'), tip: '额头画三道条纹' },
    { d: join(circle(41, 38, 1.8), circle(59, 38, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: poly([45, 47, 55, 47, 50, 53]), tip: '画一个三角鼻子', fill: true },
    { d: join(line(50, 53, 50, 56), arc(44.5, 56, 5.5, 0, 80), arc(55.5, 56, 5.5, 100, 180)), tip: '鼻子下面画个小 w 嘴' },
    { d: join(line(35, 53, 22, 50), line(34, 57, 21, 57), line(35, 61, 22, 64), line(65, 53, 78, 50), line(66, 57, 79, 57), line(65, 61, 78, 64)), tip: '脸颊两边各画三根胡须' },
    { d: join(line(27, 42, 34, 43), line(73, 42, 66, 43)), tip: '脸颊上再各加一道条纹' },
  ],
} satisfies Work;
