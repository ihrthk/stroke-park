import { circle, ellipse, earc, line, poly, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

const ANGLES = [190, 217, 244, 296, 323, 350];
const ray = (deg: number) => line(...pt(50, 64, 26, deg), ...pt(50, 64, 35, deg));
const spot = (deg: number) => circle(...pt(50, 64, 40.5, deg), 5.5);
const dot = (deg: number) => circle(...pt(50, 64, 40.5, deg), 2.5);

export default {
  id: 'peacock',
  name: '孔雀',
  pinyin: 'kǒng què',
  en: 'Peacock',
  category: 'animals',
  tags: ['鸟类', '野生动物'],
  difficulty: 4,
  hanzi: '雀',
  desc: '尾巴像一把缀满眼睛的大扇子',
  fact: '开屏的孔雀都是孔雀爸爸，孔雀妈妈的羽毛是灰褐色的，不开屏。',
  steps: [
    { d: earc(50, 64, 46, 46, 180, 360), tip: '画一个大半圆当开屏', detail: '从左边起笔，绕过头顶，画到右边。' },
    { d: join(...ANGLES.map(ray)), tip: '扇子上画六根短短的羽毛梗' },
    { d: join(...ANGLES.map(spot)), tip: '每根羽毛梗顶上画一个圆当羽眼' },
    { d: join(...ANGLES.map(dot)), tip: '羽眼里各点一个小点', fill: true },
    { d: ellipse(50, 70, 14, 16), tip: '扇子前面画一个椭圆当身体' },
    { d: earc(50, 70, 8, 6, 200, 340), tip: '身体上画一道弧线当翅膀' },
    { d: circle(50, 46, 8), tip: '身体上面画一个圆当脑袋' },
    { d: poly([...pt(50, 46, 8, 160), 32, 46, ...pt(50, 46, 8, 200)]), tip: '左边加一个三角嘴巴' },
    { d: circle(45, 44, 1.6), tip: '点上眼睛', fill: true },
    {
      d: join('M47 39 L45 33', 'M50 38 V32', 'M53 39 L55 33', circle(45, 31, 1.8), circle(50, 30, 1.8), circle(55, 31, 1.8)),
      tip: '头顶竖起三根小羽毛',
    },
    { d: join(line(46, 86, 46, 92), line(41, 92, 49, 92), line(54, 86, 54, 92), line(51, 92, 59, 92)), tip: '底下画两只小脚' },
  ],
} satisfies Work;
