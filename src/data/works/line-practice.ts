import { line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'line-practice',
  name: '直线',
  pinyin: 'zhí xiàn',
  en: 'Straight lines',
  category: 'basics',
  tags: ['线条'],
  difficulty: 1,
  hanzi: '线',
  desc: '从左往右，一口气画到头',
  steps: [
    { d: line(16, 26, 84, 26), tip: '从左边起笔，画到右边', detail: '手腕放松，眼睛看着终点，速度匀一点，线就直了。' },
    { d: line(16, 50, 84, 50), tip: '下面再画一条', detail: '两条线之间留一样宽的空，是在练控制距离。' },
    { d: line(16, 74, 84, 74), tip: '最后一条，画得一样长' },
  ],
} satisfies Work;
