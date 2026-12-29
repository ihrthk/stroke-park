import { circle, wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'dolphin',
  name: '海豚',
  pinyin: 'hǎi tún',
  en: 'Dolphin',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 3,
  hanzi: '海',
  desc: '弯弯的背，跳起来像个月亮',
  fact: '海豚睡觉时只闭上半个脑子，另一半还醒着好呼吸。',
  steps: [
    { d: 'M18 54 Q22 36 40 26 Q64 14 84 26 Q92 32 95 42 Q93 48 86 47 Q80 52 72 56 Q60 64 40 64 Q26 64 18 54 Z', tip: '画一个弯弯的月亮当身体', detail: '从左边尾巴根出发，绕过背和尖嘴巴，再沿着肚子画回来。' },
    { d: 'M58.9 20.6 Q59 8 68 6 Q66 13 68.1 21', tip: '背上竖起一个小背鳍' },
    { d: 'M18 54 L6 44 Q11 55 6 66 Z', tip: '尾巴这里画一个分叉的鱼尾' },
    { d: 'M64 60 Q62 72 72 72 Q68 65 67 59', tip: '肚子旁边画一个小鱼鳍' },
    { d: circle(81, 34, 1.8), tip: '点上眼睛', fill: true },
    { d: 'M94 42 Q88 43 83 42', tip: '画一条弯弯的大嘴巴' },
    { d: wave(6, 86, 88, 3, 3), tip: '下面画一条海浪' },
  ],
} satisfies Work;
