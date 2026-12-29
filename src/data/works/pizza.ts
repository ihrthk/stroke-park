import { circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'pizza',
  name: '披萨',
  pinyin: 'pī sà',
  en: 'Pizza',
  category: 'food',
  tags: ['主食'],
  difficulty: 2,
  hanzi: '披',
  desc: '一个大三角，上面有香肠片',
  fact: '披萨出生在意大利的那不勒斯，最早是渔民和工人吃的便宜主食。',
  steps: [
    { d: 'M16 32 L50 84 L84 32', tip: '画一个大大的三角尖', detail: '从左上角出发画到最下面的尖尖，再回到右上角，上面先不封口。' },
    { d: 'M14 28 Q50 12 86 28 L84 32 Q50 20 16 32 Z', tip: '顶上画一条弯弯的饼边' },
    { d: join(circle(33, 46, 4.5), circle(67, 46, 4.5)), tip: '点两个小圆当香肠片' },
    { d: join(circle(42, 58, 4), circle(58, 58, 4)), tip: '下面再点两个小圆' },
    { d: circle(50, 70, 3.5), tip: '最下面点一个小圆' },
  ],
} satisfies Work;
