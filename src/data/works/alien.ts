import { circle, arc, bulge, ellipse, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.2) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 2.8));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 小身子：脑袋大、身子小，底下两只小脚
const body = join(
  'M42 57 H58 Q64 57 64 64 V86',
  cont(bulge(62, 86, 51, 86, 6.5)),
  'H49',
  cont(bulge(49, 86, 38, 86, 6.5)),
  'H36 V64 Q36 57 42 57 Z',
);

export default {
  id: 'alien',
  name: '外星人',
  pinyin: 'wài xīng rén',
  en: 'Alien',
  category: 'people',
  tags: ['科幻', '太空'],
  difficulty: 2,
  hanzi: '星',
  desc: '扁脑袋、两根触角、一双大黑眼睛',
  fact: '科学家到现在还没找到外星人，但宇宙里的星星比地球上的沙子还多。',
  steps: [
    { d: ellipse(50, 36, 24, 20), tip: '画一个扁扁的椭圆当脑袋' },
    {
      d: join(line(38, 18.7, 31, 8), circle(30, 6.5, 2.2), line(62, 18.7, 69, 8), circle(70, 6.5, 2.2)),
      tip: '头顶两根触角，顶上各一个小球',
      detail: '触角从脑袋的线上出发，往两边斜着伸出去。',
    },
    {
      d: join(ellipse(41, 37, 4, 5.5), ellipse(59, 37, 4, 5.5)),
      tip: '点上两只大大的黑眼睛',
      fill: true,
    },
    { d: arc(50, 43, 4.5, 20, 160), tip: '画一个弯弯的小嘴' },
    { d: body, tip: '画一个小身子，底下两只脚', detail: '外星人脑袋大身子小；底边两个小弯就是脚。' },
    {
      d: join(arm(36, 64, 27, 74), arm(64, 64, 73, 74)),
      tip: '两边各画一只小手',
      detail: '短短一条线，画到小圆旁边就停。',
    },
  ],
} satisfies Work;
