// ============================================
// 简笔画 Stroke Park 的入口 Worker
// 静态文件由 Cloudflare 直接发，这里只做一件事：
// 给带指纹的脚本和步骤图设上长期缓存，让回头客秒开
// ============================================

const BASE = '/stroke-park';
const RULES = [
  [`${BASE}/_astro/`, 'public, max-age=31536000, immutable'],
  [`${BASE}/art/`, 'public, max-age=31536000, immutable'],
  [`${BASE}/hanzi/`, 'public, max-age=604800'],
  [`${BASE}/og/`, 'public, max-age=604800'],
  [`${BASE}/icons/`, 'public, max-age=604800'],
];

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (res.status >= 400) return res;
    const path = new URL(request.url).pathname;
    const rule = RULES.find(([prefix]) => path.startsWith(prefix));
    if (!rule) return res;
    const headers = new Headers(res.headers);
    headers.set('Cache-Control', rule[1]);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
  },
};
