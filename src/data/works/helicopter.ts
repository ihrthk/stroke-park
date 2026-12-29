import { ellipse, line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'helicopter',
  name: '直升机',
  pinyin: 'zhí shēng jī',
  en: 'Helicopter',
  category: 'transport',
  tags: ['飞机'],
  difficulty: 3,
  hanzi: '机',
  desc: '头顶长螺旋桨，尾巴翘翘',
  fact: '直升机的头顶有大螺旋桨，桨一转就能直上直下，不用跑道。',
  steps: [
    { d: ellipse(54, 48, 24, 16), tip: '画一个大椭圆当机身' },
    { d: 'M32 42 L10 37 V47 L32 54', tip: '左边接一根细细的尾巴' },
    { d: join(line(10, 37, 10, 27), line(10, 47, 10, 57)), tip: '尾巴尖上下各画一根短线当尾桨' },
    { d: line(54, 22, 54, 32), tip: '头顶竖一根小杆' },
    { d: line(12, 22, 88, 22), tip: '小杆顶上横一根长长的螺旋桨' },
    { d: roundRect(58, 38, 13, 13, 4), tip: '机头画一扇方方的窗户' },
    { d: join(line(40, 61, 40, 72), line(66, 62, 66, 72), line(28, 72, 78, 72)), tip: '下面画两条腿和一条横杆当起落架' },
  ],
} satisfies Work;
