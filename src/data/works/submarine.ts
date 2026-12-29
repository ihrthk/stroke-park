import { circle, ellipse, roundRect, wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'submarine',
  name: '潜水艇',
  pinyin: 'qián shuǐ tǐng',
  en: 'Submarine',
  category: 'transport',
  tags: ['船'],
  difficulty: 3,
  hanzi: '水',
  desc: '长长的身子，头顶小塔，尾巴螺旋桨',
  fact: '潜水艇有个装水的“大水舱”，装满水就下沉，把水排出去就上浮。',
  steps: [
    { d: 'M27 50 H67 Q91 50 91 64 Q91 78 67 78 H27 L15 64 Z', tip: '画一个尖尾巴、圆脑袋的长身子' },
    { d: roundRect(40, 36, 22, 14, 4), tip: '身子上方画一个小塔当指挥舱' },
    { d: 'M56 36 V28 H62', tip: '小塔顶上画一根潜望镜' },
    { d: 'M27 50 L21 40 H31 L37 50', tip: '尾巴上面加一片小三角鳍' },
    { d: join(circle(40, 64, 2.2), circle(52, 64, 2.2), circle(64, 64, 2.2)), tip: '身子上画三个圆圆的舷窗' },
    { d: ellipse(12, 64, 2, 7), tip: '尾巴尖上画一个竖椭圆当螺旋桨' },
    { d: wave(6, 22, 88, 3, 3), tip: '头顶上画一条海浪' },
  ],
} satisfies Work;
