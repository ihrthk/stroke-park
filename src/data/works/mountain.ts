import { line } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'mountain',
  name: '大山',
  pinyin: 'dà shān',
  en: 'Mountain',
  category: 'nature',
  tags: ['风景'],
  difficulty: 2,
  hanzi: '山',
  desc: '一前一后两座山，山顶戴着雪帽',
  fact: '山越高顶上越冷，高到一定程度的山顶，雪一年到头都不化。',
  steps: [
    { d: 'M10 86 L30 46 L50 86', tip: '先画前面这座小山' },
    { d: 'M34.4 54.8 L54 12 L88 86', tip: '从小山的坡上画出后面的大山', detail: '线从小山的斜坡上出发，大山就像从小山后面钻出来。' },
    { d: 'M45.7 30 L50 36 L54 30 L58 36 L62.3 30', tip: '大山尖上画锯齿当雪帽' },
    { d: 'M25 56 L27.5 61 L30 56 L32.5 61 L35 56', tip: '小山尖上也画一个' },
    { d: line(6, 86, 94, 86), tip: '最后画一条虚线当地面', dash: true },
  ],
} satisfies Work;
