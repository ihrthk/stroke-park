import { bulge, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cap',
  name: '棒球帽',
  pinyin: 'bàng qiú mào',
  en: 'Baseball cap',
  category: 'things',
  tags: ['穿戴'],
  difficulty: 2,
  hanzi: '帽',
  desc: '半圆帽顶，弯帽檐，顶上一个小扣',
  fact: '棒球帽前面的帽檐是为了挡住阳光，不让运动员看不清球。',
  steps: [
    { d: bulge(20, 56, 80, 56, 30), tip: '画一个大半圆当帽顶' },
    { d: 'M20 56 Q11 54 9 58 Q50 86 91 58 Q89 54 80 56', tip: '帽顶下面画一个弯弯的帽檐' },
    { d: 'M21.1 48 Q50 54 78.9 48', tip: '帽檐上面画一条弧线' },
    { d: join('M50 26 Q43 36 40 50.5', 'M50 26 Q57 36 60 50.5'), tip: '从帽顶画两条线连到弧线' },
    { d: circle(50, 23.5, 2.5), tip: '顶上点一个小圆扣', fill: true },
  ],
} satisfies Work;
