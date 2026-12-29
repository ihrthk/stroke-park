import { wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'wave-practice',
  name: '波浪线',
  pinyin: 'bō làng xiàn',
  en: 'Wavy lines',
  category: 'basics',
  tags: ['线条'],
  difficulty: 1,
  hanzi: '波',
  desc: '一上一下，像水面的波浪',
  fact: '海浪、云朵的边、小羊的毛，都是用波浪线画出来的。',
  steps: [
    { d: wave(12, 30, 76, 6, 3), tip: '先向上弯，再向下弯，连着画', detail: '手腕带着笔转小圈，不要停，波浪才连得起来。' },
    { d: wave(12, 52, 76, 6, 3), tip: '下面再画一条一样的' },
    { d: wave(12, 74, 76, 6, 3), tip: '最后一条，和上面的对齐' },
  ],
} satisfies Work;
