import { circle, arc, bulge, line, join, pt, M } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
// 一条手臂 + 圆圆的小手：线只画到手心边，不穿过手掌
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，这样能接在上一段末尾继续画，最后 Z 闭合回真正的起点
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 身子：圆角短袖，底下带两只小脚
const body = join(
  'M38 55 H62 Q70 55 70 65 V86',
  cont(bulge(67, 86, 53, 86, 9)),
  'H47',
  cont(bulge(47, 86, 33, 86, 9)),
  'H30 V65 Q30 55 38 55 Z',
);

export default {
  id: 'boy',
  name: '男孩',
  pinyin: 'nán hái',
  en: 'Boy',
  category: 'people',
  tags: ['家人'],
  difficulty: 2,
  hanzi: '男',
  desc: '短发、短袖，笑着站着的小男孩',
  fact: '人的脑子长得很快，6 岁时已经有大人脑子的九成大了。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(
        `${M(...onHead(205))} Q38 33 44 25 Q50 33 56 25 Q62 33 ${onHead(335).join(' ')}`,
        bulge(...onHead(240), ...onHead(268), 6),
        bulge(...onHead(272), ...onHead(300), 6),
      ),
      tip: '画一排刘海，头顶两撮头发',
      detail: '刘海的两端要踩在圆的线上，中间三个小弯朝下。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: body, tip: '画短袖身子，底下两只小脚', detail: '从左边肩膀起笔，一圈画回来；底边两个小弯就是脚。' },
    {
      d: join(arm(30, 65, 22, 78), arm(70, 65, 78, 78)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
  ],
} satisfies Work;
