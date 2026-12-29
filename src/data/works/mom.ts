import { circle, arc, bulge, line, join, pt, M, L, roundRect } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 长裙：上身窄、裙摆宽，底边三个小弯
const dress = join(
  'M41 55 H59 L72 88',
  cont(bulge(72, 88, 57, 88, 9.5)),
  cont(bulge(57, 88, 43, 88, 9.5)),
  cont(bulge(43, 88, 28, 88, 9.5)),
  'Z',
);

export default {
  id: 'mom',
  name: '妈妈',
  pinyin: 'mā ma',
  en: 'Mom',
  category: 'people',
  tags: ['家人'],
  difficulty: 3,
  hanzi: '妈',
  desc: '长卷发、长裙，腰间系着腰带',
  fact: '“妈妈”这个词在很多语言里都很像，因为 m、a 是宝宝最早会发的音。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(arc(50, 34, 22, 180, 360), `${M(...onHead(210))} Q38 30 43.5 23.5 Q50 30 56.5 23.5 Q62 30 ${onHead(335).join(" ")}`),
      tip: '头顶盖一层头发，剪出刘海',
      detail: '外圈比脑袋大一点点，两端落在耳朵的位置。',
    },
    {
      d: join('M28 34 Q21 48 26 58 Q29 64 25 68', 'M72 34 Q79 48 74 58 Q71 64 75 68'),
      tip: '两边各垂下一缕卷发',
      detail: '从头发外圈的两端出发，弯两下，垂到肩膀旁边。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    { d: dress, tip: '画一条长裙，下摆画三个小弯', detail: '从左肩起笔，一直画到裙摆，再回到右肩。' },
    {
      d: join(arm(37, 61, 24, 74), arm(63, 61, 76, 74)),
      tip: '两边各画一条手臂和小手',
      detail: '手臂从裙子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    {
      d: join(line(35.5, 70, 64.5, 70), roundRect(47.5, 67.5, 5, 5, 1)),
      tip: '腰上画一条腰带和扣子',
    },
  ],
} satisfies Work;
