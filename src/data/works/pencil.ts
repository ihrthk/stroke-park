import { line, poly, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'pencil',
  name: '铅笔',
  pinyin: 'qiān bǐ',
  en: 'Pencil',
  category: 'things',
  tags: ['文具'],
  difficulty: 1,
  hanzi: '笔',
  desc: '长杆、尖头、顶上一块橡皮',
  fact: '铅笔的笔芯其实不含铅，是石墨和黏土做的。',
  steps: [
    { d: poly([38, 16, 62, 16, 62, 64, 38, 64]), tip: '画一个长方形当笔杆' },
    { d: 'M38 64 L50 86 L62 64', tip: '下面接一个尖尖的笔头' },
    { d: join(line(38, 28, 62, 28), line(38, 34, 62, 34)), tip: '顶上画两条横线当橡皮' },
    { d: poly([45.1, 77, 54.9, 77, 50, 86]), tip: '笔尖涂黑一小块当铅芯', fill: true },
  ],
} satisfies Work;
