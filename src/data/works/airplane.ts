import { circle, poly, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'airplane',
  name: '飞机',
  pinyin: 'fēi jī',
  en: 'Airplane',
  category: 'transport',
  tags: ['飞机'],
  difficulty: 2,
  hanzi: '飞',
  desc: '长长的机身，一对大翅膀',
  fact: '飞机的翅膀又大又长，跑起来风一托，就飞上天了。',
  steps: [
    { d: 'M10 47 Q10 43 24 43 H76 Q88 45 92 50 Q88 55 76 57 H24 Q10 57 10 53 Z', tip: '画一个尖头的长机身' },
    { d: poly([58, 43, 40, 15, 27, 15, 38, 43]), tip: '机身上面画一只大翅膀' },
    { d: poly([58, 57, 40, 85, 27, 85, 38, 57]), tip: '下面也画一只一样的' },
    { d: join(poly([23, 43, 14, 29, 6, 29, 13, 44]), poly([23, 57, 14, 71, 6, 71, 13, 56])), tip: '尾巴两边各加一片小翅膀' },
    { d: join(circle(48, 50, 1.8), circle(56, 50, 1.8), circle(64, 50, 1.8), circle(72, 50, 1.8)), tip: '机身上点一排小圆窗', fill: true },
    { d: join('M78 20 Q81 17 84 20 Q87 17 90 20', 'M78 80 Q81 77 84 80 Q87 77 90 80'), tip: '机头旁边画两只小鸟' },
  ],
} satisfies Work;
