import { circle, earc, line, poly, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'lollipop',
  name: '棒棒糖',
  pinyin: 'bàng bàng táng',
  en: 'Lollipop',
  category: 'food',
  tags: ['甜点'],
  difficulty: 1,
  hanzi: '棒',
  desc: '一个大圆卷卷，下面一根小棍',
  fact: '糖吃多了容易长蛀牙，吃完棒棒糖要记得漱口刷牙。',
  steps: [
    { d: circle(50, 38, 24), tip: '画一个大圆当糖果' },
    {
      d: join(earc(50, 46, 16, 16, 90, 270), earc(50, 38, 16, 16, 270, 450), earc(50, 46, 8, 8, 90, 270), earc(50, 38, 8, 8, 270, 450)),
      tip: '从最下面开始往里绕圈圈',
      detail: '像蜗牛壳一样，从大圆的最下面出发，半圈半圈往里绕，一圈比一圈小。',
    },
    { d: line(50, 62, 50, 90), tip: '下面画一根小棍' },
    { d: join(poly([50, 72, 38, 65, 38, 79]), poly([50, 72, 62, 65, 62, 79])), tip: '小棍上系一个蝴蝶结' },
  ],
} satisfies Work;
