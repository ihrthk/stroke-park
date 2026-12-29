import { circle, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'motorcycle',
  name: '摩托车',
  pinyin: 'mó tuō chē',
  en: 'Motorcycle',
  category: 'transport',
  difficulty: 4,
  hanzi: '车',
  desc: '两个粗轮子，后座低、油箱高',
  fact: '摩托车装有发动机，一拧油门就跑得飞快。',
  steps: [
    { d: circle(24, 68, 13), tip: '先画后轮，一个大圆' },
    { d: circle(74, 68, 13), tip: '右边隔开一点画前轮' },
    { d: 'M10 50 Q10 42 18 42 H40 Q44 34 54 34 Q66 34 66 50 Z', tip: '后座低、油箱高，画一个车身' },
    { d: line(24, 68, 28, 50), tip: '后轮中心画一根斜线连到车身' },
    { d: line(74, 68, 67, 32), tip: '前轮中心画一根斜线连到油箱旁' },
    { d: 'M67 32 L66 26 Q66 22 71 22 H76 Q80 22 80 26', tip: '斜线顶上画一个弯弯的车把' },
    { d: circle(71, 34, 3), tip: '车把下面画一个圆当车灯' },
    { d: 'M42 50 V58 Q42 60 44 60 H60 Q62 60 62 58 V50', tip: '油箱下面画一个方块当发动机' },
    { d: join(circle(24, 68, 2.2), circle(74, 68, 2.2)), tip: '两个轮子中间各点一个圆点', fill: true },
    { d: line(6, 86, 94, 86), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
