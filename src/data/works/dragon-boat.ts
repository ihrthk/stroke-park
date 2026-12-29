import { circle, wave, pt, join, line, M, L, Q, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

// 船头在右，龙头圆心 (80,32) 半径 11
const HEAD = [80, 32, 11] as const;

export default {
  id: 'dragon-boat',
  name: '龙舟',
  pinyin: 'lóng zhōu',
  en: 'Dragon Boat',
  category: 'festival',
  tags: ['端午'],
  difficulty: 4,
  hanzi: '龙',
  desc: '船头是龙头，船尾翘着一条尾巴',
  fact: '龙舟是一条画成龙头形状的长船，很多人一起划桨，鼓声一响就往前冲。',
  steps: [
    { d: join(M(10, 48), Q(44, 64, 78, 48), Q(44, 92, 10, 48), Z), tip: '画一条两头翘的小船' },
    { d: join(M(10, 48), Q(4, 44, 5, 34), Q(13, 38, 15, 47)), tip: '船尾翘起一条尖尾巴' },
    { d: circle(...HEAD), tip: '船头上方画一个圆当龙头' },
    { d: join(M(78, 48), Q(85, 48, ...pt(...HEAD, 50)), M(78, 48), Q(72, 46, ...pt(...HEAD, 130))), tip: '龙头和船头之间连上脖子' },
    { d: join(M(89, 27), L(89, 27, 95, 32), L(95, 32, 89, 37)), tip: '龙头前面画一个尖嘴巴' },
    { d: join(line(...pt(...HEAD, 250), 72, 10), line(...pt(...HEAD, 290), 88, 10)), tip: '头顶长出两只角' },
    { d: join(circle(78, 29, 1.8), circle(92, 30, 1.2)), tip: '点上眼睛和鼻孔', fill: true },
    { d: 'M91 37 Q96 42 94 48', tip: '嘴边垂下一根龙须' },
    { d: join(line(34, 58, 28, 80), line(48, 58, 43, 82), line(62, 58, 57, 80)), tip: '船上插下三支船桨' },
    { d: wave(8, 80, 84, 3, 3), tip: '最后画一条河水' },
  ],
} satisfies Work;
