import { zigzag, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'zigzag-practice',
  name: '折线',
  pinyin: 'zhé xiàn',
  en: 'Zigzag lines',
  category: 'basics',
  tags: ['线条'],
  difficulty: 1,
  hanzi: '折',
  desc: '像小山一样一下上一条下',
  fact: '闪电、山脉、锯片的边，都是折线。',
  steps: [
    { d: zigzag(12, 56, 76, 22, 4), tip: '先向上跳，再落下来，一路画过去', detail: '每个尖尖一样高，看起来才整齐。' },
    { d: zigzag(12, 84, 76, 12, 8), tip: '下面画一排更密的小尖尖' },
  ],
} satisfies Work;
