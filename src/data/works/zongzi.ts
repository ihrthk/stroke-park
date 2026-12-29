import { poly, line, circle, arc, join, Q, M } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'zongzi',
  name: '粽子',
  pinyin: 'zòng zi',
  en: 'Zongzi',
  category: 'festival',
  tags: ['端午'],
  difficulty: 2,
  hanzi: '粽',
  desc: '一个三角包，顶着两片小粽叶',
  fact: '粽子是用粽叶把糯米包起来，用绳子捆紧，煮熟才能吃。',
  steps: [
    { d: poly([50, 18, 18, 78, 82, 78]), tip: '画一个大三角当粽身' },
    { d: join(M(50, 18), Q(38, 8, 26, 10), Q(36, 20, 46, 24), M(50, 18), Q(62, 8, 74, 10), Q(64, 20, 54, 24)), tip: '顶尖上伸出两片小粽叶' },
    { d: line(25.5, 64, 74.5, 64), tip: '中间横着画一条绳子' },
    { d: join(circle(40, 52, 1.8), circle(60, 52, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 56, 6, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
