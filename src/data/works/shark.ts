import { circle, zigzag, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'shark',
  name: '鲨鱼',
  pinyin: 'shā yú',
  en: 'Shark',
  category: 'animals',
  tags: ['海洋'],
  difficulty: 3,
  hanzi: '鱼',
  desc: '尖背鳍、大尾巴、一排小牙齿',
  fact: '鲨鱼的牙齿掉了会一直长出新的，一辈子能换好几万颗。',
  steps: [
    { d: 'M8 50 Q26 28 54 30 Q76 32 86 50 Q76 68 52 70 Q24 72 8 50 Z', tip: '画一个大土豆当身体' },
    { d: 'M86 50 L95 36 Q92 50 95 64 Z', tip: '右边接一把小剪刀当尾巴' },
    { d: 'M50 30 L56 12 Q60 22 62.3 31.4', tip: '背上竖起一个尖背鳍' },
    { d: 'M46 64 Q48 76 58 74 Q54 66 52 62', tip: '肚子旁边画一个小鱼鳍' },
    { d: circle(22, 44, 1.8), tip: '点上眼睛', fill: true },
    { d: zigzag(10, 56, 16, 3, 4), tip: '嘴巴里画一排小牙齿' },
    { d: join('M32 42 Q30 48 32 54', 'M37 42 Q35 48 37 54', 'M42 43 Q40 49 42 55'), tip: '腮边画三道小弧线' },
  ],
} satisfies Work;
