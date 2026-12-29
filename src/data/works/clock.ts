import { circle, bulge, line, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'clock',
  name: '闹钟',
  pinyin: 'nào zhōng',
  en: 'Alarm clock',
  category: 'things',
  tags: ['家具'],
  difficulty: 2,
  hanzi: '钟',
  desc: '大圆表盘，两个小铃铛，两只小脚',
  fact: '闹钟里有一个小锤子，快速敲打两边的铃铛，就叮铃铃地响。',
  steps: [
    { d: circle(50, 54, 30), tip: '画一个大圆当表盘' },
    {
      d: join(bulge(...pt(50, 54, 30, 215), ...pt(50, 54, 30, 250), 9.3), bulge(...pt(50, 54, 30, 290), ...pt(50, 54, 30, 325), 9.3)),
      tip: '头顶两边各扣一个小铃铛',
      detail: '铃铛是半圆，两只脚要踩在表盘的圆线上。',
    },
    { d: join(line(...pt(50, 54, 30, 125), 27, 88), line(...pt(50, 54, 30, 55), 73, 88)), tip: '底下画两只小脚' },
    { d: join(line(50, 27, 50, 31), line(73, 54, 69, 54), line(50, 81, 50, 77), line(27, 54, 31, 54)), tip: '表盘里点上四个小刻度' },
    { d: join(line(50, 54, 44, 43.6), line(50, 54, 59, 38.4)), tip: '画一根短针一根长针' },
    { d: circle(50, 54, 1.8), tip: '中间点一个圆点', fill: true },
  ],
} satisfies Work;
