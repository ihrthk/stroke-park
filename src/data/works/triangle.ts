import { poly, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'triangle',
  name: '三角形',
  pinyin: 'sān jiǎo xíng',
  en: 'Triangle',
  category: 'basics',
  tags: ['形状'],
  difficulty: 1,
  hanzi: '三',
  desc: '三条边，三个尖尖角',
  fact: '屋顶、小山、冰淇淋的甜筒，都是三角形。',
  steps: [
    { d: poly([50, 14, 88, 80, 12, 80]), tip: '从顶上开始，画三条边回到顶上' },
    { d: line(50, 14, 50, 80), tip: '从顶点画一条竖线到底边' },
    { d: line(31, 47, 69, 47), tip: '中间画一条横线' },
  ],
} satisfies Work;
