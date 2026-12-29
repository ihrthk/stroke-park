import { bulge, line, circle, arc, drop, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 云朵轮廓：从左下出发，五个鼓包绕到右下
function puff(cx: number, cy: number, s: number) {
  const pts = [[-23, 18], [-29, 2], [-13, -14], [7, -16], [25, -2], [29, 18]].map(([x, y]) => [
    cx + x * s,
    cy + y * s,
  ]);
  const rs = [9.5, 12, 11, 12, 11];
  let d = '';
  for (let i = 0; i < 5; i++) d += bulge(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], rs[i] * s);
  return { top: d, bottom: line(pts[5][0], pts[5][1], pts[0][0], pts[0][1]) };
}

const c = puff(50, 36, 1.05);

export default {
  id: 'rain',
  name: '下雨',
  pinyin: 'xià yǔ',
  en: 'Rain',
  category: 'nature',
  tags: ['天气'],
  difficulty: 2,
  hanzi: '雨',
  desc: '一朵云，下面掉着一排小水滴',
  fact: '云里的小水滴越聚越大、越来越重，空气托不住了，就落下来变成雨。',
  steps: [
    { d: c.top, tip: '从左下往上画五个小鼓包', detail: '每个鼓包画圆一点，像一个个小馒头连起来。' },
    { d: c.bottom, tip: '底下连一条直线' },
    { d: join(circle(41, 36, 1.8), circle(59, 36, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 38, 6, 25, 155), tip: '画一个弯弯的笑脸' },
    {
      d: join(drop(30, 64, 6, 10), drop(42, 70, 6, 10), drop(50, 62, 6, 10), drop(58, 70, 6, 10), drop(70, 64, 6, 10)),
      tip: '云下面画五颗小水滴',
      detail: '水滴是尖尖朝上、圆圆朝下，高低错开才像在往下掉。',
    },
  ],
} satisfies Work;
