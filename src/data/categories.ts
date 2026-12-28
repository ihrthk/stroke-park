// ============================================
// 分类定义
// ============================================

import type { CategoryId, Difficulty } from './kit';

export interface Category {
  id: CategoryId;
  name: string;
  /** 短名，用在筛选按钮上 */
  short: string;
  /** 分类主题色 */
  color: string;
  emoji: string;
  /** SEO 标题用：xx 简笔画 */
  seo: string;
  intro: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'animals',
    name: '动物',
    short: '动物',
    color: '#ff8fab',
    emoji: '🐰',
    seo: '动物简笔画',
    intro: '小猫、小狗、恐龙、鲸鱼……先画一个大圆当脑袋，再加上耳朵和尾巴，一只小动物就出来了。',
  },
  {
    id: 'fruit',
    name: '水果蔬菜',
    short: '果蔬',
    color: '#6bcb77',
    emoji: '🍎',
    seo: '水果蔬菜简笔画',
    intro: '苹果、西瓜、胡萝卜、蘑菇。形状简单、颜色鲜亮，最适合作为第一笔。',
  },
  {
    id: 'food',
    name: '食物点心',
    short: '食物',
    color: '#ffb84d',
    emoji: '🍰',
    seo: '食物简笔画',
    intro: '冰淇淋、汉堡、蛋糕、饺子。画完还能顺手编一个小故事。',
  },
  {
    id: 'transport',
    name: '交通工具',
    short: '交通',
    color: '#4d9de0',
    emoji: '🚗',
    seo: '交通工具简笔画',
    intro: '汽车、火车、飞机、火箭。用长方形和圆形拼一拼就成型。',
  },
  {
    id: 'nature',
    name: '自然植物',
    short: '自然',
    color: '#2ec4b6',
    emoji: '🌈',
    seo: '自然植物简笔画',
    intro: '太阳、月亮、彩虹、大树、小花。手抄报和日记里最常用的素材。',
  },
  {
    id: 'people',
    name: '人物角色',
    short: '人物',
    color: '#8b6cf6',
    emoji: '🧑‍🎨',
    seo: '人物简笔画',
    intro: '爸爸、妈妈、小丑、宇航员、小女巫。火柴人升级版，表情是关键。',
  },
  {
    id: 'things',
    name: '生活用品',
    short: '物品',
    color: '#f08a5d',
    emoji: '🏠',
    seo: '生活用品简笔画',
    intro: '房子、雨伞、书包、台灯。身边的东西，画出来最有成就感。',
  },
  {
    id: 'festival',
    name: '节日',
    short: '节日',
    color: '#ff6b4a',
    emoji: '🎉',
    seo: '节日简笔画',
    intro: '灯笼、月饼、圣诞树、生日蛋糕。过节前画一张，送人或贴在墙上。',
  },
  {
    id: 'basics',
    name: '基础练习',
    short: '基础',
    color: '#9aa3b2',
    emoji: '✏️',
    seo: '画画基础练习',
    intro: '直线、波浪、圆形、螺旋。手稳了，画什么都好看了。',
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export const DIFFICULTY: Record<Difficulty, { label: string; stars: string; guide: string }> = {
  1: { label: '启蒙', stars: '★', guide: '3-5 步，第一次拿笔也能画' },
  2: { label: '入门', stars: '★★', guide: '5-6 步，画过几张就可以试试' },
  3: { label: '进阶', stars: '★★★', guide: '6-8 步，要细心一点' },
  4: { label: '挑战', stars: '★★★★', guide: '8-11 步，慢慢画不着急' },
  5: { label: '大师', stars: '★★★★★', guide: '12 步以上，画完可以裱起来' },
};
