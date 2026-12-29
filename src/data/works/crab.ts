import { circle, ellipse, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'crab',
  name: '螃蟹',
  pinyin: 'páng xiè',
  en: 'Crab',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 3,
  hanzi: '蟹',
  desc: '横着走的大钳子将军',
  fact: '螃蟹是横着走路的，钳子断了还能重新长出来。',
  steps: [
    { d: ellipse(50, 56, 22, 15), tip: '画一个扁扁的椭圆当身体' },
    { d: join('M42 42 V32', 'M58 42 V32'), tip: '头顶竖起两根眼柄' },
    { d: join(circle(42, 30, 2.5), circle(58, 30, 2.5)), tip: '眼柄顶上各点一只眼睛', fill: true },
    { d: arc(50, 54, 8, 20, 160), tip: '画一个弯弯的笑' },
    { d: 'M29.3 50.9 Q24 48 20 50 M14.5 49 L5.1 46 A8 8 0 1 0 14.7 42.5 Z', tip: '左边画一只大钳子', detail: '先画一小段胳膊，再画一个缺了一口的圆当钳子。' },
    { d: 'M70.7 50.9 Q76 48 80 50 M85.5 49 L94.9 46 A8 8 0 1 1 85.3 42.5 Z', tip: '右边也画一只大钳子' },
    { d: join('M33.1 65.6 L25 77', 'M37.4 68.3 L33 81', 'M42.5 70.1 L41 83'), tip: '身体左边画三条腿' },
    { d: join('M66.9 65.6 L75 77', 'M62.6 68.3 L67 81', 'M57.5 70.1 L59 83'), tip: '右边也画三条腿' },
  ],
} satisfies Work;
