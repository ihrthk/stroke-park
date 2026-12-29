import { circle, arc, line, pt, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

const leg = (pts: number[]) => `${M(pts[0], pts[1])} ${L(pts[2], pts[3], pts[4], pts[5])}`;
const P = (deg: number) => pt(50, 58, 20, deg);

export default {
  id: 'spider',
  name: '蜘蛛',
  pinyin: 'zhī zhū',
  en: 'Spider',
  category: 'animals',
  tags: ['小动物'],
  difficulty: 2,
  hanzi: '蛛',
  desc: '圆肚子小脑袋，旁边伸出八条腿',
  fact: '蜘蛛不是昆虫，它有八条腿，昆虫只有六条。蜘蛛丝比同样粗的钢丝还结实。',
  steps: [
    { d: circle(50, 58, 20), tip: '画一个大圆当肚子' },
    { d: circle(50, 29, 9), tip: '上面接一个小圆当脑袋' },
    { d: line(50, 5, 50, 20), tip: '头顶画一根蛛丝挂着它', dash: true },
    {
      d: join(leg([...P(150), 18, 38, 13, 26]), leg([...P(172), 14, 48, 6, 52]), leg([...P(188), 14, 68, 6, 64]), leg([...P(210), 18, 78, 13, 90])),
      tip: '左边画四条弯弯的腿',
    },
    {
      d: join(leg([...P(30), 82, 38, 87, 26]), leg([...P(8), 86, 48, 94, 52]), leg([...P(-28), 86, 68, 94, 64]), leg([...P(-30), 82, 78, 87, 90])),
      tip: '右边也画四条腿',
    },
    { d: join(circle(46, 29, 1.8), circle(54, 29, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 31, 3.5, 20, 160), tip: '眼睛下面画一个笑' },
  ],
} satisfies Work;
