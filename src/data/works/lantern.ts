import { ellipse, roundRect, line, drop, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'lantern',
  name: '灯笼',
  pinyin: 'dēng long',
  en: 'Lantern',
  category: 'festival',
  tags: ['春节', '中秋'],
  difficulty: 2,
  hanzi: '灯',
  desc: '椭圆肚子，上下两个小帽子',
  fact: '灯笼是用纸或纱做的，里面点一盏灯，晚上就会亮起来。',
  steps: [
    { d: ellipse(50, 50, 27, 23), tip: '画一个大椭圆当灯身' },
    { d: ellipse(50, 50, 13, 23), tip: '里面再画一个瘦椭圆当骨架' },
    { d: roundRect(42, 18, 16, 8, 2), tip: '顶上画个小长方形当帽盖' },
    { d: line(50, 8, 50, 18), tip: '帽子上面画一根挂绳' },
    { d: roundRect(42, 74, 16, 8, 2), tip: '底下也画一个小帽子' },
    { d: join(line(50, 82, 50, 86), drop(50, 85, 12, 9)), tip: '最下面挂一个穗子' },
  ],
} satisfies Work;
