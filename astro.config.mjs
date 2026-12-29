// @ts-check
import { defineConfig } from 'astro/config';

// 部署在 Cloudflare 上，挂在 yunxiao.love/stroke-park/ 下
export default defineConfig({
  site: 'https://yunxiao.love',
  base: '/stroke-park',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
