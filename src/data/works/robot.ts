import { circle, line, join, roundRect } from '../kit.ts';
import type { Work } from '../kit.ts';

const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};

export default {
  id: 'robot',
  name: '机器人',
  pinyin: 'jī qì rén',
  en: 'Robot',
  category: 'people',
  tags: ['科幻'],
  difficulty: 2,
  hanzi: '机',
  desc: '方脑袋、天线、格子嘴，两个按钮',
  fact: '“机器人”这个词是 1920 年一部话剧里第一次出现的，意思是“苦活、干活”。',
  steps: [
    { d: roundRect(30, 20, 40, 32, 8), tip: '画一个圆角方形当脑袋' },
    {
      d: join(line(50, 20, 50, 12), circle(50, 9.5, 2.5), roundRect(24, 32, 6, 8, 2), roundRect(70, 32, 6, 8, 2)),
      tip: '头顶竖一根天线，两边画耳朵',
      detail: '天线顶上一个小圆，耳朵贴着脑袋两边。',
    },
    { d: join(circle(42, 34, 2.5), circle(58, 34, 2.5)), tip: '点上两只圆圆的眼睛', fill: true },
    {
      d: join(roundRect(42, 42, 16, 6, 2), line(47.3, 42, 47.3, 48), line(52.7, 42, 52.7, 48)),
      tip: '画一条格子嘴',
      detail: '一个小长方形，里面竖两道线就是牙齿。',
    },
    {
      d: join(roundRect(32, 56, 36, 28, 6), circle(44, 70, 2), circle(56, 70, 2)),
      tip: '画方身子，点上两个按钮',
    },
    {
      d: join(arm(32, 64, 22, 74), arm(68, 64, 78, 74)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    {
      d: join(line(42, 84, 42, 90), line(58, 84, 58, 90), line(36, 90, 46, 90), line(54, 90, 64, 90)),
      tip: '底下画两条腿和小脚',
      detail: '两条竖线是腿，底下两道横线是脚。',
    },
  ],
} satisfies Work;
