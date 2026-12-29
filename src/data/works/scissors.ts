import { poly, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'scissors',
  name: '剪刀',
  pinyin: 'jiǎn dāo',
  en: 'Scissors',
  category: 'things',
  tags: ['文具'],
  difficulty: 2,
  hanzi: '刀',
  desc: '两片尖刀交叉，下面两个圆圈套手指',
  fact: '剪刀两边像跷跷板一样绕着中间的螺丝转，所以很省力。',
  steps: [
    { d: poly([25.9, 11.6, 63.4, 57.3, 56, 62.5]), tip: '先画一片刀，尖朝左上' },
    { d: poly([74.1, 11.6, 36.6, 57.3, 44, 62.5]), tip: '再画一片尖朝右上，两个交叉' },
    { d: circle(35.1, 67.3, 9), tip: '左下角画一个圆圈当手环' },
    { d: circle(64.9, 67.3, 9), tip: '右下角也画一个' },
    { d: circle(50, 46, 2.2), tip: '交叉的地方点一个圆点', fill: true },
  ],
} satisfies Work;
