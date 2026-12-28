import { circle, ellipse, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'butterfly',
  name: '蝴蝶',
  pinyin: 'hú dié',
  en: 'Butterfly',
  category: 'animals',
  tags: ['昆虫'],
  difficulty: 3,
  hanzi: '蝶',
  desc: '细细的身体，四片大翅膀',
  fact: '蝴蝶的脚上长着“舌头”，它是用脚来尝味道的。',
  steps: [
    { d: join(circle(50, 30, 5), ellipse(50, 54, 4, 20)), tip: '画一个圆当头，接一个长椭圆当身体' },
    { d: 'M46 38 Q18 22 14 44 Q12 62 46 52', tip: '左边画一片大大的上翅膀' },
    { d: 'M54 38 Q82 22 86 44 Q88 62 54 52', tip: '右边也画一片上翅膀' },
    { d: 'M46 56 Q20 56 20 72 Q22 88 47 70', tip: '左边再画一片小一点的下翅膀' },
    { d: 'M54 56 Q80 56 80 72 Q78 88 53 70', tip: '右边也补上下翅膀' },
    { d: join('M48 26 Q44 20 38 15', 'M52 26 Q56 20 62 15'), tip: '头顶伸出两根触角' },
    { d: join(circle(37, 14, 2), circle(63, 14, 2)), tip: '触角顶上各画一个小圆' },
    { d: join(circle(28, 43, 5), circle(30, 68, 3.5)), tip: '左边翅膀里画两个圆点' },
    { d: join(circle(72, 43, 5), circle(70, 68, 3.5)), tip: '右边翅膀也画两个圆点' },
  ],
} satisfies Work;
