import { circle, ellipse, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'elephant',
  name: '大象',
  pinyin: 'dà xiàng',
  en: 'Elephant',
  category: 'animals',
  tags: ['野生动物'],
  difficulty: 3,
  hanzi: '象',
  desc: '大耳朵、长鼻子、粗粗的腿',
  fact: '大象用长鼻子把水吸进去，再送进嘴里喝。',
  steps: [
    { d: circle(30, 46, 20), tip: '画一个圆当脑袋' },
    { d: 'M40 28.7 Q62 26 78 34 Q92 42 88 60 L88 82 H72 V74 Q56 80 42.9 73', tip: '后面画一个大大的身体', detail: '从脑袋右上角出发，绕过背、屁股和后腿，停在肚子。' },
    { d: 'M42.9 61.3 V82 H34 V65.6', tip: '脑袋下面画一条前腿' },
    { d: ellipse(35, 44, 7, 9), tip: '脸上画一面大耳朵' },
    { d: 'M10.2 48.8 Q5 66 9 78 Q12 88 22 86 Q28 84 26 76 Q25.5 73 23 74 Q19 80 16.5 73 Q16 66 16.6 60.9', tip: '前脸垂下一根长鼻子', detail: '从脸的左边出发，往下画，鼻尖往上翘一下，再回到脸上。' },
    { d: circle(20, 41, 1.8), tip: '点上眼睛', fill: true },
    { d: 'M87.5 44.5 Q95 50 93 62', tip: '屁股后面画一条小尾巴' },
    { d: join('M37 82 V78', 'M40 82 V78', 'M77 82 V78', 'M81 82 V78', 'M85 82 V78'), tip: '脚底下画几道小脚趾' },
  ],
} satisfies Work;
