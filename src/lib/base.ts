// ============================================
// 网址工具：站点部署在子路径下，所有链接都要经过这里
// ============================================

/** 形如 '/stroke-park'，部署在根路径时是空字符串 */
export const BASE: string = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');
/** 形如 'https://yunxiao.love' */
export const ORIGIN: string = new URL(import.meta.env.SITE ?? 'https://yunxiao.love').origin;
export const SITE_NAME = '一笔画';
/** 网页标题结尾统一用英文名 */
export const TITLE_SUFFIX = 'Stroke Park';
export const SITE_EN = 'Stroke Park';
export const TAGLINE = '一笔一笔，把喜欢的东西画出来';

/** 站内相对地址 → 带子路径的地址。url('how/cat/') → '/stroke-park/how/cat/' */
export const url = (path = '') => BASE + (path ? (path.startsWith('/') ? path : '/' + path) : path || '/');

/** 站内相对地址 → 完整地址 */
export const abs = (path = '') => ORIGIN + (url(path) || '/');

export const workUrl = (id: string) => `how/${id}/`;
export const artUrl = (id: string, n: number) => `art/${id}/${n}.svg`;
export const categoryUrl = (id: string) => `${id}/`;

/** 大约需要几分钟：每步约 25 秒，向上取整，最少 1 分钟 */
export const minutesOf = (steps: number) => Math.max(1, Math.round((steps * 25) / 60));
