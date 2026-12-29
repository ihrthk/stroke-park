import { circle, line, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const CX = 50, CY = 48, R = 26;

export default {
  id: 'chick',
  name: '小鸡',
  pinyin: 'xiǎo jī',
  en: 'Chick',
  category: 'animals',
  tags: ['农场'],
  difficulty: 1,
  hanzi: '鸡',
  desc: '圆滚滚的身体，头顶几根小毛',
  fact: '小鸡是从鸡蛋里孵出来的，出壳几天就能自己找吃的。',
  steps: [
    { d: circle(CX, CY, R), tip: '画一个大圆当身体' },
    {
      d: join(`M${pt(CX, CY, R, 260).join(' ')} Q44 18 42 14`, 'M50 22 V13', `M${pt(CX, CY, R, 280).join(' ')} Q56 18 58 14`),
      tip: '头顶画一撮小毛',
    },
    { d: `M${pt(CX, CY, R, -14).join(' ')} L85 48 L${pt(CX, CY, R, 14).join(' ')}`, tip: '右边画一个尖尖的小嘴' },
    { d: circle(62, 42, 1.8), tip: '点上眼睛', fill: true },
    {
      d: join('M44 73.3 V83', 'M56 73.3 V83', line(40, 83, 49, 83), line(51, 83, 60, 83)),
      tip: '底下画两条腿和小脚',
    },
  ],
} satisfies Work;
