import { circle, arc, pt, join, M, L, Q, C } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脑袋圆 (50,28) r=14；身子从脖子两侧出发，一圈画到手、脚再回到另一侧脖子
const body = join(
  M(...pt(50, 28, 14, 110)),
  C(36, 44, 24, 50, 18, 58),
  C(14, 64, 20, 70, 26, 66),
  C(30, 63, 34, 60, 38, 57),
  L(38, 66),
  C(30, 70, 24, 78, 27, 86),
  C(29, 93, 39, 93, 42, 86),
  L(48, 76),
  Q(50, 74, 52, 76),
  L(58, 86),
  C(61, 93, 71, 93, 73, 86),
  C(76, 78, 70, 70, 62, 66),
  L(62, 57),
  C(66, 60, 70, 63, 74, 66),
  C(80, 70, 86, 64, 82, 58),
  C(76, 50, 64, 44, ...pt(50, 28, 14, 70)),
);

export default {
  id: 'gingerbread-man',
  name: '姜饼人',
  pinyin: 'jiāng bǐng rén',
  en: 'Gingerbread Man',
  category: 'festival',
  tags: ['圣诞'],
  difficulty: 2,
  hanzi: '人',
  desc: '圆圆脑袋，张开手和小脚的饼干小人',
  fact: '姜饼人是用姜饼面团做的小人饼干，圣诞节时人们喜欢把它挂在圣诞树上。',
  steps: [
    { d: circle(50, 28, 14), tip: '画一个圆当脑袋' },
    { d: body, tip: '从脖子左边出发，一圈画出手、脚和身子' },
    { d: join(circle(45, 26, 1.8), circle(55, 26, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: join('M50 31 V34', arc(44.5, 34, 5.5, 0, 80), arc(55.5, 34, 5.5, 100, 180)), tip: '画一个小 w 当嘴巴' },
    { d: join(circle(50, 52, 2), circle(50, 62, 2)), tip: '肚子上点两颗小扣子', fill: true },
  ],
} satisfies Work;
