import { line, wave, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'sailboat',
  name: '帆船',
  pinyin: 'fān chuán',
  en: 'Sailboat',
  category: 'transport',
  tags: ['船'],
  difficulty: 2,
  hanzi: '船',
  desc: '一根桅杆，两张三角帆',
  fact: '帆船没有发动机，靠风吹在帆上往前跑。',
  steps: [
    { d: poly([14, 64, 86, 64, 76, 80, 24, 80]), tip: '画一个梯形当船身' },
    { d: line(50, 64, 50, 8), tip: '船身中间竖一根桅杆' },
    { d: 'M50 16 Q76 34 84 60 H50', tip: '桅杆右边画一张鼓鼓的大帆' },
    { d: 'M50 24 Q32 42 20 60 H50', tip: '左边也画一张小一点的前帆' },
    { d: poly([50, 8, 62, 12, 50, 16]), tip: '桅杆顶上插一面小旗' },
    { d: wave(6, 88, 88, 3, 3), tip: '船底下画一条海浪' },
  ],
} satisfies Work;
