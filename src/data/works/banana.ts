import { circle, join, M, C, L, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'banana',
  name: '香蕉',
  pinyin: 'xiāng jiāo',
  en: 'Banana',
  category: 'fruit',
  tags: ['水果'],
  difficulty: 1,
  hanzi: '蕉',
  desc: '一根弯弯的月牙，两头翘起来',
  fact: '香蕉长在很高的大草上，香蕉“树”其实不是树。',
  steps: [
    { d: join(M(22, 36), C(12, 64, 34, 86, 50, 86), C(66, 86, 88, 62, 79, 32)), tip: '从左边翘头画一条大弯到右边' },
    { d: join(M(79, 32), C(76, 54, 64, 62, 50, 62), C(36, 62, 26, 52, 25, 30), L(22, 36)), tip: '从右边尖沿着上面画回来' },
    { d: join(M(22, 36), Q(17, 28, 19, 22), Q(22, 19, 25, 30)), tip: '左边翘头上加一个小把' },
    { d: circle(79.3, 39, 1.4), tip: '右边尖上点一个小黑点', fill: true },
  ],
} satisfies Work;
