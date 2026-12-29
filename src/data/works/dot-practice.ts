import { circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

const row = (y: number) => join(...[18, 30, 42, 58, 70, 82].map((x) => circle(x, y, 2.4)));

export default {
  id: 'dot-practice',
  name: '小圆点',
  pinyin: 'xiǎo yuán diǎn',
  en: 'Dots',
  category: 'basics',
  tags: ['形状'],
  difficulty: 1,
  hanzi: '点',
  desc: '轻轻一点，又圆又小',
  fact: '简笔画里的眼睛、纽扣、雨滴，都是小圆点。',
  steps: [
    { d: row(36), tip: '上面点一排小圆点', detail: '笔尖轻轻碰一下纸就抬起来，点出来才圆。', fill: true },
    { d: row(64), tip: '下面再点一排，和上面一样大', fill: true },
  ],
} satisfies Work;
