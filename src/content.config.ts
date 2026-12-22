import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  title: z.string(),
  seoTitle: z.string().optional(),
  description: z.string(),
  category: z.string(),
  cluster: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  intent: z.enum(['informational', 'commercial', 'comparative', 'transactional', 'navigational']).default('informational'),
  publishedAt: z.string(),
  updatedAt: z.string(),
  author: z.string().default('2027机场推荐编辑部'),
  dataSource: z.string().default('编辑整理与公开技术文档，品牌未公开参数已标注待核实'),
  answerFirst: z.string(),
  brandSlug: z.string().optional(),
  featured: z.boolean().default(false),
  faq: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
  relatedLinks: z
    .array(
      z.object({
        label: z.string(),
        href: z.string(),
      })
    )
    .default([]),
});

export const collections = {
  ranking: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ranking' }), schema: articleSchema }),
  reviews: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }), schema: articleSchema }),
  comparisons: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/comparisons' }), schema: articleSchema }),
  routes: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/routes' }), schema: articleSchema }),
  protocols: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/protocols' }), schema: articleSchema }),
  clients: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/clients' }), schema: articleSchema }),
  ai: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/ai' }), schema: articleSchema }),
  streaming: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/streaming' }), schema: articleSchema }),
  guides: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }), schema: articleSchema }),
  faq: defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/faq' }), schema: articleSchema }),
};
