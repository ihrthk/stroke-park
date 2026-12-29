import { earc, arc, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'rice-bowl',
  name: '一碗米饭',
  pinyin: 'yī wǎn mǐ fàn',
  en: 'Rice bowl',
  category: 'food',
  tags: ['主食'],
  difficulty: 2,
  hanzi: '米',
  desc: '鼓鼓的米饭堆，下面一只碗',
  fact: '我们吃的米饭，来自长在水田里的水稻，去掉壳就是大米。',
  steps: [
    { d: 'M18 54 Q20 38 34 40 Q36 28 50 28 Q64 28 66 40 Q80 38 82 54', tip: '先画一座鼓鼓的米饭山', detail: '从左边出发，一路画三个往上鼓的小鼓包，落到右边。' },
    { d: 'M18 54 Q18 84 50 84 Q82 84 82 54', tip: '米饭下面画一个弯弯的碗' },
    { d: earc(50, 54, 32, 6, 180, 0), tip: '碗口画一条弯弯的边' },
    { d: join(circle(40, 42, 1.2), circle(52, 36, 1.2), circle(58, 45, 1.2)), tip: '米饭上点几粒小点点', fill: true },
    { d: 'M26 66 Q50 74 74 66', tip: '碗上画一条弯弯的线' },
    { d: join('M40 22 Q37 16 40 10', 'M60 22 Q63 16 60 10'), tip: '米饭上飘两条热气' },
  ],
} satisfies Work;
