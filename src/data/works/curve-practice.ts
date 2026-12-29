import { join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'curve-practice',
  name: 'S 形曲线',
  pinyin: 'S xíng qū xiàn',
  en: 'S curves',
  category: 'basics',
  tags: ['线条'],
  difficulty: 1,
  hanzi: '线',
  desc: '先往一边弯，再往另一边弯',
  fact: '天鹅的脖子、小蛇的身体、飘带，都是 S 形曲线。',
  steps: [
    { d: 'M22 14 Q6 38 30 50 Q54 62 38 86', tip: '先向左弯，再向右弯', detail: '从上面起笔，像滑滑梯一样拐两个弯。' },
    { d: 'M66 14 Q50 38 74 50 Q92 62 78 86', tip: '右边再画一条一样的' },
  ],
} satisfies Work;
