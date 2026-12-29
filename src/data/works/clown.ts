import { circle, arc, bulge, line, join, pt, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,38)，半径 20
const onHead = (deg: number) => pt(50, 38, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 身子：圆角上衣，底下带两只小脚
const body = join(
  'M39 59 H61 Q70 59 70 69 V87',
  cont(bulge(67, 87, 53, 87, 9)),
  'H47',
  cont(bulge(47, 87, 33, 87, 9)),
  'H30 V69 Q30 59 39 59 Z',
);

export default {
  id: 'clown',
  name: '小丑',
  pinyin: 'xiǎo chǒu',
  en: 'Clown',
  category: 'people',
  tags: ['职业'],
  difficulty: 3,
  hanzi: '小',
  desc: '尖帽子、爆炸头、红鼻子和大笑脸',
  fact: '小丑的红鼻子还有一个专门的节日叫“红鼻子日”，那天大家戴上红鼻子做慈善。',
  steps: [
    { d: circle(50, 38, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(poly([...onHead(250), 50, 9, ...onHead(290)]), circle(50, 8, 2.6)),
      tip: '头顶画一顶尖帽，顶上加个球',
      detail: '帽子的两只脚踩在圆的线上，小球压在帽尖上。',
    },
    {
      d: join(circle(24.4, 31.1, 6), circle(24.4, 44.9, 6), circle(75.6, 31.1, 6), circle(75.6, 44.9, 6)),
      tip: '脸两边各画两个圆当卷发',
      detail: '四个圆要贴着脑袋的线，一边两个。',
    },
    {
      d: join(circle(44, 39, 1.8), circle(56, 39, 1.8), circle(50, 46, 3)),
      tip: '点眼睛，中间画个大圆鼻子',
      fill: true,
    },
    { d: arc(50, 43, 11, 20, 160), tip: '画一个超级大的笑脸' },
    { d: body, tip: '画上衣身子，底下两只小脚', detail: '从左肩起笔，一圈画回到左肩；底边两个小弯就是脚。' },
    { d: join(circle(50, 68, 1.6), circle(50, 76, 1.6)), tip: '身上点两颗扣子', fill: true },
    {
      d: join(arm(30, 67, 22, 78), arm(70, 67, 78, 78)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
  ],
} satisfies Work;
