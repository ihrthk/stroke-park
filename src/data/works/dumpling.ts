import { earc, arc, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'dumpling',
  name: '饺子',
  pinyin: 'jiǎo zi',
  en: 'Dumpling',
  category: 'food',
  tags: ['主食'],
  difficulty: 2,
  hanzi: '子',
  desc: '弯弯的肚子，头顶捏出花边',
  fact: '饺子长得像古代的元宝，所以过年吃饺子有招财进宝的好意头。',
  steps: [
    { d: earc(50, 44, 36, 30, 180, 0), tip: '画一个大弧当饺子肚', detail: '从左边出发，往下绕一个大大的弧到右边，像个碗。' },
    { d: 'M14 44 Q20 29 30 34 Q38 24 50 33 Q62 24 70 34 Q80 29 86 44', tip: '顶上画四个小鼓包当花边', detail: '从饺子肚的左脚出发，一路画四个往上鼓的小包，落到右脚。' },
    { d: join(circle(41, 50, 1.8), circle(59, 50, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 53, 6, 20, 160), tip: '画一个弯弯的笑' },
    { d: join('M38 19 Q32 13 38 7', 'M62 19 Q68 13 62 7'), tip: '头顶画两条弯弯的热气' },
  ],
} satisfies Work;
