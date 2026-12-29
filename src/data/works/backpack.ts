import { roundRect, bulge, line, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'backpack',
  name: '书包',
  pinyin: 'shū bāo',
  en: 'Backpack',
  category: 'things',
  tags: ['学习用品'],
  difficulty: 2,
  hanzi: '包',
  desc: '圆包身，小口袋，两条背带',
  fact: '书包别装太满，重量最好不超过体重的十分之一。',
  steps: [
    { d: roundRect(24, 20, 52, 60, 12), tip: '画一个圆角长方形当包身' },
    { d: bulge(76, 38, 24, 38, 40), tip: '上面画一条弯弯的盖边' },
    { d: roundRect(37, 52, 26, 24, 6), tip: '下面画一个小口袋' },
    { d: line(41, 60, 59, 60), tip: '口袋上画一条拉链' },
    { d: arc(50, 20, 8, 180, 360), tip: '顶上画一个小提手' },
    { d: join('M24 34 Q6 50 24 70', 'M76 34 Q94 50 76 70'), tip: '两边各画一条背带' },
  ],
} satisfies Work;
