import { bulge, line, join, drop, M } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'umbrella',
  name: '雨伞',
  pinyin: 'yǔ sǎn',
  en: 'Umbrella',
  category: 'things',
  tags: ['雨具'],
  difficulty: 2,
  hanzi: '伞',
  desc: '大半圆伞面，波浪边，一根弯钩伞杆',
  fact: '「伞」这个字，长得就像一把撑开的伞。',
  steps: [
    { d: bulge(16, 46, 84, 46, 34), tip: '画一个大半圆当伞面' },
    { d: join(bulge(84, 46, 67, 46, 9.5), bulge(67, 46, 50, 46, 9.5), bulge(50, 46, 33, 46, 9.5), bulge(33, 46, 16, 46, 9.5)), tip: '伞面底边画四个小波浪' },
    { d: join(line(50, 12, 33, 46), line(50, 12, 67, 46)), tip: '从伞顶画两条线到波浪' },
    { d: join(M(50, 46), 'V78 A8 8 0 0 1 34 78 V72'), tip: '中间画一根伞杆，下面弯个钩' },
    { d: join(drop(14, 58, 6, 10), drop(86, 58, 6, 10), drop(84, 14, 6, 10)), tip: '旁边滴几滴小雨点' },
  ],
} satisfies Work;
