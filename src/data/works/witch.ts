import { circle, arc, bulge, line, join, pt, poly, star } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,38)，半径 20
const onHead = (deg: number) => pt(50, 38, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 长袍：上身窄、下摆宽，底边三个小弯
const dress = join(
  'M41 59 H59 L73 88',
  cont(bulge(73, 88, 58, 88, 9.5)),
  cont(bulge(58, 88, 42, 88, 9.5)),
  cont(bulge(42, 88, 27, 88, 9.5)),
  'Z',
);

export default {
  id: 'witch',
  name: '小女巫',
  pinyin: 'xiǎo nǚ wū',
  en: 'Witch',
  category: 'people',
  tags: ['童话'],
  difficulty: 3,
  hanzi: '巫',
  desc: '歪尖帽、长发，袍子上别着一颗星',
  fact: '每年 10 月 31 日万圣节前夜，孩子们喜欢扮成小女巫去讨糖。',
  steps: [
    { d: circle(50, 38, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(arc(50, 38, 22, 215, 325), poly([...pt(50, 38, 22, 235), 56, 5, ...pt(50, 38, 22, 305)]), line(44.8, 14, 60, 14)),
      tip: '戴一顶尖尖的歪帽子',
      detail: '先画贴着头顶的一道帽檐，再画三角帽身，帽尖往右歪一点。',
    },
    {
      d: join('M32 25.4 Q23 40 30 60', 'M68 25.4 Q77 40 70 60'),
      tip: '帽子两边各垂下一缕长发',
      detail: '从帽檐两端出发，贴着脑袋外侧往下垂。',
    },
    { d: join(circle(43, 40, 1.8), circle(57, 40, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 42, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: dress, tip: '画一件长袍，下摆三个小弯', detail: '从左肩起笔，一直画到下摆，再回到右肩。' },
    { d: star(50, 72, 4.5), tip: '袍子中间画一颗小星星' },
    {
      d: join(arm(37, 64, 24, 76), arm(63, 64, 76, 76)),
      tip: '两边各画一条手臂和小手',
      detail: '手臂从袍子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
  ],
} satisfies Work;
