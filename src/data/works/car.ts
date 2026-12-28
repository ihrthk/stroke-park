import { circle, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'car',
  name: '小汽车',
  pinyin: 'xiǎo qì chē',
  en: 'Car',
  category: 'transport',
  difficulty: 2,
  hanzi: '车',
  desc: '两根圆弧一拼，就是一辆小汽车',
  steps: [
    {
      d: 'M12 50 H88 Q90 50 90 52 V68 H77 A9 9 0 0 0 59 68 H45 A9 9 0 0 0 27 68 H12 Q10 68 10 66 V52 Q10 50 12 50 Z',
      tip: '画车身，底下留两个半圆缺口',
      detail: '缺口是给轮子住的“小房子”，画不圆也没关系。',
    },
    { d: 'M28 50 Q30 34 46 34 H60 Q74 34 77 50', tip: '上面画一个圆角车顶' },
    { d: 'M33 48 Q35 38 46 38 H52 V48 Z', tip: '车顶里画一扇后窗' },
    { d: 'M57 48 V38 H60 Q70 38 73 48 Z', tip: '再画一扇前窗' },
    { d: join(circle(36, 68, 5), circle(68, 68, 5)), tip: '缺口里各画一个轮子' },
    { d: line(6, 81, 94, 81), tip: '最后画一条虚线当马路', dash: true },
  ],
} satisfies Work;
