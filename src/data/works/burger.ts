import { earc, wave, roundRect, arc, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'burger',
  name: '汉堡',
  pinyin: 'hàn bǎo',
  en: 'Burger',
  category: 'food',
  tags: ['主食'],
  difficulty: 2,
  hanzi: '汉',
  desc: '圆面包、生菜、肉饼叠在一起',
  fact: '汉堡的名字来自德国的城市汉堡，和汉堡包里的肉饼有关。',
  steps: [
    { d: earc(50, 46, 32, 26, 180, 360) + ' Z', tip: '画一个圆圆的面包顶', detail: '从左边出发，向上绕一个大半圆到右边，底部连一条直线。' },
    { d: wave(14, 50, 72, 2, 5), tip: '下面画一条波浪线当生菜' },
    { d: roundRect(22, 56, 56, 9, 3.5), tip: '再夹一层厚厚的肉饼' },
    { d: 'M16 69 H84 A34 12 0 0 1 16 69 Z', tip: '最下面画一个圆鼓鼓的面包底' },
    { d: join(circle(41, 34, 1.8), circle(59, 34, 1.8)), tip: '在面包顶上点两只眼睛', fill: true },
    { d: arc(50, 37, 6, 20, 160), tip: '画一个弯弯的笑' },
  ],
} satisfies Work;
