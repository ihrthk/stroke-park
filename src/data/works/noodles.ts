import { ellipse, arc, line, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'noodles',
  name: '一碗面条',
  pinyin: 'yī wǎn miàn tiáo',
  en: 'Noodles',
  category: 'food',
  tags: ['主食'],
  difficulty: 2,
  hanzi: '面',
  desc: '圆圆的碗，里面插着面条和筷子',
  fact: '中国人过生日要吃一碗长寿面，长长的面条代表健康长寿。',
  steps: [
    { d: 'M18 56 Q18 86 50 86 Q82 86 82 56', tip: '画一个弯弯的碗身', detail: '从左边出发，往下绕一个大弧到右边，上面先不封口。' },
    { d: ellipse(50, 56, 32, 7), tip: '碗口画一个扁扁的椭圆' },
    { d: join('M30 52 Q25 44 30 36 Q35 29 31 22', 'M40 50 Q35 43 40 35 Q45 28 41 21', 'M50 49 Q45 42 50 34 Q55 27 51 20'), tip: '碗口画出三根弯弯的面条' },
    { d: join(line(54, 50, 74, 8), line(62, 52, 82, 10)), tip: '右边插一双筷子' },
    { d: join(circle(40, 70, 1.8), circle(60, 70, 1.8)), tip: '在碗上点两只眼睛', fill: true },
    { d: arc(50, 73, 6, 20, 160), tip: '画一个弯弯的笑' },
  ],
} satisfies Work;
