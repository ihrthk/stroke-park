import { circle, arc, bulge, line, join, pt, M } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，这样能接在上一段末尾继续画，最后 Z 闭合回真正的起点
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 裙子：上身窄、裙摆宽，底边三个小弯
const dress = join(
  'M41 55 H59 L73 86',
  cont(bulge(73, 86, 58, 86, 9.5)),
  cont(bulge(58, 86, 42, 86, 9.5)),
  cont(bulge(42, 86, 27, 86, 9.5)),
  'Z',
);

export default {
  id: 'girl',
  name: '女孩',
  pinyin: 'nǚ hái',
  en: 'Girl',
  category: 'people',
  tags: ['家人'],
  difficulty: 2,
  hanzi: '女',
  desc: '长发、裙子，笑眯眯的小女孩',
  fact: '人的头发一个月大约能长 1 厘米。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(arc(50, 34, 22, 180, 360), `${M(...onHead(210))} Q38 30 43.5 23.5 Q50 30 56.5 23.5 Q62 30 ${onHead(335).join(" ")}`),
      tip: '头顶盖一层头发，剪出刘海',
      detail: '外圈比脑袋大一点点，两端落在耳朵的位置。',
    },
    {
      d: join('M28 34 Q23 50 27 66', 'M72 34 Q77 50 73 66'),
      tip: '两边各垂下一缕长发',
      detail: '从头发外圈的两端出发，往外鼓一点，垂到肩膀旁边。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: dress, tip: '画一条上身窄、下摆宽的裙子', detail: '从左肩起笔，到裙摆画三个朝下的小弯，再回到右肩。' },
    {
      d: join(arm(37, 61, 24, 74), arm(63, 61, 76, 74)),
      tip: '两边各画一条手臂和小手',
      detail: '手臂从裙子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
  ],
} satisfies Work;
