import { roundRect, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'chair',
  name: '椅子',
  pinyin: 'yǐ zi',
  en: 'Chair',
  category: 'things',
  tags: ['家具'],
  difficulty: 2,
  hanzi: '子',
  desc: '圆角椅背，两根柱，扁坐垫两条腿',
  fact: '古时候的中国人不坐椅子，是跪坐在席子上的，椅子是后来才传进来的。',
  steps: [
    { d: roundRect(28, 14, 44, 32, 8), tip: '画一个圆角长方形当椅背' },
    { d: line(32, 30, 68, 30), tip: '椅背里画一条横线' },
    { d: join(line(34, 46, 34, 62), line(66, 46, 66, 62)), tip: '椅背下面画两根竖柱' },
    { d: roundRect(16, 62, 68, 10, 3), tip: '竖柱下面画一个扁扁的坐垫' },
    { d: join(line(22, 72, 18, 86), line(78, 72, 82, 86)), tip: '坐垫底下画两条腿' },
  ],
} satisfies Work;
