import { ellipse, line, circle, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'lamp',
  name: '台灯',
  pinyin: 'tái dēng',
  en: 'Desk lamp',
  category: 'things',
  tags: ['家具'],
  difficulty: 2,
  hanzi: '灯',
  desc: '梯形灯罩，一根杆，一个扁底座',
  fact: '老式的白炽灯泡会把大部分电变成热，只有一点点变成光。',
  steps: [
    { d: ellipse(50, 80, 20, 7), tip: '画一个扁椭圆当底座' },
    { d: line(50, 73, 50, 42.6), tip: '底座上竖一根灯杆' },
    { d: 'M28 36 L38 12 H62 L72 36 A40 40 0 0 1 28 36 Z', tip: '顶上画一个灯罩，底边弯弯的' },
    { d: join(line(36, 47, 30, 55), line(44, 48, 42, 57), line(56, 48, 58, 57), line(64, 47, 70, 55)), tip: '灯罩下面画几道光线' },
    { d: circle(64, 79, 2.5), tip: '底座上点个小圆当开关' },
  ],
} satisfies Work;
