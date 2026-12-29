import { circle, arc, bulge, line, join, pt, M, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 白大褂：圆角身子，底下带两只小脚
const body = join(
  'M38 55 H62 Q70 55 70 65 V86',
  cont(bulge(67, 86, 53, 86, 9)),
  'H47',
  cont(bulge(47, 86, 33, 86, 9)),
  'H30 V65 Q30 55 38 55 Z',
);

export default {
  id: 'doctor',
  name: '医生',
  pinyin: 'yī shēng',
  en: 'Doctor',
  category: 'people',
  tags: ['职业'],
  difficulty: 3,
  hanzi: '医',
  desc: '短头发，白大褂上有个红十字',
  fact: '听诊器是 200 年前一位法国医生发明的，因为他不好意思把耳朵贴在病人胸口。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    {
      d: `${M(...onHead(205))} Q38 31 44 25.5 Q50 31 56 25.5 Q62 31 ${onHead(335).join(' ')}`,
      tip: '画一排短短的头发',
      detail: '两端踩在圆的线上，三个小弯朝下，弯得浅一点就是短发。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: body, tip: '画白大褂身子，底下两只小脚', detail: '从左肩起笔，一圈画回到左肩；底边两个小弯就是脚。' },
    {
      d: join('M44 55 L50 61 L56 55', 'M41 56 Q50 88 59 56', circle(50, 74.5, 2.5)),
      tip: '画个领口，再挂上听诊器',
      detail: '听诊器是一条从左肩垂到右肩的弯线，底下一个小圆是听头。',
    },
    {
      d: join(arm(30, 65, 22, 78), arm(70, 65, 78, 78)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    {
      d: poly([59.5, 61, 64.5, 61, 64.5, 64, 67.5, 64, 67.5, 68, 64.5, 68, 64.5, 71, 59.5, 71, 59.5, 68, 56.5, 68, 56.5, 64, 59.5, 64]),
      tip: '胸前画一个十字',
    },
  ],
} satisfies Work;
