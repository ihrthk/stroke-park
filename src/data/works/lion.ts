import { circle, petal, bulge, arc, poly, pt, join, line } from '../kit.ts';
import type { Work } from '../kit.ts';

const mane = (...as: number[]) => as.map((a) => petal(50, 50, 22, 40, a, 13)).join('');

export default {
  id: 'lion',
  name: '狮子',
  pinyin: 'shī zi',
  en: 'Lion',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 5,
  hanzi: '狮',
  desc: '一圈刺刺的鬃毛围着一个圆脸',
  fact: '狮子的吼声特别响，8 公里以外的小伙伴都能听见。',
  steps: [
    { d: circle(50, 50, 22), tip: '先画一个圆当脸' },
    { d: mane(240, 270, 300, 330), tip: '头顶围一圈刺刺的鬃毛' },
    { d: mane(0, 30, 60, 90), tip: '右边也画四撮鬃毛' },
    { d: mane(120, 150, 180, 210), tip: '左边补上剩下的鬃毛' },
    { d: bulge(...pt(50, 50, 22, 228), ...pt(50, 50, 22, 262), 7), tip: '头顶左边鼓起一只小耳朵' },
    { d: bulge(...pt(50, 50, 22, 278), ...pt(50, 50, 22, 312), 7), tip: '右边也画一只耳朵' },
    { d: arc(42, 42, 5, 215, 325), tip: '左眼上面画一道眉毛' },
    { d: arc(58, 42, 5, 215, 325), tip: '右边也画一道眉毛' },
    { d: join(circle(42, 46, 2), circle(58, 46, 2)), tip: '点上两只眼睛', fill: true },
    { d: poly([45, 54, 55, 54, 50, 60]), tip: '画一个倒三角当鼻子', fill: true },
    { d: join(line(50, 60, 50, 64), arc(44.5, 64, 5.5, 0, 80), arc(55.5, 64, 5.5, 100, 180)), tip: '鼻子下面画个小 w 嘴' },
    {
      d: join(circle(36, 58, 0.9), circle(34.5, 62, 0.9), circle(36.5, 66, 0.9), circle(64, 58, 0.9), circle(65.5, 62, 0.9), circle(63.5, 66, 0.9)),
      tip: '脸颊两边各点三个小点当胡须根',
      fill: true,
    },
  ],
} satisfies Work;
