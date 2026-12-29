import { circle, line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'scooter',
  name: '滑板车',
  pinyin: 'huá bǎn chē',
  en: 'Scooter',
  category: 'transport',
  difficulty: 3,
  hanzi: '车',
  desc: '两个小轮子，一块踏板，一根立杆',
  fact: '滑板车靠一只脚蹬地往前跑，蹬一下可以滑很远。',
  steps: [
    { d: circle(24, 72, 6), tip: '画一个小圆当后轮' },
    { d: circle(78, 72, 6), tip: '右边隔开一点画前轮' },
    { d: roundRect(26, 60, 50, 5, 2.5), tip: '轮子上面画一条长长的踏板' },
    { d: line(78, 72, 66, 22), tip: '前轮中心往上画一根长立杆' },
    { d: roundRect(58, 18, 16, 4, 2), tip: '立杆顶上画一根短横把' },
    { d: join(circle(24, 72, 2), circle(78, 72, 2)), tip: '两个轮子中间各点一个圆点', fill: true },
    { d: join(line(6, 50, 16, 50), line(4, 56, 14, 56)), tip: '后面画两条短线表示风' },
    { d: line(8, 82, 92, 82), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
