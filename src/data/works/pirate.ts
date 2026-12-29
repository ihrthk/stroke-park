import { circle, arc, bulge, line, join, pt, poly, roundRect } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋：圆心 (50,40)，半径 20
const onHead = (deg: number) => pt(50, 40, 20, deg);
const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 条纹衫身子，底下带两只小脚
const body = join(
  'M38 61 H62 Q71 61 71 71 V87',
  cont(bulge(68, 87, 53, 87, 9)),
  'H47',
  cont(bulge(47, 87, 32, 87, 9)),
  'H29 V71 Q29 61 38 61 Z',
);

export default {
  id: 'pirate',
  name: '海盗',
  pinyin: 'hǎi dào',
  en: 'Pirate',
  category: 'people',
  tags: ['冒险'],
  difficulty: 4,
  hanzi: '海',
  desc: '三角帽、眼罩、大胡子，腰里系腰带',
  fact: '海盗的黑色骷髅旗叫“快乐罗杰”，大约 300 年前就有了。',
  steps: [
    { d: circle(50, 40, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(
        `M${onHead(225).join(' ')} Q50 0 ${onHead(315).join(' ')}`,
        poly([35.9, 25.9, 25, 16, 42, 17.1]),
        poly([64.1, 25.9, 75, 16, 58, 17.1]),
        circle(50, 17, 2.5),
        line(...onHead(190), ...onHead(350)),
      ),
      tip: '戴一顶三角帽，横着系一根带子',
      detail: '帽子先贴着头顶拱起来，两边再各翘起一个角；带子从脑袋左边一直画到右边。',
    },
    {
      d: join(circle(43, 42, 4.5), circle(57, 42, 1.8)),
      tip: '戴一个眼罩，点上另一只眼睛',
      fill: true,
      detail: '眼罩是大圆，要碰到上面那根带子。',
    },
    {
      d: join('M34 52 Q42 62 50 56 Q58 62 66 52', arc(50, 46, 6, 25, 155)),
      tip: '画嘴巴，下巴画两撇大胡子',
      detail: '嘴巴在上，胡子是两个朝上的小弯，贴着下巴。',
    },
    { d: circle(71.5, 35, 2), tip: '脑袋右边挂一个小耳环' },
    { d: body, tip: '画条纹衫身子，底下两只小脚', detail: '从左肩起笔，一圈画回到左肩；底边两个小弯就是脚。' },
    {
      d: join(arm(29, 67, 21, 78), arm(71, 67, 79, 78)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    { d: join(line(29.5, 80, 70.5, 80), roundRect(47, 77, 6, 6, 1)), tip: '腰上画一条腰带和扣子' },
    { d: join(line(29.5, 68, 70.5, 68), line(29.5, 74, 70.5, 74)), tip: '衣服上画两道横条纹' },
  ],
} satisfies Work;
