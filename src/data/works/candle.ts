import { roundRect, wave, drop, bulge, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'candle',
  name: '蜡烛',
  pinyin: 'là zhú',
  en: 'Candle',
  category: 'festival',
  tags: ['生日'],
  difficulty: 1,
  hanzi: '烛',
  desc: '一根圆柱，顶上一团小火苗',
  fact: '火苗把蜡烤化成蜡油，流下来凉了又会变硬。',
  steps: [
    { d: roundRect(34, 42, 32, 40, 3), tip: '画一个长方形当蜡烛' },
    { d: wave(34, 48, 32, 2, 4), tip: '顶上画一条波浪当蜡油' },
    { d: line(50, 42, 50, 34), tip: '正中间画一根短烛芯' },
    { d: drop(50, 10, 16, 26), tip: '烛芯上画一团水滴形火苗' },
    { d: join(line(26, 82, 74, 82), bulge(74, 82, 26, 82, 40)), tip: '底下画个小盘子托住' },
  ],
} satisfies Work;
