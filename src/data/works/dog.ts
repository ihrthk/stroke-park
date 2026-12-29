import { circle, ellipse, arc, line, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 50, HY = 50, HR = 27;

export default {
  id: 'dog',
  name: '小狗',
  pinyin: 'xiǎo gǒu',
  en: 'Dog',
  category: 'animals',
  tags: ['宠物'],
  difficulty: 2,
  hanzi: '狗',
  desc: '耷拉耳朵、圆鼻子，脖子挂个小铃铛',
  fact: '狗主要靠鼻子认识世界，闻一闻就知道对方是谁。',
  steps: [
    { d: circle(HX, HY, HR), tip: '画一个大圆当脑袋' },
    {
      d: `M${pt(HX, HY, HR, 240).join(' ')} Q18 20 14 42 Q12 62 ${pt(HX, HY, HR, 155).join(' ')}`,
      tip: '左边画一只耷拉的耳朵',
      detail: '从圆的线上出发，往外垂下来，再回到圆的线上。',
    },
    { d: `M${pt(HX, HY, HR, 300).join(' ')} Q82 20 86 42 Q88 62 ${pt(HX, HY, HR, 25).join(' ')}`, tip: '右边也画一只耷拉的耳朵' },
    { d: join(circle(41, 46, 1.8), circle(59, 46, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: ellipse(50, 54, 4.5, 3.2), tip: '中间画一个椭圆鼻子', fill: true },
    { d: join(line(50, 57.2, 50, 61), arc(44.5, 61, 5.5, 0, 80), arc(55.5, 61, 5.5, 100, 180)), tip: '鼻子下面画个小 w 嘴' },
    { d: arc(50, 46, 35, 60, 120), tip: '下巴画一条项圈' },
    { d: circle(50, 83.5, 2.5), tip: '项圈下面挂个小铃铛' },
  ],
} satisfies Work;
