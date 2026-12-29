import { star, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'star-practice',
  name: '五角星',
  pinyin: 'wǔ jiǎo xīng',
  en: 'Five-point star',
  category: 'basics',
  tags: ['形状'],
  difficulty: 1,
  hanzi: '星',
  desc: '一笔画完，五个角一样尖',
  fact: '一笔画五角星的诀窍是：每条线都要跨过中间，连到不相邻的那个角。',
  steps: [
    { d: star(50, 54, 36), tip: '从顶上的尖角开始，一笔连着画', detail: '不要在中间抬笔，五条线连着画，最后回到顶上的尖角。' },
  ],
} satisfies Work;
