import { circle, ellipse, arc, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bat',
  name: '蝙蝠',
  pinyin: 'biān fú',
  en: 'Bat',
  category: 'animals',
  tags: ['夜行动物', '会飞'],
  difficulty: 2,
  hanzi: '蝠',
  desc: '两只大耳朵，张开锯齿翅膀',
  fact: '蝙蝠是唯一会真正飞行的哺乳动物，它靠耳朵听回声来找路。',
  steps: [
    { d: circle(50, 38, 12), tip: '画一个圆当脑袋' },
    { d: join('M41.5 29.5 L36 14 L47 26.5', 'M53 26.5 L64 14 L58.5 29.5'), tip: '头顶竖起两只尖耳朵' },
    { d: ellipse(50, 62, 11, 13), tip: '脑袋下面接一个椭圆当身体' },
    { d: 'M39.5 50 Q22 32 8 36 Q16 44 12 52 Q22 50 22 60 Q30 58 40 66', tip: '左边画一片波浪边的翅膀' },
    { d: 'M60.5 50 Q78 32 92 36 Q84 44 88 52 Q78 50 78 60 Q70 58 60 66', tip: '右边也画一片翅膀' },
    { d: join(circle(45, 37, 1.8), circle(55, 37, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: join(line(50, 42, 50, 45), arc(46, 45, 4, 0, 80), arc(54, 45, 4, 100, 180)), tip: '画一个小 w 当嘴巴' },
  ],
} satisfies Work;
