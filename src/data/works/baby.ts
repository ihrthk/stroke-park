import { circle, arc, bulge, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.2) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 2.8));
};
// 把 bulge 的起笔 M 去掉，这样能接在上一段末尾继续画，最后 Z 闭合回真正的起点
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 小身子：脑袋大、身子小，底下两只小脚
const body = join(
  'M43 64 H57 Q64 64 64 71 V86',
  cont(bulge(62, 86, 51, 86, 6.5)),
  'H49',
  cont(bulge(49, 86, 38, 86, 6.5)),
  'H36 V71 Q36 64 43 64 Z',
);

export default {
  id: 'baby',
  name: '小宝宝',
  pinyin: 'xiǎo bǎo bǎo',
  en: 'Baby',
  category: 'people',
  tags: ['家人'],
  difficulty: 2,
  hanzi: '宝',
  desc: '大脑袋、头顶一个小卷毛',
  fact: '人一生只换一次牙，小时候的乳牙一共 20 颗。',
  steps: [
    { d: circle(50, 40, 23), tip: '画一个大圆当脑袋' },
    { d: 'M50 17 Q50 10 56 11 Q60 12 58 15', tip: '头顶画一个小卷毛', detail: '从头顶出发，往右弯一个小钩再回来。' },
    { d: join(circle(44, 42, 2), circle(56, 42, 2)), tip: '点上两只圆圆的大眼睛', fill: true },
    { d: arc(50, 46, 5, 20, 160), tip: '画一个弯弯的小嘴' },
    { d: body, tip: '画一个小身子，底下两只脚', detail: '宝宝身子小，比脑袋窄很多；底边两个小弯就是脚。' },
    {
      d: join(arm(36, 70, 28, 78), arm(64, 70, 72, 78)),
      tip: '两边各画一只小手',
      detail: '短短一条线，画到小圆旁边就停。',
    },
  ],
} satisfies Work;
