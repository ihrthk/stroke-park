import { circle, line, roundRect, bulge, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'excavator',
  name: '挖掘机',
  pinyin: 'wā jué jī',
  en: 'Excavator',
  category: 'transport',
  tags: ['工程车'],
  difficulty: 4,
  hanzi: '挖',
  desc: '履带、驾驶室，一根长手臂带铲斗',
  fact: '挖掘机的铲斗就像一只大手，一铲能挖起几百公斤土。',
  steps: [
    { d: roundRect(8, 63, 40, 14, 7), tip: '画一个胶囊形当履带' },
    { d: roundRect(10, 45, 32, 18, 3), tip: '履带上画一个方块当机身' },
    { d: 'M42 48 L66 21 Q67 20 68 21 L85 47 L76 53 L62 34 L42 56', tip: '机身右边画一根弯弯的长手臂', detail: '先往上画到大臂关节，再往下画到铲斗，最后沿着下边回到机身。' },
    { d: 'M85 47 Q93 54 89 63 Q85 70 77 65 L76 53', tip: '手臂末端画一个大铲斗' },
    { d: roundRect(14, 49, 12, 9, 2), tip: '机身里画一扇窗户当驾驶室' },
    { d: join(circle(15, 70, 2.8), circle(28, 70, 2.8), circle(41, 70, 2.8)), tip: '履带里画三个小圆当轮子' },
    { d: 'M18 45 V38', tip: '机身顶上竖一根短短的排气管' },
    { d: circle(64, 28, 2), tip: '手臂关节处点一个圆点', fill: true },
    { d: line(4, 82, 96, 82), tip: '画一条虚线当地面', dash: true },
    { d: bulge(66, 82, 82, 82, 9), tip: '铲斗下面画一个小土堆' },
  ],
} satisfies Work;
