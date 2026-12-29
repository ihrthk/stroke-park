import { bulge, pt, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 树冠：以 (50,40) 为心，六个点围一圈，每两点之间鼓一个包
const P = (a: number) => pt(50, 40, 24, a);
const bump = (a: number, b: number) => bulge(...P(a), ...P(b), 13);
const crownL = join(bump(120, 180), bump(180, 240), bump(240, 300));
const crownR = join(bump(300, 0), bump(0, 60), bump(60, 120));

export default {
  id: 'tree',
  name: '大树',
  pinyin: 'dà shù',
  en: 'Tree',
  category: 'nature',
  tags: ['植物'],
  difficulty: 2,
  hanzi: '树',
  desc: '圆鼓鼓的树冠，加一根粗树干',
  fact: '树叶能吸进空气里的二氧化碳，再放出我们需要的氧气。',
  steps: [
    { d: crownL, tip: '从左下往上画三个鼓包', detail: '鼓包要画得圆圆的，像三个小馒头连起来。' },
    { d: crownR, tip: '再画三个鼓包接回起点' },
    { d: join(line(45, 67.8, 42, 90), line(55, 67.8, 58, 90)), tip: '下面画两根竖线当树干', detail: '两根线从树冠最下面的鼓包上出发，别悬空。' },
    { d: 'M47 73 Q49.5 77 47 81', tip: '树干上画一道小纹' },
    { d: line(26, 90, 74, 90), tip: '最后画一条虚线当草地', dash: true },
  ],
} satisfies Work;
