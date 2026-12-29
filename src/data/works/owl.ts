import { circle, ellipse, poly, bulge, join, line } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'owl',
  name: '猫头鹰',
  pinyin: 'māo tóu yīng',
  en: 'Owl',
  category: 'animals',
  tags: ['鸟类', '夜行动物'],
  difficulty: 2,
  hanzi: '鹰',
  desc: '头顶两撮羽毛，瞪着一双大眼睛',
  fact: '猫头鹰的头能转差不多 270 度，脖子特别灵活。',
  steps: [
    { d: ellipse(50, 54, 26, 30), tip: '画一个竖着的椭圆当身体' },
    { d: join('M38 27.4 L31 11 L50 24', 'M50 24 L69 11 L62 27.4'), tip: '头顶竖起两撮尖尖的羽毛', detail: '两撮羽毛在头顶正中间碰头，像字母 M。' },
    { d: join(circle(40, 46, 8), circle(60, 46, 8)), tip: '画两个大圆当眼眶' },
    { d: join(circle(40, 46, 2.5), circle(60, 46, 2.5)), tip: '眼眶里点上眼珠', fill: true },
    { d: poly([45, 55, 55, 55, 50, 63]), tip: '两只眼睛下面画三角嘴巴' },
    { d: join(bulge(27.5, 39, 27.5, 69, 28), bulge(72.5, 69, 72.5, 39, 28)), tip: '身体两边各画一条弧线当翅膀' },
    { d: join(line(40, 83.5, 40, 88), line(35, 88, 45, 88), line(60, 83.5, 60, 88), line(55, 88, 65, 88)), tip: '底下画两只小脚' },
  ],
} satisfies Work;
