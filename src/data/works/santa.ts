import { circle, arc, bulge, roundRect, earc, pt, join, line, M, Q, L, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

// 脸圆心 (50,46) 半径 18；脸的上半圈 + 下巴的胡子连成一笔
const face = join(
  earc(50, 46, 18, 18, 160, 380),
  Q(70, 70, 50, 78),
  Q(30, 70, ...pt(50, 46, 18, 160)),
);

export default {
  id: 'santa',
  name: '圣诞老人',
  pinyin: 'shèng dàn lǎo rén',
  en: 'Santa Claus',
  category: 'festival',
  tags: ['圣诞'],
  difficulty: 4,
  hanzi: '圣',
  desc: '红帽子、白胡子，圆圆的脸蛋',
  fact: '传说中的圣诞老人住在很远很冷的北方，圣诞前夜会驾着驯鹿雪橇给小朋友送礼物。',
  steps: [
    { d: join(M(33, 28), Q(40, 6, 58, 11), L(67, 28), Z), tip: '画一个歪着尖的三角当帽子' },
    { d: roundRect(29, 26, 42, 10, 5), tip: '帽子下面画一条长方形帽檐' },
    { d: circle(60, 9, 5), tip: '帽尖上画一个小绒球' },
    { d: face, tip: '帽檐下面画圆圆的脸，再画出大胡子' },
    { d: join(circle(43, 46, 1.8), circle(57, 46, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: circle(50, 52, 3.5), tip: '中间画一个小圆鼻头', fill: true },
    { d: join(bulge(49, 57, 33, 59, 10), Q(36, 65, 49, 60), Z, bulge(51, 57, 67, 59, 10), Q(64, 65, 51, 60), Z), tip: '鼻子两边各画一撇胡子' },
    { d: arc(50, 62, 4, 20, 160), tip: '胡子中间画一个小嘴巴' },
    { d: roundRect(33, 78, 34, 16, 8), tip: '胡子下面画一个小身子' },
    { d: join(line(33, 87, 67, 87), circle(50, 87, 3)), tip: '身子上画一条腰带和扣子' },
  ],
} satisfies Work;
