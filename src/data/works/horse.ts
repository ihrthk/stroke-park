import { circle, join, earc } from '../kit.ts';
import type { Work } from '../kit.ts';

const BX = 42, BY = 58, RX = 24, RY = 15; // 身体椭圆
const leg = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${y1} V86 H${x2} V${y2}`;

export default {
  id: 'horse',
  name: '小马',
  pinyin: 'xiǎo mǎ',
  en: 'Horse',
  category: 'animals',
  tags: ['农场'],
  difficulty: 4,
  hanzi: '马',
  desc: '长脸、鬃毛、四条腿，尾巴甩一甩',
  fact: '马是站着睡觉的，躺下反而睡不踏实。',
  steps: [
    { d: earc(BX, BY, RX, RY, 0, 360), tip: '画一个大椭圆当身体' },
    {
      // 起止点都在身体椭圆上：(54,45) 是 -60° 处，(65.6,55.4) 是 -10° 处（椭圆 rx≠ry，不能直接用 pt）
      d: 'M54 45 L62 22 Q62 12 72 13 L82 18 Q88 22 86 30 Q84 38 74 36 L65 35 L65.6 55.4',
      tip: '右上接一条脖子和长脸',
      detail: '从身体的线上出发，往上画脖子，再绕出长长的马脸，回到身体的线上。',
    },
    { d: 'M66 14 L64.5 5 L72 13', tip: '头顶画一只尖耳朵' },
    { d: join(leg(22, 66.3, 29, 70.6), leg(31, 71.3, 38, 72.8)), tip: '身体后面画两条腿' },
    { d: join(leg(46, 72.8, 53, 71.3), leg(55, 70.6, 62, 66.3)), tip: '身体前面也画两条腿' },
    { d: 'M19.5 52.9 Q6 60 10 78 Q15 72 19.5 63.1', tip: '屁股后面画一条甩下来的尾巴' },
    { d: 'M61.7 23 Q54 22 59.2 30 Q51.5 30 56.8 37 Q49 37 54.3 44', tip: '脖子后面画一排弯弯的鬃毛' },
    { d: circle(70, 23, 1.8), tip: '点上眼睛', fill: true },
    { d: circle(80, 30, 1.2), tip: '鼻孔点一个小点', fill: true },
    { d: join('M46 82 H53', 'M55 82 H62', 'M22 82 H29', 'M31 82 H38'), tip: '每条腿上画一只蹄子' },
    { d: 'M8 90 H92', tip: '最后画一条地面', dash: true },
  ],
} satisfies Work;
