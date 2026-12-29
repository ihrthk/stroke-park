import { circle, ellipse, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

const UL = `${M(43.5, 34)} ${Q(26, 14, 9, 22)} ${Q(7, 32, 27, 38)} ${Q(36, 40, 43.6, 38)}`;
const LL = `${M(43.6, 40)} ${Q(22, 44, 14, 56)} ${Q(18, 64, 34, 58)} ${Q(42, 54, 44.5, 43)}`;
const flip = (s: string) => s.replace(/-?\d+(\.\d+)?/g, (n) => String(Math.round((100 - Number(n)) * 10) / 10));

export default {
  id: 'dragonfly',
  name: '蜻蜓',
  pinyin: 'qīng tíng',
  en: 'Dragonfly',
  category: 'animals',
  tags: ['昆虫'],
  difficulty: 3,
  hanzi: '蜻',
  desc: '大脑袋，长肚子，四片透明的翅膀',
  fact: '蜻蜓的眼睛特别大，由上万个小眼睛组成，四面八方都看得见。',
  steps: [
    { d: circle(50, 22, 8), tip: '画一个圆当脑袋' },
    { d: ellipse(50, 37, 7, 7), tip: '脑袋下面接一个小圆当胸口' },
    { d: ellipse(50, 61, 4, 18), tip: '胸口下面接一个细长的肚子' },
    { d: join('M46.1 56 H53.9', 'M45.8 64 H54.2', 'M46.5 72 H53.5'), tip: '肚子上画三道横线' },
    { d: join(UL, LL), tip: '左边画一上一下两片长翅膀' },
    { d: join(flip(UL), flip(LL)), tip: '右边也画两片翅膀' },
    { d: join(circle(46.5, 21, 3.2), circle(53.5, 21, 3.2)), tip: '脑袋上点两只大眼睛', fill: true },
  ],
} satisfies Work;
