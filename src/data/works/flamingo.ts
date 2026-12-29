import { circle, ellipse, earc, wave, join, M, Q, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'flamingo',
  name: '火烈鸟',
  pinyin: 'huǒ liè niǎo',
  en: 'Flamingo',
  category: 'animals',
  tags: ['鸟类', '水中动物'],
  difficulty: 3,
  hanzi: '鸟',
  desc: '弯弯的脖子，细细的腿，单腿站着',
  fact: '火烈鸟的羽毛是粉红色的，因为它们吃了带红色素的小虾和水藻。',
  steps: [
    { d: join(ellipse(48, 60, 22, 15), 'M28 54 L16 46 L27 63'), tip: '画一个椭圆当身体，左边加个尾巴' },
    { d: circle(56, 18, 8), tip: '右上方画一个小圆当脑袋' },
    { d: `${M(60, 25)} ${Q(80, 36, 66, 51.4)}`, tip: '脖子弯弯地接到身体上' },
    { d: 'M48.1 16.6 Q34 14 35 26 Q42 29 43.9 19.4', tip: '画一个往下勾的嘴巴' },
    { d: join('M46 74 V90 M42 90 H51', 'M52 74 L56 82 L64 80'), tip: '一条腿站直，一条腿翘起来' },
    { d: earc(46, 62, 14, 8, 200, 340), tip: '身体上画一道弧线当翅膀' },
    { d: circle(53, 16, 1.6), tip: '点上眼睛', fill: true },
    { d: wave(8, 92, 84, 3, 3), tip: '脚下画一条水波' },
  ],
} satisfies Work;
