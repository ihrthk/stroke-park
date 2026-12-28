import { poly, roundRect, circle, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'house',
  name: '小房子',
  pinyin: 'xiǎo fáng zi',
  en: 'House',
  category: 'things',
  difficulty: 2,
  hanzi: '房',
  desc: '三角屋顶、方身子，再加一扇小门',
  steps: [
    { d: poly([18, 50, 50, 18, 82, 50]), tip: '先画一个三角形当屋顶' },
    { d: roundRect(24, 50, 52, 36, 1.5), tip: '屋顶下面画个长方形当墙' },
    { d: 'M43 86 V70 A7 7 0 0 1 57 70 V86', tip: '中间画一扇圆圆顶的门' },
    { d: join(roundRect(29, 58, 10, 10, 2), line(34, 58, 34, 68), line(29, 63, 39, 63)), tip: '门左边画一扇田字窗' },
    { d: join(roundRect(61, 58, 10, 10, 2), line(66, 58, 66, 68), line(61, 63, 71, 63)), tip: '门右边也画一扇' },
    { d: 'M62 22 H70 V38 L62 30 Z', tip: '屋顶右边加个小烟囱' },
    { d: join(circle(70, 14, 3.5), circle(77, 8, 2.5)), tip: '烟囱上冒出两个小烟圈' },
  ],
} satisfies Work;
