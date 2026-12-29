import { circle, line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bus',
  name: '公交车',
  pinyin: 'gōng jiāo chē',
  en: 'Bus',
  category: 'transport',
  tags: ['汽车'],
  difficulty: 3,
  hanzi: '车',
  desc: '方方车身，一排窗户，一扇双开门',
  fact: '一辆公交车能坐下几十个人，比小汽车多得多。',
  steps: [
    {
      d: 'M14 22 H86 Q90 22 90 26 V60 Q90 64 86 64 H78 A8 8 0 0 0 62 64 H38 A8 8 0 0 0 22 64 H14 Q10 64 10 60 V26 Q10 22 14 22 Z',
      tip: '画车身，底下留两个半圆缺口',
      detail: '缺口是给轮子住的“小房子”，画不圆也没关系。',
    },
    { d: join(roundRect(14, 30, 14, 12, 2), roundRect(32, 30, 14, 12, 2), roundRect(50, 30, 14, 12, 2)), tip: '车身上画三扇方窗户' },
    { d: join('M68 64 V32 Q68 30 70 30 H80 Q82 30 82 32 V64', line(75, 30, 75, 64)), tip: '右边画一扇双开门' },
    { d: join(circle(30, 64, 6), circle(70, 64, 6)), tip: '缺口里各画一个轮子' },
    { d: join(circle(30, 64, 2.2), circle(70, 64, 2.2)), tip: '轮子中间各点一个圆点', fill: true },
    { d: circle(86.5, 54, 2), tip: '车头点一个圆当车灯', fill: true },
    { d: line(6, 78, 94, 78), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
