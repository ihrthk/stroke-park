import { ellipse, roundRect, poly, join, M, L } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'jack-o-lantern',
  name: '南瓜灯',
  pinyin: 'nán guā dēng',
  en: 'Jack-o-lantern',
  category: 'festival',
  tags: ['万圣节'],
  difficulty: 2,
  hanzi: '灯',
  desc: '圆滚滚的大南瓜，刻着一副鬼脸',
  fact: '南瓜灯是万圣节的标志：把南瓜挖空，刻上鬼脸，里面点一盏小灯。',
  steps: [
    { d: ellipse(50, 56, 32, 26), tip: '画一个大椭圆当南瓜' },
    { d: ellipse(50, 56, 11, 26), tip: '中间画一个竖着的瘦椭圆当瓜纹' },
    { d: roundRect(44, 16, 12, 14, 3), tip: '顶上画一个小长方形当瓜梗' },
    { d: join(poly([26, 53, 39, 53, 32.5, 42]), poly([61, 53, 74, 53, 67.5, 42])), tip: '刻两个三角形的眼睛', fill: true },
    { d: join(M(33, 66), L(39, 73, 45, 66, 51, 73, 57, 66, 63, 73, 69, 66)), tip: '下面刻一排锯齿当嘴巴' },
  ],
} satisfies Work;
