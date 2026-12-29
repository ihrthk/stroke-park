import { roundRect, line, earc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cup',
  name: '杯子',
  pinyin: 'bēi zi',
  en: 'Cup',
  category: 'things',
  tags: ['餐具'],
  difficulty: 1,
  hanzi: '杯',
  desc: '圆角杯身，一个半圆把手，冒着热气',
  fact: '厚玻璃杯怕突然受热，倒开水容易裂，要先加点温水。',
  steps: [
    { d: roundRect(30, 34, 40, 52, 8), tip: '画一个圆角长方形当杯身' },
    { d: line(30, 44, 70, 44), tip: '上面画一条线当杯口' },
    { d: earc(70, 58, 14, 12, -90, 90), tip: '右边画一个半圆当把手' },
    { d: join('M42 28 Q37 23 42 18 Q47 13 42 8', 'M58 28 Q53 23 58 18 Q63 13 58 8'), tip: '杯口上飘两道热气' },
  ],
} satisfies Work;
