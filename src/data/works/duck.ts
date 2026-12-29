import { circle, wave, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 64, HY = 34, HR = 15;

export default {
  id: 'duck',
  name: '小鸭子',
  pinyin: 'xiǎo yā zi',
  en: 'Duck',
  category: 'animals',
  tags: ['农场'],
  difficulty: 2,
  hanzi: '鸭',
  desc: '扁嘴巴、胖身体，浮在水面上',
  fact: '鸭子会用嘴巴把尾巴分泌的油涂到羽毛上，羽毛不沾水。',
  steps: [
    { d: circle(HX, HY, HR), tip: '先画一个圆当脑袋' },
    {
      d: `M${pt(HX, HY, HR, 150).join(' ')} Q34 44 20 38 Q12 52 16 64 Q20 78 44 78 Q74 78 ${pt(HX, HY, HR, 60).join(' ')}`,
      tip: '左边接一个胖胖的身体',
      detail: '从脑袋的线上出发，往左画出翘翘的尾巴，再绕回脑袋的线上。',
    },
    { d: `M${pt(HX, HY, HR, -15).join(' ')} Q92 29 91 34 Q92 39 ${pt(HX, HY, HR, 15).join(' ')}`, tip: '右边画一个扁嘴巴' },
    { d: circle(68, 29, 1.8), tip: '点上眼睛', fill: true },
    { d: 'M28 60 Q40 50 58 56 Q48 68 28 60', tip: '身体上画一片翅膀' },
    { d: wave(8, 86, 84, 3, 3), tip: '最下面画一条水波' },
  ],
} satisfies Work;
