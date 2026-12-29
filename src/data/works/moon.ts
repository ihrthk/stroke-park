import { arc, star, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'moon',
  name: '月亮',
  pinyin: 'yuè liang',
  en: 'Moon',
  category: 'nature',
  tags: ['天气'],
  difficulty: 1,
  hanzi: '月',
  desc: '弯弯的月牙，挂着两颗小星星',
  fact: '月亮自己不发光，我们看到的月光是它反射的太阳光。',
  steps: [
    { d: arc(50, 50, 34, 298.8, 61.2), tip: '画一道大大的弯弧' },
    { d: arc(70, 50, 30, 96.9, 263.1), tip: '右边再弯一道，变成月牙' },
    {
      d: join(circle(24.5, 44, 1.8), circle(32.5, 44, 1.8), star(80, 38, 6), star(84, 60, 4.5)),
      tip: '点上眼睛，旁边加两颗星星',
      fill: true,
    },
    { d: arc(28.5, 51, 4, 20, 160), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
