import { circle, petal, arc, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'sunflower',
  name: '向日葵',
  pinyin: 'xiàng rì kuí',
  en: 'Sunflower',
  category: 'nature',
  tags: ['植物'],
  difficulty: 2,
  hanzi: '日',
  desc: '一个大圆花心，围一圈长长的花瓣',
  fact: '向日葵的花会跟着太阳转：清晨朝着东方，傍晚就转向西方了。',
  steps: [
    { d: circle(50, 36, 10), tip: '画一个圆当花心' },
    { d: join(petal(50, 36, 10, 27, 108, 16), petal(50, 36, 10, 27, 144, 16), petal(50, 36, 10, 27, 180, 16), petal(50, 36, 10, 27, 216, 16), petal(50, 36, 10, 27, 252, 16)), tip: '围着花心画左边五片花瓣' },
    { d: join(petal(50, 36, 10, 27, 288, 16), petal(50, 36, 10, 27, 324, 16), petal(50, 36, 10, 27, 0, 16), petal(50, 36, 10, 27, 36, 16), petal(50, 36, 10, 27, 72, 16)), tip: '右边也画五片花瓣' },
    {
      d: join('M50 46 V92', 'M50 76 Q38 66 26 74 Q38 84 50 76', 'M50 64 Q62 54 74 62 Q62 70 50 64'),
      tip: '画一根茎，两边各加一片叶子',
    },
    { d: join(circle(46, 34, 1.8), circle(54, 34, 1.8)), tip: '花心里点上两只眼睛', fill: true },
    { d: arc(50, 36, 4, 20, 160), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
