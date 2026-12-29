import { circle, petal, line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cactus',
  name: '仙人掌',
  pinyin: 'xiān rén zhǎng',
  en: 'Cactus',
  category: 'nature',
  tags: ['植物'],
  difficulty: 2,
  hanzi: '掌',
  desc: '一根绿柱子，两条胳膊，种在花盆里',
  fact: '仙人掌的叶子变成了刺，水分跑不掉，所以待在沙漠里也不怕渴。',
  steps: [
    { d: 'M40 70 V42 A10 10 0 0 1 60 42 V70', tip: '画一根上圆下平的粗柱子' },
    { d: 'M40 62 H30 A4 4 0 0 1 26 58 V49 A5 5 0 0 1 36 49 V54 H40', tip: '左边接一条弯弯的胳膊' },
    { d: 'M60 58 H68 A4 4 0 0 0 72 54 V45 A5 5 0 0 0 62 45 V50 H60', tip: '右边也接一条，稍微高一点' },
    { d: join('M36 77 L39 92 H61 L64 77', roundRect(31, 70, 38, 7, 2)), tip: '下面画一个花盆' },
    {
      d: join(line(46, 44, 43, 42), line(54, 44, 57, 42), line(46, 53, 43, 51), line(54, 53, 57, 51), line(46, 62, 43, 60), line(54, 62, 57, 60)),
      tip: '身上画几对小短线当刺',
    },
    {
      d: join(circle(50, 28, 2.5), petal(50, 28, 2.5, 7.5, 270, 25), petal(50, 28, 2.5, 7.5, 330, 25), petal(50, 28, 2.5, 7.5, 210, 25), petal(50, 28, 2.5, 7.5, 0, 25), petal(50, 28, 2.5, 7.5, 180, 25)),
      tip: '头顶开一朵小花',
    },
  ],
} satisfies Work;
