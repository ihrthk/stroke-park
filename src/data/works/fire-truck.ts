import { circle, line, roundRect, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'fire-truck',
  name: '消防车',
  pinyin: 'xiāo fáng chē',
  en: 'Fire Truck',
  category: 'transport',
  tags: ['汽车', '工程车'],
  difficulty: 4,
  hanzi: '车',
  desc: '长长车身，车顶架着梯子',
  fact: '消防车出发时会响警笛，别的车听到了要让路。',
  steps: [
    {
      d: 'M10 36 H58 Q60 36 60 38 V62 Q60 64 58 64 H51 A6 6 0 0 0 37 64 H27 A6 6 0 0 0 13 64 H10 Q8 64 8 62 V38 Q8 36 10 36 Z',
      tip: '画长长的车身，底下留两个缺口',
    },
    {
      d: 'M60 64 V34 Q60 30 64 30 H76 Q82 30 86 40 L90 48 V60 Q90 64 86 64 H83 A6 6 0 0 0 69 64 Z',
      tip: '右边接一个小驾驶室，底下留缺口',
    },
    { d: 'M64 44 V34 H76 Q81 34 84 44 Z', tip: '驾驶室里画一扇窗户' },
    { d: join(roundRect(14, 44, 16, 14, 1.5), roundRect(34, 44, 16, 14, 1.5)), tip: '车身里画两个方块当工具门' },
    { d: 'M66 30 V25 H74 V30', tip: '驾驶室顶上画一个小警灯' },
    { d: join(line(10, 26, 58, 26), line(10, 32, 58, 32)), tip: '车身顶上画两条长线当梯子边' },
    { d: join(line(18, 26, 18, 32), line(26, 26, 26, 32), line(34, 26, 34, 32), line(42, 26, 42, 32), line(50, 26, 50, 32)), tip: '梯子中间画五根短横档' },
    { d: join(circle(20, 64, 6), circle(44, 64, 6), circle(76, 64, 6)), tip: '缺口里各画一个轮子' },
    { d: join(circle(20, 64, 2.2), circle(44, 64, 2.2), circle(76, 64, 2.2)), tip: '轮子中间各点一个圆点', fill: true },
    { d: circle(87.5, 56, 1.8), tip: '车头点一个圆当车灯', fill: true },
    { d: line(4, 78, 96, 78), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
