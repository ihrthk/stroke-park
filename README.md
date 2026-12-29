# 简笔画 StrokePark（一笔画）

给 3-8 岁孩子和陪画家长的**免费简笔画教程站**：**172 个作品、1076 个步骤**，每个作品都能看逐笔描线动画、在屏幕上跟着描并自动打分、在线涂色、学写汉字、打印涂色卡。

- 线上地址：<https://yunxiao.love/stroke-park/>
- 免费、不用注册、不上传任何数据，进度只保存在本机浏览器
- 全部线稿原创，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hans) 开放

## 功能

| 玩法 | 说明 |
| --- | --- |
| 看着画 | 逐笔描线动画，可暂停、慢放、跳步、开辅助线、朗读步骤 |
| 跟着画 | 沿底稿描红或盲画，画完自动打分给星，漏画处标红点 |
| 涂一涂 | 点一下就填色，20 种蜡笔色，可保存图片 |
| 写一写 | 作品对应汉字的笔顺动画和跟写 |
| 打印 / 下载 | 分步卡片、空白涂色卡、线稿 SVG / PNG |
| 闯关 · 猜一猜 · 打卡 | 40 关闯关、10 题一轮的猜画游戏、等级经验和连续打卡 |

## 本地开发

```bash
npm install
npm run dev        # 开发服务器
npm run build      # 构建，产物在 dist/stroke-park/
npm run preview    # 本地预览构建结果：http://localhost:4321/stroke-park/
npm run check      # 校验全部作品数据 + 类型检查
```

## 加一个作品

一个作品就是一个文件：`src/data/works/<id>.ts`，放进去就会自动出现在网站上（列表、分类页、闯关、猜一猜、站点地图都是自动生成的）。

```ts
import { circle, line } from '../kit.ts';
import type { Work } from '../kit.ts';

export default {
  id: 'cat',
  name: '小猫',
  pinyin: 'xiǎo māo',
  en: 'Cat',
  category: 'animals',
  difficulty: 2,
  hanzi: '猫',
  desc: '圆脑袋、尖耳朵、六根胡须',
  steps: [
    { d: circle(50, 56, 28), tip: '画一个大圆当脑袋' },
    { d: line(6, 81, 94, 81), tip: '画一条虚线当马路', dash: true },
  ],
} satisfies Work;
```

完整的写法、画风要求和自检流程见 [docs/AUTHORING.md](docs/AUTHORING.md)。改完跑一下 `npm run check`，再用 `node scripts/sheet.mjs --ids=<id> --out sheets/x` 生成审图长图检查效果。

## 部署

站点挂在 `yunxiao.love/stroke-park/` 下，用 Cloudflare Workers 的静态资源托管，入口 Worker 只负责给静态文件设缓存头（见 `worker/index.js` 和 `wrangler.jsonc`）。

```bash
npx wrangler login
npm run deploy
```

## 目录

```
src/
  data/kit.ts          作品数据格式 + 画图辅助函数
  data/works/*.ts      172 个作品
  data/categories.ts   分类与难度
  lib/player.ts        描线动画播放器
  lib/trace.ts         跟着画：画板与打分
  lib/paint.ts         在线涂色
  pages/               首页、作品页、分类页、闯关、猜一猜、我的……
scripts/
  validate.mjs         校验作品数据
  sheet.mjs            生成审图长图
  assets.mjs           生成图标和分享图
  postbuild.mjs        构建后把站点放进 dist/stroke-park/
```

## 许可

- 代码与线稿：CC BY 4.0（转载、修改、教学使用请注明「来自 一笔画 Stroke Park」）
- 汉字笔顺数据：[Make Me a Hanzi](https://github.com/skishore/makemeahanzi)（Arphic Public License）
- 用到的开源库：[Astro](https://astro.build)、[hanzi-writer](https://github.com/chanind/hanzi-writer)、[perfect-freehand](https://github.com/steveruizok/perfect-freehand)
