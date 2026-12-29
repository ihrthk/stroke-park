import { circle, arc, ellipse, join, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'monkey',
  name: '猴子',
  pinyin: 'hóu zi',
  en: 'Monkey',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 3,
  hanzi: '猴',
  desc: '大耳朵、圆脸蛋、一条卷卷的尾巴',
  fact: '有些猴子的尾巴能卷住树枝，倒挂着也不会掉下来。',
  steps: [
    { d: circle(50, 36, 24), tip: '画一个大圆当脑袋' },
    {
      d: join(arc(26.8, 42.2, 9.5, 63.6, 266.4), arc(50, 36, 24, 187.8, 142.2).replace(/^M/, 'L'), Z, arc(73.2, 42.2, 9.5, 273.6, 476.4), arc(50, 36, 24, 37.8, -7.8).replace(/^M/, 'L'), Z),
      tip: '两边各鼓起一只大圆耳朵',
      detail: '从圆的线上出发，鼓出去一圈，再回到圆的线上。',
    },
    { d: ellipse(50, 46, 14, 10), tip: '脸的下半画一个椭圆当嘴巴' },
    { d: join(circle(42, 32, 1.8), circle(58, 32, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: join(circle(46, 42, 0.9), circle(54, 42, 0.9)), tip: '椭圆里点两个小鼻孔', fill: true },
    { d: arc(50, 43, 7, 30, 150), tip: '鼻孔下面画一个大大的笑' },
    { d: 'M67 53 Q80 66 74 84 Q50 94 26 84 Q20 66 33 53', tip: '脑袋下面画一个胖胖的身体' },
    { d: join(arc(29.5, 65.5, 6, 252.7, 506.9), arc(70.5, 65.5, 6, 287.3, 33.1)), tip: '身体两边各画一只圆胳膊' },
    { d: 'M75.4 78.7 Q95 80 94 60 Q93 48 83 54', tip: '身后画一条卷卷的尾巴' },
  ],
} satisfies Work;
