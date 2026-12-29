import { bulge, circle, arc, join } from '../kit.ts';
import type { Work } from '../kit.ts';

// 一块陆地：把几个点用圆弧连成一团
function blob(pts: number[][], d = 1.6) {
  let s = '';
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const c = Math.hypot(b[0] - a[0], b[1] - a[1]);
    s += bulge(a[0], a[1], b[0], b[1], c / 2 + d);
  }
  return s;
}

export default {
  id: 'earth',
  name: '地球',
  pinyin: 'dì qiú',
  en: 'Earth',
  category: 'nature',
  tags: ['风景'],
  difficulty: 3,
  hanzi: '地',
  desc: '圆圆的地球，几块陆地，一张笑脸',
  fact: '地球表面十分之七是海水，陆地只占十分之三，所以从太空看它是蓝色的。',
  steps: [
    { d: circle(50, 50, 32), tip: '画一个大圆当地球' },
    { d: blob([[28, 34], [35, 27], [44, 31], [43, 40], [34, 43], [27, 40]]), tip: '左上角画一大块陆地' },
    { d: blob([[62, 32], [70, 30], [76, 38], [74, 47], [66, 48], [61, 41]]), tip: '右边也画一块' },
    { d: blob([[30, 60], [38, 58], [41, 65], [35, 70], [28, 67]]), tip: '左下角再画一小块' },
    { d: circle(70, 60, 2.5), tip: '右下角点一个小圆当小岛' },
    { d: join(circle(44, 52, 1.8), circle(56, 52, 1.8)), tip: '中间点上两只眼睛', fill: true },
    { d: arc(50, 54, 6, 25, 155), tip: '画一个弯弯的笑脸' },
  ],
} satisfies Work;
