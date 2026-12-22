# 2027机场推荐｜AIRPORT INDEX 2027 (`2027jichangtuijian.cloud`)

基于 **Astro 5 + TypeScript + Content Collections + Pagefind** 构建的 2027 年度机场推荐旗舰门户与品牌数据库。

## 核心架构

- **独立 Site DNA**：年度数据年鉴（Almanac）视觉体系，勃艮第红 `#682E3D` / 香槟金 `#B49A68` / 暖纸白 `#F2EDE3` 配色，原创几何 SVG 品牌标识。
- **动态品牌数据库**：`src/data/brands/index.ts`，不写死品牌数量，支持随时新增、编辑或下线品牌；未获取原始官方价目、推广链接、优惠码原文或实测指标的字段严格标注“待核实”。
- **动态套餐与 8 折优惠引擎**：`src/data/packages/index.ts` 与 `src/data/coupons/index.ts`，已确认规则：普通月付/年付享 8 折（`原价 × 0.8`，年付可折上折），年付小包不参与优惠码活动（维持原价）。
- **全量关键词数据库**：`src/data/keywords.ts`，覆盖年度词、核心词、稳定性、商业词、线路、IP、协议、五端客户端、AI、流媒体与新手故障排查，无归属冲突。
- **10 大内容专题集群**：`ranking`、`reviews`、`comparisons`、`routes`、`protocols`、`clients`、`ai`、`streaming`、`guides`、`faq`。
- **站内全文检索**：构建时自动生成 Pagefind 中文索引（`dist/pagefind/`）。
- **SEO 与结构化数据**：唯一 Title/Description/H1、Canonical、Open Graph、XML Sitemap、RSS、Robots.txt、IndexNow 脚本，以及 Organization / WebSite / Article / BreadcrumbList / ItemList / FAQPage JSON-LD。

## 本地开发与构建

```bash
# 安装依赖（推荐 Node.js 22+）
npm install

# 启动本地开发服务器
npm run dev

# 生产构建（Astro 静态输出 + Pagefind 索引）
npm run build

# 运行全套自动化验收（品牌、关键词、内容、内链、SEO）
npm run audit:all
```

## 更新品牌与套餐数据

1. 编辑 `src/data/brands/index.ts`：填入已核实的 `affiliateUrl`、`couponCode`、`startingPriceCny`、`startingPriceLabel` 并将 `verificationStatus` 改为 `'verified'`。
2. 编辑 `src/data/packages/index.ts`：填入具体 `originalPrice` 与 `trafficGb`，系统将自动按 8 折公式（年付小包除外）计算折后价与每 GB 参考成本。
3. 运行 `npm run build && npm run audit:all` 验收无误后提交。

## GitHub Actions + Cloudflare Pages 自动部署

- **生产分支**：`main`
- **构建命令**：`npm run build`
- **输出目录**：`dist`
- **Node.js 版本**：`22`
- 在 GitHub 仓库 `Settings -> Secrets and variables -> Actions` 配置：
  - `CLOUDFLARE_API_TOKEN`
  - `CLOUDFLARE_ACCOUNT_ID`
  - `CLOUDFLARE_PROJECT_NAME`（如 `2027jichangtuijian-cloud`）
- 切勿提交 `.env`、真实密钥或 `node_modules/`。

## IndexNow 配置（Bing / Yandex 实时推送）

1. 生成 32 位十六进制密钥，在 `public/<INDEXNOW_KEY>.txt` 中写入相同密钥文本。
2. 部署上线后执行：
   ```bash
   INDEXNOW_KEY=你的密钥 npm run indexnow
   ```
