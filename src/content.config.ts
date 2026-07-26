import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    category: z.enum(['north-america', 'europe', 'luxury-trains']),
    heroImage: z.string(),
    heroAlt: z.string().default(''),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Scenic Railway Tours Editorial Team'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
