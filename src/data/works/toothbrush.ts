import { line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'toothbrush',
  name: '牙刷',
  pinyin: 'yá shuā',
  en: 'Toothbrush',
  category: 'things',
  tags: ['日用品'],
  difficulty: 1,
  hanzi: '牙',
  desc: '一根长柄，一头是宽刷头，一排刷毛',
  fact: '牙刷用久了刷毛会叉开，一般 3 个月就要换一支新的。',
  steps: [
    {
      d: 'M12 52 H58 L66 47 H88 Q92 47 92 51 V63 Q92 67 88 67 H66 L58 62 H12 Q8 62 8 57 Q8 52 12 52 Z',
      tip: '画一根牙刷柄，右边是刷头',
    },
    { d: join(line(68, 47, 68, 38), line(73, 47, 73, 38), line(78, 47, 78, 38), line(83, 47, 83, 38), line(88, 47, 88, 38)), tip: '刷头上画一排小刷毛' },
    { d: 'M66 37 Q70 26 78 31 Q86 24 90 36 Q78 41 66 37 Z', tip: '刷毛上挤一条牙膏' },
  ],
} satisfies Work;
