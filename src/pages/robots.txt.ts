// ============================================
// 搜索引擎抓取规则
// ============================================
import { BASE, abs } from '../lib/base';

export function GET() {
  // 「我的」是个人进度页，不需要被收录
  const txt = `User-agent: *\nAllow: /\nDisallow: ${BASE}/me/\n\nSitemap: ${abs('sitemap.xml')}\n`;
  return new Response(txt, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
