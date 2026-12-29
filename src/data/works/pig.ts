import { circle, ellipse, arc, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 50, HY = 54, HR = 28;

export default {
  id: 'pig',
  name: '小猪',
  pinyin: 'xiǎo zhū',
  en: 'Pig',
  category: 'animals',
  tags: ['农场'],
  difficulty: 2,
  hanzi: '猪',
  desc: '三角耳朵、大鼻子、两个鼻孔',
  fact: '猪的鼻子很灵，有的地方会请猪帮忙找埋在土里的松露。',
  steps: [
    { d: circle(HX, HY, HR), tip: '画一个大圆当脑袋' },
    {
      d: join(
        `M${pt(HX, HY, HR, 235).join(' ')} L29 15 L${pt(HX, HY, HR, 275).join(' ')}`,
        `M${pt(HX, HY, HR, 265).join(' ')} L71 15 L${pt(HX, HY, HR, 305).join(' ')}`,
      ),
      tip: '头顶竖起两只三角耳朵',
      detail: '耳朵的两只脚要踩在圆的线上，尖尖朝外斜。',
    },
    { d: join(circle(40, 50, 1.8), circle(60, 50, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: ellipse(50, 60, 11, 8), tip: '中间画一个大椭圆鼻子' },
    { d: join(circle(46, 60, 1.8), circle(54, 60, 1.8)), tip: '鼻子上点两个鼻孔', fill: true },
    { d: arc(50, 66, 8, 30, 150), tip: '鼻子下面画一条笑' },
  ],
} satisfies Work;
