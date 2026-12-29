// ============================================
// 站点地图
// ============================================
import { WORKS } from '../data';
import { CATEGORIES } from '../data/categories';
import { abs, workUrl } from '../lib/base';

export function GET() {
  const now = new Date().toISOString().slice(0, 10);
  const page = (path: string, pri: string, ch: string) =>
    `  <url><loc>${abs(path)}</loc><lastmod>${now}</lastmod><changefreq>${ch}</changefreq><priority>${pri}</priority></url>`;
  const lines = [
    page('', '1.0', 'daily'),
    page('all/', '0.9', 'daily'),
    ...CATEGORIES.map((c) => page(`${c.id}/`, '0.8', 'weekly')),
    page('learn/', '0.7', 'monthly'),
    page('quest/', '0.6', 'weekly'),
    page('guess/', '0.5', 'monthly'),
    page('about/', '0.3', 'yearly'),
    // 从易到难排，靠前的更值得先收录
    ...WORKS.map((w) => page(workUrl(w.id), w.difficulty <= 2 ? '0.7' : '0.6', 'monthly')),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${lines.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
