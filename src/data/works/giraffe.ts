import { circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'giraffe',
  name: '长颈鹿',
  pinyin: 'cháng jǐng lù',
  en: 'Giraffe',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 4,
  hanzi: '鹿',
  desc: '长长的脖子，头顶两根小天线',
  fact: '长颈鹿是地球上最高的动物，脖子有差不多两米长。',
  steps: [
    { d: 'M28 12 Q18 11 13 19 Q9 25 14 28 Q19 30 24 27 Q36 38 46 54 Q42 64 46 71 Q62 78 82 70 Q92 64 88 54 Q76 44 64 46 Q52 22 32 11 Z', tip: '画头、长脖子和大身体', detail: '从头顶出发，绕过鼻子和下巴，顺着脖子前面画到胸口，再画肚子、屁股，最后沿着脖子后面回到头顶。' },
    { d: join('M46 71 V90 H51 V72.9', 'M56 73.8 V90 H61.9 V74.3'), tip: '肚子下面画两条前腿' },
    { d: join('M69.2 73.8 V90 H74 V72.7', 'M79.1 71 V90 H83.9 V68.7'), tip: '后面再画两条腿' },
    { d: join('M21 13 V8', 'M29 12.5 V7.5'), tip: '头顶竖起两根小天线' },
    { d: join(circle(21, 6.5, 1.8), circle(29, 6, 1.8)), tip: '天线上各加一个小圆点', fill: true },
    { d: 'M34 12 Q41 9 40 16', tip: '头后面画一片小耳朵' },
    { d: circle(19, 19, 1.8), tip: '点上眼睛', fill: true },
    { d: circle(13, 24, 0.9), tip: '鼻子上点一个小鼻孔', fill: true },
    { d: 'M11 26.5 Q14 28 17.5 27', tip: '画一条弯弯的小嘴' },
    { d: join(circle(42, 36, 3), circle(51, 31, 3), circle(50, 46, 3), circle(63, 58, 3.5), circle(75, 60, 3), circle(69, 67, 3)), tip: '脖子和身上画一些小圆斑' },
    { d: 'M89 59.7 Q95 66 92 76 Q95 84 87 80 Z', tip: '屁股后面画一条小尾巴' },
  ],
} satisfies Work;
