import { circle, ellipse, arc, bulge, join, pt } from '../kit.ts';
import type { Work } from '../kit.ts';

const HX = 50, HY = 52, HR = 26;

export default {
  id: 'cow',
  name: '奶牛',
  pinyin: 'nǎi niú',
  en: 'Cow',
  category: 'animals',
  tags: ['农场'],
  difficulty: 3,
  hanzi: '牛',
  desc: '尖尖角、大鼻头，脸上几块花纹',
  fact: '奶牛吃完草后会再把食物吐回嘴里嚼一嚼，这叫“反刍”。',
  steps: [
    { d: circle(HX, HY, HR), tip: '画一个大圆当脑袋' },
    {
      d: join(bulge(...pt(HX, HY, HR, 140), ...pt(HX, HY, HR, 185), 10.5), bulge(...pt(HX, HY, HR, 355), ...pt(HX, HY, HR, 40), 10.5)),
      tip: '两边各伸出一只大圆耳朵',
    },
    {
      d: join(
        `M${pt(HX, HY, HR, 240).join(' ')} Q30 20 32 10 Q41 14 ${pt(HX, HY, HR, 268).join(' ')}`,
        `M${pt(HX, HY, HR, 272).join(' ')} Q59 14 68 10 Q70 20 ${pt(HX, HY, HR, 300).join(' ')}`,
      ),
      tip: '头顶长出两只小弯角',
    },
    { d: join(circle(40, 47, 1.8), circle(60, 47, 1.8)), tip: '点上两只眼睛', fill: true },
    { d: ellipse(50, 63, 15, 10), tip: '下面画一个大椭圆鼻头' },
    { d: join(circle(44, 61, 1.8), circle(56, 61, 1.8)), tip: '鼻头上点两个鼻孔', fill: true },
    { d: arc(50, 65, 6, 20, 160), tip: '鼻头下面画一条笑' },
    { d: join('M29 40 Q30 32 37 34 Q40 40 33 42 Z', 'M58 33 Q64 28 69 34 Q66 40 59 37 Z'), tip: '脸上画两块小花斑' },
  ],
} satisfies Work;
