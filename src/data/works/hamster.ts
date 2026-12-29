import { circle, poly, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 50, HY = 52, HR = 28;
const E = (deg: number) => pt(HX, HY, HR + 6, deg); // 小耳朵圆心：离头心 28+6，贴在头上

export default {
  id: 'hamster',
  name: '仓鼠',
  pinyin: 'cāng shǔ',
  en: 'Hamster',
  category: 'animals',
  tags: ['宠物'],
  difficulty: 2,
  hanzi: '鼠',
  desc: '圆耳朵、鼓腮帮，嘴里叼一颗瓜子',
  fact: '仓鼠的腮帮子里有颊囊，能把食物塞满带回家。',
  steps: [
    { d: circle(HX, HY, HR), tip: '画一个大圆当脑袋' },
    { d: join(circle(...E(240), 6), circle(...E(300), 6)), tip: '头顶贴两个小圆当耳朵' },
    { d: join(circle(40, 47, 1.8), circle(60, 47, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: join(circle(34, 62, 8), circle(66, 62, 8)), tip: '两边各画一个鼓鼓的腮帮' },
    { d: poly([46, 52, 54, 52, 50, 56]), tip: '中间画一个小三角鼻子' },
    { d: 'M50 57.5 Q43 64 50 71 Q57 64 50 57.5', tip: '嘴边叼一颗瓜子' },
  ],
} satisfies Work;
