import { circle, ellipse, zigzag, pt, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'monster',
  name: '小怪兽',
  pinyin: 'xiǎo guài shòu',
  en: 'Monster',
  category: 'animals',
  tags: ['幻想', '怪兽'],
  difficulty: 3,
  hanzi: '怪',
  desc: '圆滚滚的身子，两根触角，三只眼睛',
  steps: [
    { d: circle(50, 56, 26), tip: '画一个大圆当身体' },
    { d: join(`${M(...pt(50, 56, 26, 250))} ${Q(36, 18, 29, 15)}`, circle(28, 13, 2.5), `${M(...pt(50, 56, 26, 290))} ${Q(64, 18, 71, 15)}`, circle(72, 13, 2.5)), tip: '头顶伸出两根带小球的触角' },
    { d: join(`${M(...pt(50, 56, 26, 190))} ${Q(12, 48, 8, 38)}`, circle(8, 35, 3)), tip: '左边伸一只手，顶个圆手掌' },
    { d: join(`${M(...pt(50, 56, 26, 350))} ${Q(88, 48, 92, 38)}`, circle(92, 35, 3)), tip: '右边也伸一只手' },
    { d: join(circle(40, 50, 2), circle(50, 47, 2), circle(60, 50, 2)), tip: '点上三只眼睛', fill: true },
    { d: zigzag(40, 64, 20, 3.5, 4), tip: '画一排锯齿当牙齿' },
    { d: join(ellipse(42, 86, 6, 4), ellipse(58, 86, 6, 4)), tip: '底下画两只椭圆小脚' },
  ],
} satisfies Work;
