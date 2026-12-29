import { circle, line, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 50, HY = 58, HR = 24;
const E = (deg: number) => pt(HX, HY, HR + 12, deg); // 耳朵圆心：离头心 24+12，刚好贴在头上

export default {
  id: 'mouse',
  name: '老鼠',
  pinyin: 'lǎo shǔ',
  en: 'Mouse',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 2,
  hanzi: '鼠',
  desc: '大圆耳朵、尖鼻子、小胡须',
  fact: '老鼠的门牙会一直长，所以要不停啃东西把牙磨短。',
  steps: [
    { d: circle(HX, HY, HR), tip: '画一个大圆当脑袋' },
    { d: circle(...E(235), 12), tip: '左上贴一个大圆当耳朵' },
    { d: circle(...E(305), 12), tip: '右边也贴一个大圆耳朵' },
    { d: join(circle(41, 52, 1.8), circle(59, 52, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: circle(50, 78.5, 2.6), tip: '下巴尖上点一个圆鼻子', fill: true },
    {
      d: join(line(38, 68, 22, 64), line(37, 72, 21, 72), line(38, 76, 22, 80), line(62, 68, 78, 64), line(63, 72, 79, 72), line(62, 76, 78, 80)),
      tip: '脸颊两边各画三根胡须',
    },
  ],
} satisfies Work;
