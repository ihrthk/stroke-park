import { circle, arc, line, poly, join, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

// 斜一点的椭圆（眼圈、胳膊），a 是长轴的方向角度
function tilt(cx: number, cy: number, rx: number, ry: number, a: number) {
  const k = 0.5523;
  const r = (a * Math.PI) / 180;
  const p = ([x, y]: [number, number]) =>
    `${(cx + x * Math.cos(r) - y * Math.sin(r)).toFixed(1)} ${(cy + x * Math.sin(r) + y * Math.cos(r)).toFixed(1)}`;
  const q = (x: number, y: number) => p([x, y]);
  return (
    `M${q(rx, 0)} C${q(rx, ry * k)} ${q(rx * k, ry)} ${q(0, ry)} C${q(-rx * k, ry)} ${q(-rx, ry * k)} ${q(-rx, 0)} ` +
    `C${q(-rx, -ry * k)} ${q(-rx * k, -ry)} ${q(0, -ry)} C${q(rx * k, -ry)} ${q(rx, -ry * k)} ${q(rx, 0)} Z`
  );
}

export default {
  id: 'panda',
  name: '熊猫',
  pinyin: 'xióng māo',
  en: 'Panda',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 3,
  hanzi: '猫',
  desc: '圆脸、黑耳朵、两个黑眼圈',
  fact: '熊猫每天要吃十几公斤竹子，吃饱了就抱着竹子睡觉。',
  steps: [
    { d: circle(50, 36, 24), tip: '画一个大圆当脑袋' },
    {
      d: join(arc(30.3, 22.2, 9, 114.2, 315.8), arc(50, 36, 24, 236.6, 193.4).replace(/^M/, 'L'), Z, arc(69.7, 22.2, 9, 224.2, 425.8), arc(50, 36, 24, 346.6, 303.4).replace(/^M/, 'L'), Z),
      tip: '头顶两边各鼓起一只圆耳朵',
      fill: true,
      detail: '从圆的线上出发，鼓出半圆，再回到圆的线上，然后涂黑。',
    },
    { d: 'M68.4 51.4 Q78 66 72 84 Q50 94 28 84 Q22 66 31.6 51.4', tip: '脑袋下面画一个胖胖的身体' },
    { d: join(tilt(31, 69, 5.5, 9, 10), tilt(69, 69, 5.5, 9, -10)), tip: '身体两边各画一只黑胳膊', fill: true },
    { d: join(tilt(40.5, 39, 7.5, 5.5, 120), tilt(59.5, 39, 7.5, 5.5, 60)), tip: '眼睛外面画两个黑眼圈' },
    { d: join(circle(42.5, 37, 1.8), circle(57.5, 37, 1.8)), tip: '眼圈里点上眼睛', fill: true },
    { d: poly([45, 47, 55, 47, 50, 52]), tip: '中间画一个小三角鼻子', fill: true },
    { d: join(line(50, 52, 50, 55), arc(44.5, 55, 5.5, 0, 80), arc(55.5, 55, 5.5, 100, 180)), tip: '鼻子下面画个小 w 嘴' },
    { d: join(tilt(38, 85, 7, 4, 0), tilt(62, 85, 7, 4, 0)), tip: '身体底下画两只黑脚丫', fill: true },
  ],
} satisfies Work;
