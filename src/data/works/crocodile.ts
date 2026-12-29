import { circle, zigzag, wave, join } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'crocodile',
  name: '鳄鱼',
  pinyin: 'è yú',
  en: 'Crocodile',
  category: 'animals',
  tags: ['野生动物', '海洋'],
  difficulty: 3,
  hanzi: '鱼',
  desc: '长长的嘴巴，背上长着一排刺',
  fact: '鳄鱼张大嘴巴一动不动，其实是在给自己降温。',
  steps: [
    { d: 'M6 48 H36 Q42 48 44 42 Q46 36 50 36 Q54 36 56 40 Q70 36 82 44 Q94 50 93 60 Q91 70 82 69 Q74 66 68 66 V74 H60 V66 H36 V74 H28 V66 H12 Q6 62 6 54 Z', tip: '画长长的嘴巴、身体和尾巴', detail: '从鼻子尖出发，画到头，绕过背和尾巴，再沿着肚子画回来，底下留两条腿。' },
    { d: zigzag(7, 53, 30, 3, 6), tip: '嘴巴里画一排小牙齿' },
    { d: circle(50, 41, 2), tip: '头上点上眼睛', fill: true },
    { d: circle(10, 50.5, 0.8), tip: '鼻尖点一个小鼻孔', fill: true },
    { d: join('M58 39 L61 34 L64 38.8', 'M65 38.7 L69 33.5 L73 39.7'), tip: '背上竖起两片小刺' },
    { d: join('M78 41 L82 36 L86 44', 'M87 45 L91 41 L94 48'), tip: '尾巴上也竖两片小刺' },
    { d: join('M31 74 V71', 'M34 74 V71', 'M63 74 V71', 'M66 74 V71'), tip: '脚上画几道脚趾线' },
    { d: wave(6, 86, 88, 3, 3), tip: '下面画一条小河' },
  ],
} satisfies Work;
