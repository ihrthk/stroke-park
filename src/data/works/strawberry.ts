import { circle, petal, join, M, C, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'strawberry',
  name: '草莓',
  pinyin: 'cǎo méi',
  en: 'Strawberry',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 2,
  hanzi: '莓',
  desc: '上宽下尖，戴一顶叶子小帽',
  fact: '草莓表面的小点点才是它真正的果实，一颗颗小硬籽。',
  steps: [
    {
      d: join(M(50, 26), C(36, 24, 22, 32, 22, 48), C(22, 66, 38, 80, 50, 84), C(62, 80, 78, 66, 78, 48), C(78, 32, 64, 24, 50, 26), 'Z'),
      tip: '画一个上宽下尖的圆当草莓',
    },
    { d: join(petal(50, 27, 0, 16, 155, 18), petal(50, 27, 0, 16, 120, 18)), tip: '左边画两片朝下的小叶子' },
    { d: join(petal(50, 27, 0, 16, 25, 18), petal(50, 27, 0, 16, 60, 18)), tip: '右边也画两片小叶子' },
    { d: join(M(50, 27), L(50, 13)), tip: '叶子中间竖一根小柄' },
    {
      d: join(circle(41, 49, 1.2), circle(59, 49, 1.2), circle(33, 59, 1.2), circle(67, 59, 1.2), circle(43, 67, 1.2), circle(57, 67, 1.2)),
      tip: '身上点几颗小点点',
      fill: true,
    },
  ],
} satisfies Work;
