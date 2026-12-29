import { circle, poly, arc, join, line, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const CX = 50, CY = 52;
const P = (r: number, deg: number) => pt(CX, CY, r, deg).join(' ');
/** 一团卷毛：底边两点在大圆上，控制点往外推 */
const bump = (a: number) => `M${P(23, a)} Q${P(29.7, a + 22.5)} ${P(23, a + 45)}`;

export default {
  id: 'sheep',
  name: '小绵羊',
  pinyin: 'xiǎo mián yáng',
  en: 'Sheep',
  category: 'animals',
  tags: ['农场'],
  difficulty: 2,
  hanzi: '羊',
  desc: '卷卷的毛围着一个圆脸',
  fact: '绵羊的毛每年要剪一次，剪下来的毛能纺成毛线。',
  steps: [
    { d: join(bump(180), bump(225), bump(270), bump(315)), tip: '画四团卷毛，围住头顶' },
    { d: join(bump(0), bump(45), bump(90), bump(135)), tip: '下面再画四团，围成一圈' },
    { d: circle(CX, CY, 16), tip: '圈里画一个圆当脸' },
    {
      d: join(`M${P(23, 135)} Q24 70 22 80 Q32 80 ${P(23, 135)}`, `M${P(23, 45)} Q76 70 78 80 Q68 80 ${P(23, 45)}`),
      tip: '毛底下伸出两只耷拉的耳朵',
    },
    { d: join(circle(43, 49, 1.8), circle(57, 49, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: join(poly([46, 55, 54, 55, 50, 59]), line(50, 59, 50, 62), arc(45, 62, 5, 0, 70), arc(55, 62, 5, 110, 180)), tip: '画个小三角鼻子和 w 嘴' },
  ],
} satisfies Work;
