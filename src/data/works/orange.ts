import { circle, arc, petal, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'orange',
  name: '橘子',
  pinyin: 'jú zi',
  en: 'Orange',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 1,
  hanzi: '橘',
  desc: '一个大圆，顶上戴一片叶子',
  fact: '橘子皮晒干后叫陈皮，是一味中药，煲汤时也会放。',
  steps: [
    { d: circle(50, 56, 29), tip: '画一个大圆当橘子' },
    { d: join(M(50, 27), Q(49, 22, 50, 17)), tip: '头顶竖一根短短的柄' },
    { d: petal(50, 23, 0, 19, 335, 22), tip: '柄旁边画一片斜斜的叶子' },
    { d: join(circle(41, 52, 1.8), circle(59, 52, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 56, 8, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
