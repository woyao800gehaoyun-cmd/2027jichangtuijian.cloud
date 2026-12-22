import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

const clusterList = [
  { name: 'ranking', prefix: '/ranking/' },
  { name: 'reviews', prefix: '/reviews/' },
  { name: 'comparisons', prefix: '/comparisons/' },
  { name: 'routes', prefix: '/routes/' },
  { name: 'protocols', prefix: '/protocols/' },
  { name: 'clients', prefix: '/clients/' },
  { name: 'ai', prefix: '/ai/' },
  { name: 'streaming', prefix: '/streaming/' },
  { name: 'guides', prefix: '/guides/' },
  { name: 'faq', prefix: '/faq/' },
] as const;

export async function GET(context: APIContext) {
  const items = (
    await Promise.all(
      clusterList.map(async (c) => {
        const entries = await getCollection(c.name);
        return entries.map((e) => ({
          title: e.data.title,
          description: e.data.description,
          pubDate: new Date(e.data.publishedAt),
          link: `${c.prefix}${e.id}/`,
        }));
      })
    )
  )
    .flat()
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: '2027机场推荐｜AIRPORT INDEX 2027',
    description: '2027年度机场排行榜、品牌深度测评、套餐价格、线路技术、客户端教程与AI网络指南。',
    site: context.site ?? 'https://2027jichangtuijian.cloud',
    items,
    customData: '<language>zh-cn</language>',
  });
}
