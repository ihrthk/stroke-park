import { circle, ellipse, earc, poly, wave, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'swan',
  name: '天鹅',
  pinyin: 'tiān é',
  en: 'Swan',
  category: 'animals',
  tags: ['鸟类', '水中动物'],
  difficulty: 2,
  hanzi: '天',
  desc: '弯弯的长脖子，浮在水面上',
  fact: '天鹅小时候是灰色或褐色的绒毛，长大以后才变成白色。',
  steps: [
    { d: join(ellipse(50, 66, 28, 17), 'M26.5 57 L13 48 L24.5 64'), tip: '画一个椭圆当身体，左边加个尾巴' },
    { d: circle(54, 21, 8), tip: '右上方画一个小圆当脑袋' },
    { d: 'M58 28 Q80 36 74 54', tip: '脖子弯弯地接到身体上' },
    { d: poly([...pt(54, 21, 8, 170), 37, 23, ...pt(54, 21, 8, 190)]), tip: '左边加一个小三角嘴巴' },
    { d: earc(48, 66, 15, 9, 200, 340), tip: '身体上画一道弧线当翅膀' },
    { d: circle(51, 19, 1.6), tip: '点上眼睛', fill: true },
    { d: wave(6, 90, 88, 3, 3), tip: '底下画一条水波' },
  ],
} satisfies Work;
