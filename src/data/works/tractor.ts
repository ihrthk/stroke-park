import { circle, line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'tractor',
  name: '拖拉机',
  pinyin: 'tuō lā jī',
  en: 'Tractor',
  category: 'transport',
  tags: ['工程车'],
  difficulty: 3,
  hanzi: '机',
  desc: '后轮大前轮小，高高的驾驶室',
  fact: '拖拉机的后轮很大，是为了在松软的田里不容易打滑。',
  steps: [
    { d: circle(30, 58, 18), tip: '先画一个大圆当后轮' },
    { d: circle(78, 67, 9), tip: '右边画一个小圆当前轮' },
    { d: roundRect(16, 18, 32, 22, 3), tip: '后轮上面画一个方块当驾驶室' },
    { d: roundRect(48, 40, 38, 16, 3), tip: '驾驶室右边接一个长方块当机盖' },
    { d: roundRect(22, 23, 14, 11, 2), tip: '驾驶室里画一扇窗户' },
    { d: join(circle(30, 58, 6), circle(78, 67, 3.5)), tip: '两个轮子中间各画一个小圆' },
    { d: 'M78 40 V26', tip: '机盖顶上竖一根排气管' },
    { d: circle(84, 46, 1.8), tip: '机盖右边点一个圆当车灯', fill: true },
    { d: line(4, 80, 96, 80), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
