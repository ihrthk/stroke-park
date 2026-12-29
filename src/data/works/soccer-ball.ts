import { circle, poly, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'soccer-ball',
  name: '足球',
  pinyin: 'zú qiú',
  en: 'Soccer ball',
  category: 'things',
  tags: ['玩具'],
  difficulty: 1,
  hanzi: '足',
  desc: '一个大圆，中间一个黑色五边形',
  fact: '经典的足球由 12 块黑色五边形和 20 块白色六边形拼成。',
  steps: [
    { d: circle(50, 50, 32), tip: '画一个大圆当球' },
    { d: poly([50, 40, 59.5, 46.9, 55.9, 58.1, 44.1, 58.1, 40.5, 46.9]), tip: '中间画一个五边形涂黑', fill: true },
    { d: join(line(50, 40, 50, 18), line(59.5, 46.9, 80.4, 40.1), line(55.9, 58.1, 68.8, 75.9), line(44.1, 58.1, 31.2, 75.9), line(40.5, 46.9, 19.6, 40.1)), tip: '从五边形的角向外画五条线' },
  ],
} satisfies Work;
