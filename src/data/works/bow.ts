import { circle, join, Q, M, L, Z, C } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bow',
  name: '蝴蝶结',
  pinyin: 'hú dié jié',
  en: 'Bow',
  category: 'festival',
  tags: ['生日'],
  difficulty: 1,
  hanzi: '结',
  desc: '两个大耳朵，中间一个小结',
  steps: [
    { d: join(M(45, 50), C(34, 34, 22, 26, 13, 30), C(5, 36, 5, 64, 13, 70), C(22, 74, 34, 66, 45, 50)), tip: '先画左边圆圆的大环' },
    { d: join(M(55, 50), C(66, 34, 78, 26, 87, 30), C(95, 36, 95, 64, 87, 70), C(78, 74, 66, 66, 55, 50)), tip: '右边照样画一个大环' },
    {
      d: join(M(47, 54), Q(43, 70, 36, 84), L(30, 76), Q(37, 66, 45, 53), Z, M(53, 54), Q(57, 70, 64, 84), L(70, 76), Q(63, 66, 55, 53), Z),
      tip: '下面垂下两条飘带',
    },
    { d: circle(50, 50, 7), tip: '中间画个圆当结' },
  ],
} satisfies Work;
