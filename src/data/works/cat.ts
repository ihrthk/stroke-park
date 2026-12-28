import { circle, poly, arc, line, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cat',
  name: '小猫',
  pinyin: 'xiǎo māo',
  en: 'Cat',
  category: 'animals',
  tags: ['宠物'],
  difficulty: 2,
  hanzi: '猫',
  desc: '圆脑袋、尖耳朵、六根胡须',
  fact: '小猫的胡须是它的“尺子”，用来量一量洞口够不够宽。',
  steps: [
    { d: circle(50, 56, 28), tip: '画一个大圆当脑袋' },
    { d: join('M32 34.6 L29 10 L46.1 28.3', 'M53.9 28.3 L71 10 L68 34.6'), tip: '头顶竖起两只尖耳朵', detail: '耳朵的两只脚要踩在圆的线上，别悬空。' },
    { d: join(circle(40, 52, 1.8), circle(60, 52, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: poly([47, 61, 53, 61, 50, 65]), tip: '画一个小三角当鼻子' },
    { d: join(line(50, 65, 50, 68), arc(44.5, 68, 5.5, 0, 80), arc(55.5, 68, 5.5, 100, 180)), tip: '鼻子下面画个小 w 当嘴巴' },
    {
      d: join(line(36, 62, 19, 58), line(35, 66, 18, 66), line(36, 70, 19, 74), line(64, 62, 81, 58), line(65, 66, 82, 66), line(64, 70, 81, 74)),
      tip: '脸颊两边各画三根胡须',
    },
  ],
} satisfies Work;
