import { arc, wave, line, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'icecream',
  name: '冰淇淋',
  pinyin: 'bīng qí lín',
  en: 'Ice cream',
  category: 'food',
  tags: ['甜点'],
  difficulty: 1,
  hanzi: '冰',
  desc: '一个倒三角加一个半圆',
  fact: '很久以前没有冰箱，人们是把冰窖里的冰加糖水当冰淇淋吃的。',
  steps: [
    { d: 'M32 50 L50 88 L68 50', tip: '画一个倒三角当甜筒' },
    { d: arc(50, 50, 22, 180, 360), tip: '上面盖一个大半圆当冰淇淋球' },
    { d: wave(28, 50, 44, 2.5, 2), tip: '半圆的底边画成波浪' },
    { d: join(line(38, 58, 56, 74), line(62, 58, 44, 74)), tip: '甜筒上画两条交叉的斜线' },
  ],
} satisfies Work;
