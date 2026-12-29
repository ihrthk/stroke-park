import { circle, earc, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 82, HY = 52, HR = 9;
const leg = (x: number, y0: number) => join(`M${x} ${y0} V72`, earc(x + 5, 72, 5, 5, 180, 360), `M${x + 10} ${y0 + 0.3} V72`);

export default {
  id: 'turtle',
  name: '乌龟',
  pinyin: 'wū guī',
  en: 'Turtle',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 2,
  hanzi: '龟',
  desc: '圆圆的壳、短短的脚、小小的头',
  fact: '乌龟的壳长在身上，是它骨骼的一部分，脱不下来。',
  steps: [
    { d: circle(HX, HY, HR), tip: '先画一个小圆当脑袋' },
    {
      d: `M${pt(HX, HY, HR, 160).join(' ')} Q60 26 38 30 Q16 36 18 62 Q46 66 ${pt(HX, HY, HR, 120).join(' ')}`,
      tip: '左边接一个圆圆的大壳',
      detail: '从脑袋的线上出发，往左画出鼓鼓的壳，再绕回脑袋的线上。',
    },
    { d: 'M17.9 57 L8 66 L18 62', tip: '壳的后面画一个小尖尾巴' },
    { d: join(leg(32, 63.2), leg(54, 63)), tip: '壳底下画两只脚' },
    { d: circle(85, 50, 1.8), tip: '点上眼睛', fill: true },
    { d: join('M44 30.4 L40 63.4', 'M60 30.6 L63 62.3'), tip: '壳上画两条线当壳纹' },
  ],
} satisfies Work;
