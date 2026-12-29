import { circle, arc, line, poly, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'fox',
  name: '狐狸',
  pinyin: 'hú li',
  en: 'Fox',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 3,
  hanzi: '狐',
  desc: '尖耳朵、瓜子脸、一条大尾巴',
  fact: '狐狸的大尾巴跑步时能保持平衡，冷天还能当被子盖。',
  steps: [
    { d: 'M18 16 L12 42 Q26 58 40 58 Q54 58 68 42 L62 16 L52 30 Q40 24 28 30 Z', tip: '画一张带尖耳朵的瓜子脸', detail: '左边尖是耳朵，绕到下巴，再上去是右耳朵，最后从头顶连回来。' },
    { d: 'M26 54 Q12 70 20 80 L54 80 Q78 82 86 68 Q94 52 86 38 Q84 34 82 38 Q80 50 70 56 Q64 58 56.8 52.2', tip: '画身体，后面带一条大尾巴', detail: '从左脸颊出发画到脚，再往后翘起大尾巴，回到右脸颊。' },
    { d: join('M30 80 V88', 'M48 80 V88'), tip: '身体下面画两条腿' },
    { d: join(circle(32, 40, 1.8), circle(48, 40, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: poly([37, 49, 43, 49, 40, 53]), tip: '下巴上画一个小三角鼻子', fill: true },
    { d: join(line(40, 53, 40, 55), arc(35.5, 55, 4.5, 0, 70), arc(44.5, 55, 4.5, 110, 180)), tip: '鼻子下面画个小 w 嘴' },
    { d: 'M80.1 44.6 Q85 49 89.3 46.5', tip: '尾巴尖画一道线当白尾巴尖' },
  ],
} satisfies Work;
