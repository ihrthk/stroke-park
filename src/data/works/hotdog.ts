import { roundRect, arc, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'hotdog',
  name: '热狗',
  pinyin: 'rè gǒu',
  en: 'Hot dog',
  category: 'food',
  tags: ['主食'],
  difficulty: 2,
  hanzi: '狗',
  desc: '长面包夹一根香肠，挤上黄芥末',
  fact: '热狗其实和狗没关系，是因为香肠长长的像腊肠犬，才得了这个名字。',
  steps: [
    { d: 'M22 56 C18 74 34 80 50 80 C66 80 82 74 78 56', tip: '先画一个弯弯的长面包', detail: '从左边出发，往下绕一个大弧到右边，上面先不封口。' },
    { d: roundRect(10, 32, 80, 24, 12), tip: '上面放一根长长的香肠' },
    { d: 'M28 46 Q32 38 36 46 Q40 54 44 46 Q48 38 52 46 Q56 54 60 46 Q64 38 68 46', tip: '香肠上挤一条波浪形芥末' },
    { d: join(circle(40, 66, 1.8), circle(60, 66, 1.8)), tip: '在面包上点两只眼睛', fill: true },
    { d: arc(50, 69, 6, 20, 160), tip: '画一个弯弯的笑' },
  ],
} satisfies Work;
