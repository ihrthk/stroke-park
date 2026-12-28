import { circle, wave, join, M, Q, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'whale',
  name: '鲸鱼',
  pinyin: 'jīng yú',
  en: 'Whale',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 3,
  hanzi: '鱼',
  desc: '大土豆身体，剪刀尾巴，头顶还会喷水',
  fact: '鲸鱼不是鱼，它是生活在海里的小宝宝喝奶长大的哺乳动物。',
  steps: [
    { d: 'M78 42 Q62 24 38 26 Q8 28 8 52 Q8 72 40 72 Q64 72 78 60', tip: '画一个大土豆当身体', detail: '从右上角出发，绕一大圈，停在右下角，右边先不封口。' },
    { d: 'M78 42 L92 30 Q89 44 92 58 L78 60', tip: '右边接一把小剪刀当尾巴' },
    { d: 'M9 58 Q40 80 77 61', tip: '肚子下面加一条弧线' },
    { d: 'M8 52 Q20 58 32 53', tip: '画一条弯弯的大嘴巴' },
    { d: circle(22, 43, 2), tip: '点上眼睛', fill: true },
    { d: 'M48 57 Q60 59 56 70 Q47 66 48 57', tip: '肚子旁边加一个小鱼鳍' },
    { d: join('M33 25 Q34 14 28 7', 'M43 25 Q42 14 48 7'), tip: '头顶喷出两道水柱' },
    { d: join(circle(26, 6, 2.2), circle(50, 6, 2.2)), tip: '水柱顶上各加一滴水花' },
    { d: wave(6, 87, 88, 3, 3), tip: '最下面画一条海浪' },
  ],
} satisfies Work;
