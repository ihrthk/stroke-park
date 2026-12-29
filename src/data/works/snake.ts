import { circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'snake',
  name: '小蛇',
  pinyin: 'xiǎo shé',
  en: 'Snake',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 2,
  hanzi: '蛇',
  desc: '弯弯的身体、分叉的舌头',
  fact: '蛇没有脚，靠一缩一展地扭动身体往前爬。',
  steps: [
    {
      d: join(
        'M4 61 Q15 44 26 56 Q38 72 50 56 Q60 38 72 44',
        'M72 54 Q60 48 50 67 Q38 83 26 67 Q15 54 4 61',
      ),
      tip: '画一条弯弯扭扭的身体',
      detail: '左边尖尖是尾巴，先画上面一条弯线，再画下面一条。',
    },
    { d: 'M72 44 Q88 36 88 48 Q88 60 72 54', tip: '右边接一个圆圆的脑袋' },
    { d: circle(80, 45, 1.8), tip: '点上眼睛', fill: true },
    { d: join('M88 48 H92', 'M92 48 L95 45', 'M92 48 L95 51'), tip: '伸出分叉的小舌头' },
    { d: join('M10 80 H90'), tip: '最后画一条地面', dash: true },
  ],
} satisfies Work;
