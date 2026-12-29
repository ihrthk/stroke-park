import { circle, arc, bulge, ellipse, line, join, pt, M } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,34)，半径 20
const onHead = (deg: number) => pt(50, 34, 20, deg);
// 手臂只画到手圆旁边
const armTo = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return line(sx, sy, sx + dx * k, sy + dy * k);
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 长袍：上身窄、下摆宽，底边三个小弯
const dress = join(
  'M41 55 H59 L73 86',
  cont(bulge(73, 86, 58, 86, 9.5)),
  cont(bulge(58, 86, 42, 86, 9.5)),
  cont(bulge(42, 86, 27, 86, 9.5)),
  'Z',
);

export default {
  id: 'angel',
  name: '小天使',
  pinyin: 'xiǎo tiān shǐ',
  en: 'Angel',
  category: 'people',
  tags: ['童话'],
  difficulty: 3,
  hanzi: '天',
  desc: '头顶光环、背后一对翅膀，穿着长袍',
  fact: '天使头上的光环英文叫 halo，月亮周围有时也能看到这样的光圈。',
  steps: [
    { d: circle(50, 34, 20), tip: '画一个大圆当脑袋' },
    { d: ellipse(50, 10.5, 9, 2.5), tip: '头顶上画一个椭圆当光环' },
    {
      d: join(
        arc(50, 34, 22, 180, 360),
        `${M(...onHead(210))} Q38 30 43.5 23.5 Q50 30 56.5 23.5 Q62 30 ${onHead(330).join(' ')}`,
        'M28 34 Q23 48 27 58',
        'M72 34 Q77 48 73 58',
      ),
      tip: '画头发：头顶一层，两边垂下来',
      detail: '外圈比脑袋大一点点，刘海剪在额头上。',
    },
    { d: join(circle(43, 36, 1.8), circle(57, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6.5, 25, 155), tip: '画一个弯弯的笑脸' },
    {
      d: join(
        bulge(32, 76, 14, 72, 12) + cont(bulge(14, 72, 32, 58, 14)),
        bulge(68, 58, 86, 72, 14) + cont(bulge(86, 72, 68, 76, 12)),
      ),
      tip: '背后两边各画一只翅膀',
      detail: '翅膀从肩膀后面长出来，往外鼓一个弯再回来。',
    },
    { d: dress, tip: '翅膀前面画长袍，下摆三个小弯', detail: '从左肩起笔，一直画到下摆，再回到右肩。' },
    {
      d: join(armTo(37, 61, 45, 72), circle(45, 72, 3), armTo(63, 61, 55, 72), circle(55, 72, 3)),
      tip: '两条手臂弯过来，手合在胸前',
    },
  ],
} satisfies Work;
