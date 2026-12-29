import { circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'circle-practice',
  name: '圆形',
  pinyin: 'yuán xíng',
  en: 'Circles',
  category: 'basics',
  tags: ['形状'],
  difficulty: 1,
  hanzi: '圆',
  desc: '从顶上开始，转一圈回到顶上',
  fact: '简笔画里最常用的就是圆：太阳、苹果、小猫的脑袋都是它。',
  steps: [
    { d: circle(50, 50, 26), tip: '从顶上开始，顺时针转一圈', detail: '先慢一点画，结尾要和起笔的地方接上。' },
    { d: circle(18, 22, 6), tip: '左上角画一个小圆' },
    { d: circle(82, 22, 6), tip: '右上角也画一个小圆' },
  ],
} satisfies Work;
