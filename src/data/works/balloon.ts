import { ellipse, poly, arc } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'balloon',
  name: '气球',
  pinyin: 'qì qiú',
  en: 'Balloon',
  category: 'things',
  tags: ['玩具'],
  difficulty: 1,
  hanzi: '气',
  desc: '一个大椭圆，小三角嘴，垂着一根线',
  fact: '会飞的气球里装的是氦气，它比空气轻，所以能飞上天。',
  steps: [
    { d: ellipse(50, 38, 24, 29), tip: '画一个大椭圆当气球' },
    { d: poly([45, 66.4, 55, 66.4, 50, 74]), tip: '下面接一个小三角当气球嘴' },
    { d: 'M50 74 Q45 79 50 84 Q55 89 50 94', tip: '气球嘴下垂一条弯弯的线' },
    { d: arc(50, 38, 18, 195, 240), tip: '左上角画一道小弧当高光' },
  ],
} satisfies Work;
