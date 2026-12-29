import { circle, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'volcano',
  name: '火山',
  pinyin: 'huǒ shān',
  en: 'Volcano',
  category: 'nature',
  tags: ['风景'],
  difficulty: 3,
  hanzi: '山',
  desc: '一座头顶冒烟的大山，山口冒着岩浆',
  fact: '火山下面藏着特别烫的岩浆，地壳裂开一条缝，它就会喷出来。',
  steps: [
    { d: 'M18 88 L38 34 Q50 42 62 34', tip: '画一道斜坡，顶上凹下去一点' },
    { d: 'M62 34 L82 88', tip: '右边再画一道斜坡' },
    { d: 'M40 35 Q44 18 46 37.6 Q50 10 54 37.6 Q56 18 60 35', tip: '山口冒出三团岩浆' },
    { d: join(circle(34, 20, 5), circle(44, 11, 4)), tip: '上面画两个圈当烟' },
    { d: join(circle(58, 11, 4.5), circle(66, 21, 4)), tip: '右边也画两个圈' },
    {
      d: join(circle(30, 32, 1.5), circle(72, 32, 1.5), circle(24, 46, 1.5), circle(78, 46, 1.5)),
      tip: '山坡旁点四个小点当碎石',
      fill: true,
    },
    { d: line(10, 88, 90, 88), tip: '最后画一条虚线当地面', dash: true },
  ],
} satisfies Work;
