import { circle, arc, join, C, M } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'heart',
  name: '爱心',
  pinyin: 'ài xīn',
  en: 'Heart',
  category: 'festival',
  tags: ['情人节', '生日'],
  difficulty: 1,
  hanzi: '心',
  desc: '两个圆鼓包，下面尖尖',
  fact: '人的心脏大约有自己拳头那么大，一天要跳十万次左右。',
  steps: [
    { d: join(M(50, 34), C(46, 16, 18, 14, 17, 34), C(16, 48, 34, 64, 50, 86)), tip: '先画爱心的左半边' },
    { d: join(M(50, 34), C(54, 16, 82, 14, 83, 34), C(84, 48, 66, 64, 50, 86)), tip: '右边照样画一半，合成爱心' },
    { d: join(circle(41, 40, 1.8), circle(59, 40, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 43, 7, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
