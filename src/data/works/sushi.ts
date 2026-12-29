import { circle, roundRect, line, join } from '../kit.ts';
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
  desc: '一个圆卷，一块饭团盖着鱼',
  fact: '寿司的米饭里拌了醋，所以吃起来有一点点酸。',
  steps: [
    { d: circle(29, 54, 19), tip: '画一个大圆当海苔' },
    { d: circle(29, 54, 13.5), tip: '里面画个小圆当米饭' },
    { d: circle(29, 54, 4), tip: '中间画个小圆当馅' },
    { d: 'M52 57 Q52 46 71 46 Q90 46 90 57 Z', tip: '右边画一块弯弯的鱼片' },
    { d: roundRect(57, 57, 28, 14, 5), tip: '鱼片下面画个圆角方块当米饭' },
    { d: join(circle(63, 64, 1.2), circle(71, 66, 1.2), circle(79, 64, 1.2)), tip: '米饭上点几粒小点点', fill: true },
    { d: join(line(66, 46.2, 66, 71), line(76, 46.2, 76, 71)), tip: '中间绕一条海苔带', detail: '两条竖线从鱼片顶上一直画到米饭底，把鱼片和米饭捆在一起。' },
    { d: line(8, 75, 92, 75), tip: '最后画一条虚线当桌面', dash: true },
  ],
} satisfies Work;
