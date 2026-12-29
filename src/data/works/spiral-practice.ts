import type { Work } from '../kit.ts';

// 从中心一圈一圈往外绕，每个半圆比上一个大一点
export default {
  id: 'spiral-practice',
  name: '螺旋线',
  pinyin: 'luó xuán xiàn',
  en: 'Spiral',
  category: 'basics',
  tags: ['线条'],
  difficulty: 1,
  hanzi: '线',
  desc: '从中间开始，一圈一圈往外绕',
  fact: '蜗牛的壳、棒棒糖、龙卷风，都是螺旋线。',
  steps: [
    { d: 'M46 50 A4.5 4.5 0 0 1 55 50 A9 9 0 0 1 37 50 A13.5 13.5 0 0 1 64 50 A18 18 0 0 1 28 50', tip: '从中间的小半圆开始往外绕', detail: '从最里面起笔，每绕半圈就比刚才大一圈。' },
    { d: 'M28 50 A22.5 22.5 0 0 1 73 50 A27 27 0 0 1 19 50 A31.5 31.5 0 0 1 82 50 A36 36 0 0 1 10 50', tip: '接着绕，一圈比一圈大' },
  ],
} satisfies Work;
