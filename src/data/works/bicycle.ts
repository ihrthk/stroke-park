import { circle, line, roundRect, join, M, L, Z } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'bicycle',
  name: '自行车',
  pinyin: 'zì xíng chē',
  en: 'Bicycle',
  category: 'transport',
  difficulty: 4,
  hanzi: '车',
  desc: '两个大圆轮，三角车架，一个小座位',
  fact: '自行车骑起来反而不容易倒，是转动的轮子在帮忙保持平衡。',
  steps: [
    { d: join(circle(26, 64, 16), circle(74, 64, 16)), tip: '画两个一样大的圆当轮子' },
    { d: join(circle(26, 64, 3), circle(74, 64, 3)), tip: '轮子中间各画一个小圆当轴' },
    { d: join(M(26, 64), L(46, 64, 42, 36), Z), tip: '后轮画一个三角车架' },
    { d: join(M(46, 64), L(68, 36, 42, 36)), tip: '从三角下角画两条线到右上' },
    { d: join(M(74, 64), L(68, 36, 67, 28)), tip: '前轮中心连一根线到车把下面' },
    { d: 'M67 28 Q67 24 72 24 H76 Q80 24 80 28', tip: '顶上画一个弯弯的车把' },
    { d: roundRect(34, 31, 16, 5, 2.5), tip: '车架顶上画一个扁扁的座位' },
    { d: circle(46, 64, 4.5), tip: '三角下角画一个圆当链条盘' },
    { d: join(M(46, 64), L(51, 70, 56, 70)), tip: '链条盘上画一根拐杖当脚踏' },
    { d: circle(75, 22.2, 1.8), tip: '车把上点一个小圆当车铃' },
    { d: line(6, 84, 94, 84), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
