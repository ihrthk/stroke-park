import { circle, ellipse, poly, arc, star, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'unicorn',
  name: '独角兽',
  pinyin: 'dú jiǎo shòu',
  en: 'Unicorn',
  category: 'animals',
  tags: ['幻想', '马'],
  difficulty: 5,
  hanzi: '角',
  desc: '额头一根螺旋角，鬃毛卷卷的',
  steps: [
    { d: circle(50, 56, 24), tip: '画一个大圆当脸' },
    { d: poly([...pt(50, 56, 24, 258), 50, 6, ...pt(50, 56, 24, 282)]), tip: '头顶正中竖起一根长角' },
    { d: join('M46.7 25 L53.3 23', 'M48.3 16 L51.7 14.5'), tip: '角上画两道斜线' },
    { d: poly([...pt(50, 56, 24, 232), 25, 22, ...pt(50, 56, 24, 256)]), tip: '角的左边画一只尖耳朵' },
    { d: poly([...pt(50, 56, 24, 284), 75, 22, ...pt(50, 56, 24, 308)]), tip: '右边也画一只耳朵' },
    { d: join('M46 33 Q44 25 37 27', 'M54 33 Q56 25 63 27'), tip: '角的旁边各画一撮刘海' },
    { d: 'M34 43 Q20 40 19 54 Q27 50 27 60 Q19 62 25 72 Q31 70 31 78', tip: '左边画一条波浪鬃毛', detail: '从耳朵旁边出发，一上一下像波浪，画到脸颊下面。' },
    { d: 'M66 43 Q80 40 81 54 Q73 50 73 60 Q81 62 75 72 Q69 70 69 78', tip: '右边也画一条波浪鬃毛' },
    { d: join(circle(42, 55, 2.5), circle(58, 55, 2.5)), tip: '点上两只大眼睛', fill: true },
    { d: join(arc(40, 59, 3.5, 20, 160), arc(60, 59, 3.5, 20, 160)), tip: '眼睛下面各画一道小脸红' },
    { d: ellipse(50, 69, 7, 5), tip: '脸的下半部画一个椭圆当嘴' },
    { d: join(circle(47.5, 68.5, 1), circle(52.5, 68.5, 1)), tip: '嘴上点两个小鼻孔', fill: true },
    { d: join(star(12, 20, 4), star(88, 24, 4), star(89, 76, 3)), tip: '旁边点几颗小星星' },
  ],
} satisfies Work;
