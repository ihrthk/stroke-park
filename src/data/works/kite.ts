import { poly, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'kite',
  name: '风筝',
  pinyin: 'fēng zheng',
  en: 'Kite',
  category: 'things',
  tags: ['玩具'],
  difficulty: 2,
  hanzi: '风',
  desc: '一个大菱形，十字骨架，拖着长尾巴',
  fact: '风筝是中国发明的，已经有两千多年历史，最早是用木头做的。',
  steps: [
    { d: poly([50, 10, 80, 42, 50, 66, 20, 42]), tip: '画一个大菱形当风筝面' },
    { d: join(line(50, 10, 50, 66), line(20, 42, 80, 42)), tip: '中间画一个十字' },
    { d: 'M50 66 Q45 73 50 80 Q55 87 50 92', tip: '下面垂一条弯弯的尾巴' },
    { d: join(poly([47.5, 69.5, 51, 73, 47.5, 76.5, 44, 73]), poly([52.5, 83, 56, 86.5, 52.5, 90, 49, 86.5])), tip: '尾巴上打两个小结' },
    { d: join('M12 28 Q18 24 24 28', 'M78 54 Q84 50 90 54'), tip: '旁边画两条小风线' },
  ],
} satisfies Work;
