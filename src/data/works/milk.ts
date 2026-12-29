import { roundRect, arc, line, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'milk',
  name: '牛奶盒',
  pinyin: 'niú nǎi hé',
  en: 'Milk',
  category: 'food',
  tags: ['饮料'],
  difficulty: 2,
  hanzi: '牛',
  desc: '方方的盒子，尖尖的顶，一个小盖子',
  fact: '牛奶里有很多钙，多喝牛奶能帮助骨头长得更结实。',
  steps: [
    { d: roundRect(24, 48, 52, 36, 2), tip: '画一个长方形当盒身' },
    { d: 'M24 48 L34 26 H66 L76 48', tip: '上面画一个梯形当盒顶' },
    { d: roundRect(45, 18, 10, 8, 2), tip: '顶上加一个小盖子' },
    { d: join(line(24, 56, 76, 56), line(24, 76, 76, 76)), tip: '盒身画两条横线当标签' },
    { d: join(circle(41, 62, 1.8), circle(59, 62, 1.8)), tip: '标签里点两只眼睛', fill: true },
    { d: arc(50, 65, 6, 20, 160), tip: '画一个弯弯的笑' },
  ],
} satisfies Work;
