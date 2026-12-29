import { bulge, line, circle, arc, join } from '../kit.ts';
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

const c = puff(50, 48, 1.1);

export default {
  id: 'cloud',
  name: '云朵',
  pinyin: 'yún duǒ',
  en: 'Cloud',
  category: 'nature',
  tags: ['天气'],
  difficulty: 1,
  hanzi: '云',
  desc: '几个圆鼓包连成的一朵云',
  fact: '云是很多很多小水滴聚在一起形成的，它们很轻，所以能飘在天上。',
  steps: [
    { d: c.top, tip: '从左下往上画五个小鼓包', detail: '每个鼓包画圆一点，像一个个小馒头连起来。' },
    { d: c.bottom, tip: '底下连一条直线' },
    { d: join(circle(41, 48, 1.8), circle(59, 48, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: arc(50, 50, 6, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
