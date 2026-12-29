import { circle, arc, bulge, line, join, pt, M, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number, r = 3) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - (r - 0.6)) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, r));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 身子：圆角紧身衣，底下带两只小脚
const body = join(
  'M38 55 H62 Q70 55 70 65 V86',
  cont(bulge(67, 86, 53, 86, 9)),
  'H47',
  cont(bulge(47, 86, 33, 86, 9)),
  'H30 V65 Q30 55 38 55 Z',
);
// 披风：从右肩出发，往下张开，底边四个小弯，再回到左肩
const cape = join(
  'M70 60 Q74 74 73 91',
  cont(bulge(73, 91, 62, 91, 7.5)),
  cont(bulge(62, 91, 50, 91, 7.5)),
  cont(bulge(50, 91, 38, 91, 7.5)),
  cont(bulge(38, 91, 27, 91, 7.5)),
  'Q26 74 30 60',
);

export default {
  id: 'superhero',
  name: '超人',
  pinyin: 'chāo rén',
  en: 'Superhero',
  category: 'people',
  tags: ['英雄'],
  difficulty: 3,
  hanzi: '人',
  desc: '披风、举拳头，胸前一个菱形标志',
  fact: '漫画里的超人 1938 年第一次亮相，那时他只会跳得很高，后来才会飞。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(`${M(...onHead(205))} Q36 31 40 25 Q45 31 50 25 Q55 31 60 25 Q64 31 ${onHead(335).join(' ')}`, 'M50 25 Q45 31 50 34 Q54 34 53 31'),
      tip: '画刘海，中间垂下一撮卷发',
      detail: '刘海两端踩在圆的线上，中间那个小钩朝下弯。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: cape, tip: '身后画一件大大的披风', detail: '从右边肩膀出发，往下张开，底边画四个小弯，再回到左肩。' },
    { d: body, tip: '披风前面画身子，底下两只脚', detail: '从左肩起笔，一圈画回到左肩；底边两个小弯就是脚。' },
    {
      d: join(arm(30, 65, 22, 78), arm(70, 62, 81, 47, 3.4)),
      tip: '左边手臂垂下，右边举起拳头',
      detail: '线画到拳头旁边就停，别穿进拳头里。',
    },
    { d: poly([50, 61, 57, 66, 50, 71, 43, 66]), tip: '胸前画一个菱形当标志' },
  ],
} satisfies Work;
