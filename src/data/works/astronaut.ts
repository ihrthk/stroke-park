import { circle, arc, line, join, roundRect } from '../kit.ts';
import type { Work } from '../kit.ts';

// 一条手臂 + 圆圆的大手套
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.6) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3.4));
};

export default {
  id: 'astronaut',
  name: '宇航员',
  pinyin: 'yǔ háng yuán',
  en: 'Astronaut',
  category: 'people',
  tags: ['职业', '太空'],
  difficulty: 3,
  hanzi: '宇',
  desc: '圆头盔、胖宇航服，胸前有小面板',
  fact: '宇航员在太空里会长高几厘米，回到地球后又缩回去。',
  steps: [
    { d: circle(50, 30, 21), tip: '画一个大圆当头盔' },
    { d: circle(50, 32, 15), tip: '头盔里画个小圆当脸' },
    { d: join(circle(44, 34, 1.8), circle(56, 34, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 36, 5.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: 'M38 52 H62 Q71 52 71 62 V82 H29 V62 Q29 52 38 52 Z', tip: '头盔下面画胖胖的宇航服' },
    {
      d: join(roundRect(43, 58, 14, 9, 2), circle(46.5, 62.5, 1.3), circle(53.5, 62.5, 1.3)),
      tip: '胸前画一个小面板和按钮',
    },
    {
      d: join(arm(29, 62, 21, 74), arm(71, 62, 79, 74)),
      tip: '两边各画手臂和大手套',
      detail: '线从衣服边上出发，画到手套旁边就停，别穿进手套里。',
    },
    { d: join(roundRect(33, 82, 13, 8, 3), roundRect(54, 82, 13, 8, 3)), tip: '底下画两只圆头大靴子' },
  ],
} satisfies Work;
