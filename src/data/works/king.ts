import { circle, arc, bulge, line, join, poly } from '../kit.ts';
import type { Work } from '../kit.ts';

const arm = (sx: number, sy: number, hx: number, hy: number) => {
  const dx = hx - sx, dy = hy - sy, len = Math.hypot(dx, dy), k = (len - 2.4) / len;
  return join(line(sx, sy, sx + dx * k, sy + dy * k), circle(hx, hy, 3));
};
// 把 bulge 的起笔 M 去掉，接在上一段末尾继续画
const cont = (p: string) => p.replace(/^M[-\d.]+ [-\d.]+ /, '');
// 袍子：圆角身子，底下带两只小脚；顶边贴着下巴，给胡子留地方
const body = join(
  'M38 59 H62 Q70 59 70 68 V86',
  cont(bulge(67, 86, 53, 86, 9)),
  'H47',
  cont(bulge(47, 86, 33, 86, 9)),
  'H30 V68 Q30 59 38 59 Z',
);
// 披风：从右肩出发，往下张开，底边四个小弯，再回到左肩
const cape = join(
  'M70 60 Q74 74 73 91',
  cont(bulge(73, 91, 62, 91, 7.5)),
  cont(bulge(62, 91, 50, 91, 7.5)),
  cont(bulge(50, 91, 38, 91, 7.5)),
  cont(bulge(38, 91, 27, 91, 7.5)),
  'Q26 74 30 60',
);

export default {
  id: 'king',
  name: '国王',
  pinyin: 'guó wáng',
  en: 'King',
  category: 'people',
  tags: ['童话'],
  difficulty: 3,
  hanzi: '王',
  desc: '大皇冠、大胡子，披着披风拿权杖',
  fact: '英国现在的国王是查尔斯三世，他的妈妈伊丽莎白二世当了 70 年女王。',
  steps: [
    { d: circle(50, 38, 20), tip: '画一个大圆当脑袋' },
    {
      d: join(poly([39, 20, 37, 8, 44, 13, 50, 5, 56, 13, 63, 8, 61, 20]), circle(44, 17, 1.3), circle(50, 17, 1.3), circle(56, 17, 1.3)),
      tip: '戴一顶三个尖的大皇冠',
      detail: '皇冠的底边要踩在头顶的线上，中间点三颗小宝石。',
    },
    { d: join(circle(43, 38, 1.8), circle(57, 38, 1.8)), tip: '点上两只眼睛', fill: true },
    {
      d: join('M34 44 Q36 60 50 57 Q64 60 66 44', 'M42 49 Q46 45 50 49 Q54 45 58 49', arc(50, 50, 4.5, 25, 155)),
      tip: '画嘴巴、小胡子和一圈大胡子',
      detail: '嘴巴在最里面，两撇小胡子上翘，大胡子从两边脸颊绕到下巴。',
    },
    { d: cape, tip: '身后画一件大大的披风', detail: '从右边肩膀出发，往下张开，底边画四个小弯，再回到左肩。' },
    { d: body, tip: '披风前面画袍子，底下两只脚', detail: '从左肩起笔，一圈画回到左肩；底边两个小弯就是脚。' },
    {
      d: join(arm(30, 65, 22, 78), arm(70, 65, 78, 78)),
      tip: '两边各画一条手臂和小手',
      detail: '线从身子边上出发，画到小圆旁边就停，别穿进手心里。',
    },
    {
      d: join(line(75, 88, 77.1, 81.1), line(78.9, 74.9, 84.3, 58), circle(85, 55.5, 2.8)),
      tip: '右手拿一根权杖，顶上有个球',
      detail: '权杖从手下面穿过去，画到手圆旁边要断开，再从手上面接着画。',
    },
  ],
} satisfies Work;
