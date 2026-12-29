import { circle, line } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'key',
  name: '钥匙',
  pinyin: 'yào shi',
  en: 'Key',
  category: 'things',
  tags: ['日用品'],
  difficulty: 2,
  hanzi: '钥',
  desc: '一个圆环，一根长柄，边上两个小齿',
  fact: '最早的钥匙和锁都是木头做的，已经有几千年历史了。',
  steps: [
    { d: circle(50, 25, 16), tip: '画一个圆环当钥匙头' },
    { d: 'M43 39.4 V84 H57 V39.4', tip: '圆环下面接一根长柄' },
    { d: 'M57 68 H67 V74 H62 V84', tip: '长柄右边画两个小齿' },
    { d: circle(50, 25, 6), tip: '圆环里再画一个小圆' },
    { d: line(50, 48, 50, 62), tip: '长柄中间画一条短线' },
  ],
} satisfies Work;
