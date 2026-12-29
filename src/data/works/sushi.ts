import { ellipse, circle, roundRect, arc, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'sushi',
  name: '寿司',
  pinyin: 'shòu sī',
  en: 'Sushi',
  category: 'food',
  tags: ['主食'],
  difficulty: 3,
  hanzi: '司',
  desc: '一团米饭，盖一片生鱼片',
  fact: '寿司里的鱼片大多是生吃的海水鱼，所以一定要很新鲜。',
  steps: [
    { d: roundRect(24, 58, 52, 22, 9), tip: '画一个圆角长方形当饭团' },
    { d: ellipse(50, 54, 31, 11), tip: '饭团上面盖一个扁扁的椭圆当鱼片' },
    { d: join(line(40, 43.6, 40, 80), line(60, 43.6, 60, 80)), tip: '中间画两条竖线，是一圈海苔' },
    { d: join(circle(31, 67, 1.1), circle(34, 73, 1.1), circle(29, 75, 1.1)), tip: '饭团左边点三个小点当米粒', fill: true },
    { d: join(circle(69, 67, 1.1), circle(66, 73, 1.1), circle(71, 75, 1.1)), tip: '右边也点三个米粒', fill: true },
    { d: join(line(50, 54.5, 50, 58), arc(46.5, 54.5, 3.5, 0, 70)), tip: '鱼片上画两道短短的纹路' },
    { d: join(line(12, 21, 88, 15), line(12, 30, 88, 24)), tip: '上面画两根斜斜的筷子' },
    { d: line(8, 88, 92, 88), tip: '最后画一条虚线当盘子边', dash: true },
  ],
} satisfies Work;
