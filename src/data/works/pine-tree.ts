import { poly, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'pine-tree',
  name: '松树',
  pinyin: 'sōng shù',
  en: 'Pine tree',
  category: 'nature',
  tags: ['植物'],
  difficulty: 2,
  hanzi: '松',
  desc: '三层三角叠起来，底下一截小树干',
  fact: '松树的叶子细细长长像针，到了冬天也不掉，所以叫常绿树。',
  steps: [
    { d: poly([36, 34, 50, 10, 64, 34]), tip: '先画一个三角形当树尖' },
    { d: join('M28 56 L40 34', 'M60 34 L72 56 L28 56'), tip: '左右各斜画一道，连出第二层' },
    { d: join('M20 80 L32 56', 'M68 56 L80 80 L20 80'), tip: '再画一层更大的' },
    { d: join(line(46, 80, 46, 92), line(54, 80, 54, 92)), tip: '底下画两根短线当树干' },
    { d: line(14, 92, 86, 92), tip: '最后画一条虚线当草地', dash: true },
  ],
} satisfies Work;
