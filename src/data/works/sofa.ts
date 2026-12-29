import { roundRect, line, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'sofa',
  name: '沙发',
  pinyin: 'shā fā',
  en: 'Sofa',
  category: 'things',
  tags: ['家具'],
  difficulty: 2,
  hanzi: '发',
  desc: '高靠背，圆头扶手，两个坐垫',
  fact: '「沙发」是根据英语 sofa 的声音翻译过来的词。',
  steps: [
    { d: roundRect(24, 22, 52, 38, 8), tip: '画一个圆角长方形当靠背' },
    { d: 'M24 74 V47 A7 7 0 0 0 10 47 V74', tip: '左边画一个圆头扶手' },
    { d: 'M76 74 V47 A7 7 0 0 1 90 47 V74', tip: '右边也画一个' },
    { d: line(10, 74, 90, 74), tip: '底下画一条横线连起来' },
    { d: line(50, 60, 50, 74), tip: '中间画一条竖线，分成两个坐垫' },
    { d: join(line(20, 74, 20, 82), line(80, 74, 80, 82)), tip: '底下画两只小脚' },
  ],
} satisfies Work;
