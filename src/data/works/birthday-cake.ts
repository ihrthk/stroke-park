import { roundRect, line, drop, wave, circle, bulge, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'birthday-cake',
  name: '生日蛋糕',
  pinyin: 'shēng rì dàn gāo',
  en: 'Birthday Cake',
  category: 'festival',
  tags: ['生日'],
  difficulty: 3,
  hanzi: '蛋',
  desc: '两层蛋糕，插上三根小蜡烛',
  fact: '蛋糕上的蜡烛常常和宝宝的年龄一样，几岁就插几根。',
  steps: [
    { d: join(line(16, 84, 84, 84), bulge(84, 84, 16, 84, 80)), tip: '先画一个盘子' },
    { d: roundRect(20, 58, 60, 26, 4), tip: '盘子上画个大长方形当底层' },
    { d: roundRect(30, 38, 40, 20, 4), tip: '上面再叠一个小长方形' },
    { d: join(line(40, 38, 40, 26), line(50, 38, 50, 24), line(60, 38, 60, 26)), tip: '顶上竖着画三根蜡烛' },
    { d: join(drop(40, 15, 8, 11), drop(50, 13, 8, 11), drop(60, 15, 8, 11)), tip: '每根蜡烛上画一团火苗' },
    { d: wave(20, 68, 60, 2, 6), tip: '底层画一条波浪当奶油' },
    { d: join(circle(32, 76, 2), circle(50, 76, 2), circle(68, 76, 2)), tip: '波浪下面点三颗小草莓', fill: true },
  ],
} satisfies Work;
