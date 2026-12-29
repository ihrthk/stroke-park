import { circle, poly, arc, pt, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bird',
  name: '小鸟',
  pinyin: 'xiǎo niǎo',
  en: 'Bird',
  category: 'animals',
  tags: ['鸟类'],
  difficulty: 1,
  hanzi: '鸟',
  desc: '圆滚滚的身体，头顶三根呆毛',
  fact: '小鸟没有牙齿，食物是整个吞下去的。',
  steps: [
    { d: circle(50, 54, 26), tip: '画一个大圆当身体' },
    { d: poly([...pt(50, 54, 26, 150), 9, 30, ...pt(50, 54, 26, 172)]), tip: '左边接一个三角当尾巴' },
    { d: join(`${M(...pt(50, 54, 26, 250))} ${Q(38, 20, 34, 17)}`, `${M(...pt(50, 54, 26, 270))} ${Q(50, 18, 51, 13)}`, `${M(...pt(50, 54, 26, 290))} ${Q(62, 20, 66, 17)}`), tip: '头顶翘起三根小羽毛' },
    { d: join(poly([...pt(50, 54, 26, -12), 89, 54, ...pt(50, 54, 26, 12)]), 'M41 48 Q28 60 44 70 Q54 60 41 48'), tip: '右边加个三角嘴巴，再画片翅膀' },
    { d: circle(60, 46, 2), tip: '嘴巴上面点上眼睛', fill: true },
  ],
} satisfies Work;
