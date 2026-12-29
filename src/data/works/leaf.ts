import { line, join, C, M } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'leaf',
  name: '叶子',
  pinyin: 'yè zi',
  en: 'Leaf',
  category: 'nature',
  tags: ['植物'],
  difficulty: 1,
  hanzi: '叶',
  desc: '两头尖尖，中间一根叶脉',
  fact: '叶子上的叶脉像一根根小水管，给叶子送去水和养分。',
  steps: [
    { d: `${M(50, 10)} ${C(74, 26, 74, 66, 50, 82)}`, tip: '从尖尖往右弯到下面的尖' },
    { d: `${M(50, 82)} ${C(26, 66, 26, 26, 50, 10)}`, tip: '左边再弯一道，接回上面的尖' },
    { d: line(50, 20, 50, 92), tip: '从上往下画一根中线当叶脉', detail: '中线穿过下面的尖尖，再伸出一点当叶柄。' },
    {
      d: join(line(50, 32, 39, 27), line(50, 46, 36, 40), line(50, 60, 39, 54), line(50, 32, 61, 27), line(50, 46, 64, 40), line(50, 60, 61, 54)),
      tip: '两边各画三条小斜线',
    },
  ],
} satisfies Work;
