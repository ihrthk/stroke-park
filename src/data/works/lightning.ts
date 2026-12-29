import { bulge, line, join } from '../kit.ts';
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

const c = puff(50, 24, 0.85);

export default {
  id: 'lightning',
  name: '闪电',
  pinyin: 'shǎn diàn',
  en: 'Lightning',
  category: 'nature',
  tags: ['天气'],
  difficulty: 2,
  hanzi: '电',
  desc: '乌云下面垂下一道折来折去的电',
  fact: '闪电是云里的电跑出来的，光跑得比声音快，所以我们总是先看到闪电再听到雷声。',
  steps: [
    { d: c.top, tip: '从左下往上画五个小鼓包', detail: '每个鼓包画圆一点，像一个个小馒头连起来。' },
    { d: c.bottom, tip: '底下连一条直线' },
    { d: 'M44 39.3 H66 L52 61 H64', tip: '云下面画闪电的上半截' },
    { d: 'M64 61 L34 90 L44 70 H30 L44 39.3', tip: '画到尖尖，再折回云底' },
    {
      d: join(line(74, 54, 80, 48), line(76, 64, 83, 62), line(26, 54, 20, 48)),
      tip: '闪电旁边画三道短线',
    },
  ],
} satisfies Work;
