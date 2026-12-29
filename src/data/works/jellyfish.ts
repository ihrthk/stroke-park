import { circle, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'jellyfish',
  name: '水母',
  pinyin: 'shuǐ mǔ',
  en: 'Jellyfish',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 2,
  hanzi: '水',
  desc: '一顶小帽子，底下飘着长须',
  fact: '水母身体里 95% 都是水，没有骨头也没有脑袋。',
  steps: [
    { d: 'M22 50 Q22 12 50 12 Q78 12 78 50', tip: '画一个大大的半圆当帽子' },
    { d: 'M78 50 Q72 58 66 50 Q60 58 50 50 Q40 58 34 50 Q28 58 22 50', tip: '帽子底边画几个小波浪' },
    { d: join(circle(42, 36, 1.8), circle(58, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 39, 5, 20, 160), tip: '画一个弯弯的笑' },
    { d: join('M32 55 Q28 66 31 76 Q33 84 30 92', 'M42 57 Q39 68 42 78 Q44 86 41 94', 'M50 57 Q53 68 50 78 Q48 86 51 94', 'M58 57 Q55 68 58 78 Q60 86 57 94', 'M68 55 Q72 66 69 76 Q67 84 70 92'), tip: '底下画五条弯弯的长须' },
    { d: join(circle(86, 30, 2.5), circle(90, 20, 1.8), circle(12, 34, 2)), tip: '旁边吐几个小泡泡' },
  ],
} satisfies Work;
