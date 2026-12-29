import { circle, arc, bulge, line, join, pt, M, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，这样能接在上一段末尾继续画，最后 Z 闭合回真正的起点
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 身子：圆角衬衫，底下带两只小脚，比男孩宽一点
const body = join(
  'M38 55 H62 Q71 55 71 65 V86',
  cont(bulge(68, 86, 53, 86, 9)),
  'H47',
  cont(bulge(47, 86, 32, 86, 9)),
  'H29 V65 Q29 55 38 55 Z',
);

export default {
  id: 'dad',
  name: '爸爸',
  pinyin: 'bà ba',
  en: 'Dad',
  category: 'people',
  tags: ['家人'],
  difficulty: 3,
  hanzi: '爸',
  desc: '短发、小胡子，衬衫上系着领带',
  fact: '爸爸的嗓子比较低，因为爸爸的声带比妈妈的更长、更厚。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    {
      d: `${M(...onHead(205))} Q38 31 44 25.5 Q50 31 56 25.5 Q62 31 ${onHead(335).join(' ')}`,
      tip: '画一排短短的头发',
      detail: '两端踩在圆的线上，三个小弯朝下，弯得浅一点就是短发。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    {
      d: join('M40 42 Q45 38.5 50 42 Q55 38.5 60 42', arc(50, 43, 6, 25, 155)),
      tip: '画两撇小胡子，下面画嘴巴', detail: '胡子是两个朝上的小弯，嘴巴画在胡子下面。',
    },
    { d: body, tip: '画衬衫身子，底下两只脚', detail: '从左肩起笔，一圈画回到左肩；底边两个小弯就是脚。' },
    {
      d: join(arm(29, 65, 21, 78), arm(71, 65, 79, 78)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    {
      d: join(poly([46, 57, 54, 57, 50, 62]), poly([50, 62, 53, 72, 50, 76, 47, 72])),
      tip: '胸前画一条领带',
    },
  ],
} satisfies Work;
