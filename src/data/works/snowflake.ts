import { line, circle, pt, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

// 六角雪花：中心 (50,50)，六根辐条，每根中间一个小 v
const P = (r: number, a: number) => pt(50, 50, r, a);
const tick = (a: number) => `${M(...P(24, a - 18))} ${L(...P(15, a), ...P(24, a + 18))}`;

export default {
  id: 'snowflake',
  name: '雪花',
  pinyin: 'xuě huā',
  en: 'Snowflake',
  category: 'nature',
  tags: ['天气'],
  difficulty: 2,
  hanzi: '雪',
  desc: '六根线交叉，每根加一个小 v',
  fact: '雪花都是六个瓣的，而且世界上找不到两片一模一样的雪花。',
  steps: [
    { d: line(...P(30, 90), ...P(30, 270)), tip: '画一条竖线' },
    { d: join(line(...P(30, 30), ...P(30, 210)), line(...P(30, 150), ...P(30, 330))), tip: '过中间画两条交叉的斜线' },
    { d: join(tick(210), tick(270), tick(330)), tip: '上面三根线各加一个小 v' },
    { d: join(tick(30), tick(90), tick(150)), tip: '下面三根也各加一个小 v' },
    { d: circle(50, 50, 4), tip: '中间画一个小圆' },
  ],
} satisfies Work;
