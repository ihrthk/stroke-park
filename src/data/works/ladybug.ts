import { circle, arc, line, pt, join, M, Q } from '../kit.ts';
import type { Work } from '../kit.ts';

const P = (deg: number) => pt(50, 52, 26, deg);

export default {
  id: 'ladybug',
  name: '瓢虫',
  pinyin: 'piáo chóng',
  en: 'Ladybug',
  category: 'animals',
  tags: ['昆虫'],
  difficulty: 2,
  hanzi: '虫',
  desc: '半圆小脑袋，圆壳子上全是圆点',
  fact: '瓢虫遇到危险时会装死，还会流出苦苦的液体赶走敌人。',
  steps: [
    { d: circle(50, 52, 26), tip: '画一个大圆当身体' },
    { d: arc(24, 52, 11, 90, 270), tip: '左边画一个半圆当脑袋' },
    { d: line(35, 52, 76, 52), tip: '从脑袋到尾巴画一条中线' },
    { d: join(`${M(...pt(24, 52, 11, 235))} ${Q(15, 32, 9, 28)}`, `${M(...pt(24, 52, 11, 305))} ${Q(30, 30, 37, 27)}`), tip: '头顶伸出两根触角' },
    {
      d: join(line(...P(110), 38, 21), line(...P(70), 62, 21), line(...P(250), 38, 83), line(...P(290), 62, 83), line(...P(20), 82, 63), line(...P(340), 82, 41)),
      tip: '身体边上画出六条小腿',
    },
    {
      d: join(circle(17, 47, 1.6), circle(43, 40, 3.5), circle(41, 64, 3.5), circle(58, 40, 4), circle(57, 64, 3.5), circle(69, 52, 3)),
      tip: '背上点几个圆点，再点眼睛',
      fill: true,
    },
  ],
} satisfies Work;
