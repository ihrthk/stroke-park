import { circle, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'donut',
  name: '甜甜圈',
  pinyin: 'tián tián quān',
  en: 'Donut',
  category: 'food',
  tags: ['甜点'],
  difficulty: 1,
  hanzi: '甜',
  desc: '一个圆圈圈，中间有个小洞',
  fact: '甜甜圈中间挖个洞，是为了炸的时候里外一起熟。',
  steps: [
    { d: circle(50, 50, 30), tip: '画一个大圆当甜甜圈' },
    { d: circle(50, 50, 10), tip: '正中间画个小圆当洞洞' },
    { d: join(line(50, 22, 50, 27), line(33, 31, 37, 35), line(63, 35, 67, 31)), tip: '上面撒三条小短线当糖针' },
    { d: join(line(26, 62, 31, 60), line(69, 60, 74, 62), line(50, 73, 50, 78)), tip: '下面再撒三条糖针' },
  ],
} satisfies Work;
