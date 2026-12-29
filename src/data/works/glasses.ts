import { ellipse, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'glasses',
  name: '眼镜',
  pinyin: 'yǎn jìng',
  en: 'Glasses',
  category: 'things',
  tags: ['穿戴'],
  difficulty: 1,
  hanzi: '眼',
  desc: '两个椭圆镜片，中间一个小桥',
  fact: '最早的眼镜大约 700 年前出现在意大利。',
  steps: [
    { d: ellipse(30, 50, 15, 20), tip: '左边画一个椭圆当镜片' },
    { d: ellipse(70, 50, 15, 20), tip: '右边画一个一样大的' },
    { d: 'M43.6 41.5 Q50 36 56.4 41.5', tip: '中间搭一个小桥' },
    { d: join(line(15.2, 46.5, 6, 42), line(84.8, 46.5, 94, 42)), tip: '两边各画一截镜腿' },
  ],
} satisfies Work;
