import { circle, poly, arc, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'rabbit',
  name: '小兔',
  pinyin: 'xiǎo tù',
  en: 'Rabbit',
  category: 'animals',
  tags: ['宠物'],
  difficulty: 2,
  hanzi: '兔',
  desc: '两只长长的耳朵是它的标志',
  fact: '小兔开心的时候会跳到空中扭一下，这个动作叫“兔子蹦”。',
  steps: [
    { d: circle(50, 62, 24), tip: '画一个大圆当脑袋' },
    { d: 'M38 41.2 C30 28 28 10 35 7 C41 5 45 22 47.9 38.1', tip: '左边竖起一只长耳朵', detail: '从圆的线上出发，画到尖，再回到圆的线上。' },
    { d: 'M52.1 38.1 C55 22 59 5 65 7 C72 10 70 28 62 41.2', tip: '右边也画一只长耳朵' },
    { d: join(circle(41, 58, 2), circle(59, 58, 2)), tip: '点上两只眼睛', fill: true },
    { d: join(poly([47, 66, 53, 66, 50, 70]), line(50, 70, 50, 73), arc(45, 73, 5, 0, 70), arc(55, 73, 5, 110, 180)), tip: '画个三角鼻子和小 w 嘴' },
    {
      d: join(line(34, 66, 21, 62), line(33, 70, 20, 70), line(34, 74, 21, 78), line(66, 66, 79, 62), line(67, 70, 80, 70), line(66, 74, 79, 78)),
      tip: '两边各画三根胡须',
    },
  ],
} satisfies Work;
