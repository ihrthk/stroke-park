import { circle, ellipse, earc, poly, roundRect, arc, line, pt, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'dragon',
  name: '龙',
  pinyin: 'lóng',
  en: 'Dragon',
  category: 'animals',
  tags: ['幻想', '中国龙'],
  difficulty: 5,
  hanzi: '龙',
  desc: '鹿角、背刺、长胡须的中国小龙',
  fact: '龙是中国神话里的神兽，传说它能呼风唤雨，过年舞龙、端午赛龙舟都是它的习俗。',
  steps: [
    { d: ellipse(58, 64, 24, 17), tip: '画一个椭圆当身体' },
    { d: circle(32, 36, 18), tip: '左上角画一个大圆当脑袋' },
    { d: join(poly([41, 52, 46, 40, 51, 47.7]), poly([53, 47.7, 58, 36, 63, 47.7]), poly([65, 47.7, 70, 40, 75, 52])), tip: '背上长出三个小三角当刺' },
    { d: join('M80.5 58 Q96 50 92 34', 'M92 34 Q85 22 92 12 Q98 22 92 34 Z'), tip: '右边拖一条尾巴，顶上画片尾鳍' },
    { d: roundRect(40, 76, 9, 13, 3), tip: '身体下面画一条前腿' },
    { d: roundRect(66, 76, 9, 13, 3), tip: '再画一条后腿' },
    { d: earc(58, 62, 19, 13, 40, 140), tip: '肚皮上画一道弧线' },
    { d: 'M27 19 Q24 8 15 6 Q21 13 23 21 Z', tip: '头顶左边长一只鹿角' },
    { d: 'M36 18.5 Q40 7 49 6 Q43 12 41 20 Z', tip: '右边也长一只鹿角' },
    { d: poly([...pt(32, 36, 18, 320), 54, 18, 50, 31]), tip: '脑袋后面加一片小鳍当耳朵' },
    { d: arc(26, 28, 5, 210, 330), tip: '眼睛上面画一道眉毛' },
    { d: join(circle(26, 34, 2.2), circle(18, 38, 1.2)), tip: '点上眼睛和鼻孔', fill: true },
    { d: arc(24, 43, 6, 10, 140), tip: '画一个张开的大嘴巴' },
    { d: join('M17 41 Q6 38 4 29', 'M16 47 Q4 48 5 57'), tip: '嘴巴旁边画出两根长胡须', detail: '从鼻子旁边出发，一根往上翘，一根往下垂，弯弯的像虾须。' },
    { d: line(8, 90, 92, 90), tip: '最后画一条虚线当地面', dash: true },
  ],
} satisfies Work;
