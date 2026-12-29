import { circle, zigzag, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'dinosaur',
  name: '霸王龙',
  pinyin: 'bà wáng lóng',
  en: 'T-Rex',
  category: 'animals',
  tags: ['恐龙'],
  difficulty: 4,
  hanzi: '龙',
  desc: '大脑袋、小手手、一条粗尾巴',
  fact: '霸王龙的手只有两根手指，比它的大脑袋小好多。',
  steps: [
    { d: 'M26 12 Q8 12 6 22 L6 30 L24 32 L26 36 Q14 36 10 42 L12 48 Q20 52 30 52 Q34 34 26 12 Z', tip: '画一个张开大嘴的脑袋', detail: '从头顶出发，绕过鼻子尖，沿着上嘴画回来，再画出下嘴，回到头顶。' },
    { d: 'M30 52 Q40 64 47.3 64.8 V84 H56 V66.4 Q70 68 76 62 Q84 60 94 50 Q86 42 78 40 Q66 42 56 44 Q44 44 31 33', tip: '后面画身体、腿和粗尾巴', detail: '从下巴底下出发，画肚子和腿，再往后拖出大尾巴，回到脖子后面。' },
    { d: 'M62.5 66.8 V84 H68 V66.1', tip: '再画一条远处的腿' },
    { d: zigzag(7, 33, 17, 3, 5), tip: '上嘴画一排小牙齿' },
    { d: circle(18, 20, 1.8), tip: '点上眼睛', fill: true },
    { d: circle(11, 18, 0.9), tip: '鼻子上点一个小鼻孔', fill: true },
    { d: 'M37 55 Q43 55 42 61', tip: '胸前画一只小小的手' },
    { d: join('M75 40.4 L78 34 L81 40.1', 'M66 42.1 L69 36 L72 41.3', 'M58 43.6 L60 38 L63 42.6'), tip: '背上竖起三片小刺' },
    { d: join('M50 84 V81', 'M53 84 V81'), tip: '脚上画几道脚趾线' },
    { d: 'M85 43.7 L88 38 L91 46.6', tip: '尾巴上也竖一片小刺' },
  ],
} satisfies Work;
