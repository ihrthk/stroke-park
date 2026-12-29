import { circle, arc, poly, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'penguin',
  name: '企鹅',
  pinyin: 'qǐ é',
  en: 'Penguin',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 2,
  hanzi: '鹅',
  desc: '穿着黑白礼服的小胖子',
  fact: '企鹅不会飞，但它游泳特别快，像在水里飞一样。',
  steps: [
    { d: 'M50 8 C28 12 18 44 18 66 Q18 92 50 92 Q82 92 82 66 C82 44 72 12 50 8 Z', tip: '画一个大鸡蛋当身体', detail: '从头顶出发，左边绕下来，底下画圆，再从右边绕回头顶。' },
    { d: 'M50 38 C40 40 34 56 34 70 Q34 86 50 86 Q66 86 66 70 C66 56 60 40 50 38 Z', tip: '肚子里画一个小鸡蛋当肚皮' },
    { d: join(circle(42, 26, 1.8), circle(58, 26, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: poly([45, 31, 55, 31, 50, 37]), tip: '画一个小三角当嘴巴', fill: true },
    { d: join(arc(22.5, 52.3, 8, 257.3, 481.7), arc(77.5, 52.3, 8, 282.7, 58.3)), tip: '两边各画一只小翅膀' },
    { d: join('M36 90.4 Q41 97 46 92', 'M64 90.4 Q59 97 54 92'), tip: '底下画两只小脚丫' },
  ],
} satisfies Work;
