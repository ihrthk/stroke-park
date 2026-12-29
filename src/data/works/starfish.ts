import { circle, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'starfish',
  name: '海星',
  pinyin: 'hǎi xīng',
  en: 'Starfish',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 1,
  hanzi: '星',
  desc: '五个圆圆的角，躺在海里晒太阳',
  fact: '海星没有脑袋，却有一只眼睛长在每条腕的尖上。',
  steps: [
    { d: 'M46.1 19.9 Q50 12 53.9 19.9 L57.3 26.7 Q61.2 34.6 69.9 35.9 L77.4 37 Q86.1 38.3 79.8 44.4 L74.4 49.7 Q68.1 55.9 69.6 64.6 L70.8 72 Q72.3 80.7 64.5 76.6 L57.8 73.1 Q50 69 42.2 73.1 L35.5 76.6 Q27.7 80.7 29.2 72 L30.4 64.6 Q31.9 55.9 25.6 49.7 L20.2 44.4 Q13.9 38.3 22.6 37 L30.1 35.9 Q38.8 34.6 42.7 26.7 Z', tip: '画一个五个角的胖星星', detail: '五个角都是圆头的，画慢一点，一个角一个角来。' },
    { d: join(circle(43, 46, 1.8), circle(57, 46, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 49, 6, 20, 160), tip: '画一个弯弯的笑' },
    { d: join(circle(50, 27, 1.4), circle(31, 44, 1.4), circle(69, 44, 1.4), circle(38, 66, 1.4), circle(62, 66, 1.4)), tip: '每个角上点一个小点点', fill: true },
  ],
} satisfies Work;
