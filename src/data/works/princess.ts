import { circle, arc, bulge, line, join, pt, M, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,36)，半径 20
const onHead = (deg: number) => pt(50, 36, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 大裙摆：上身窄、下摆宽，底边三个小弯
const dress = join(
  'M42 57 H58 L74 88',
  cont(bulge(74, 88, 58, 88, 9.5)),
  cont(bulge(58, 88, 42, 88, 9.5)),
  cont(bulge(42, 88, 26, 88, 9.5)),
  'Z',
);

export default {
  id: 'princess',
  name: '公主',
  pinyin: 'gōng zhǔ',
  en: 'Princess',
  category: 'people',
  tags: ['童话'],
  difficulty: 3,
  hanzi: '主',
  desc: '小皇冠、长头发，穿着圆点大裙摆',
  fact: '公主的英文是 Princess，王子的英文是 Prince。',
  steps: [
    { d: circle(50, 36, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(
        arc(50, 36, 22, 180, 360),
        `${M(...onHead(210))} Q38 32 43.5 25.5 Q50 32 56.5 25.5 Q62 32 ${onHead(330).join(' ')}`,
        'M28 36 Q23 52 27 68',
        'M72 36 Q77 52 73 68',
      ),
      tip: '画头发：头顶一层，两边垂下来',
      detail: '外圈比脑袋大一点点，刘海剪在额头上，两缕头发垂到肩膀旁边。',
    },
    {
      d: poly([43, 15, 43, 7, 47, 11, 50, 5, 53, 11, 57, 7, 57, 15]),
      tip: '头顶戴一顶三个尖的小皇冠',
      detail: '皇冠的底边要压在头发上，别悬空。',
    },
    { d: join(circle(43, 38, 1.8), circle(57, 38, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 40, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: dress, tip: '画一条大裙摆，底边三个小弯', detail: '从左肩起笔，一直画到裙摆，再回到右肩。' },
    {
      d: join(arm(39, 63, 25, 75), arm(61, 63, 75, 75)),
      tip: '两边各画一条手臂和小手',
      detail: '手臂从裙子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    {
      d: join(circle(42, 76, 1.3), circle(50, 82, 1.3), circle(58, 76, 1.3), circle(46, 68, 1.3), circle(54, 68, 1.3)),
      tip: '裙子上点五颗小圆点',
      fill: true,
    },
  ],
} satisfies Work;
