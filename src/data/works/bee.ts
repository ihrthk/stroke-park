import { circle, ellipse, arc, poly, pt, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bee',
  name: '小蜜蜂',
  pinyin: 'xiǎo mì fēng',
  en: 'Bee',
  category: 'animals',
  tags: ['昆虫'],
  difficulty: 2,
  hanzi: '蜂',
  desc: '圆圆的脑袋，条纹身体，背着小翅膀',
  fact: '蜜蜂采蜜的时候会跳“8”字舞，告诉伙伴花在哪里。',
  steps: [
    { d: ellipse(57, 56, 21, 17), tip: '画一个横着的椭圆当身体' },
    { d: circle(24, 54, 12), tip: '左边接一个圆当脑袋' },
    { d: ellipse(62, 30, 13, 9), tip: '身体背上画一个椭圆当翅膀' },
    { d: join('M48 40.2 V71.8', 'M66 40.2 V71.8'), tip: '身体上画两条竖线当条纹' },
    { d: poly([77, 50.8, 88, 56, 77, 61.2]), tip: '右边加一个尖尖的尾巴' },
    { d: join(`${M(...pt(24, 54, 12, 250))} ${Q(16, 32, 11, 30)}`, `${M(...pt(24, 54, 12, 290))} ${Q(31, 32, 37, 28)}`), tip: '头顶伸出两根触角' },
    { d: circle(20, 50, 1.8), tip: '脑袋上点上眼睛', fill: true },
    { d: arc(23, 56, 3, 20, 160), tip: '眼睛下面画一个笑' },
  ],
} satisfies Work;
