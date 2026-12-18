import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    lastUpdated: z.string(),
    locale: z.enum(['en', 'zh']),
    docType: z.enum(['privacy', 'terms']),
  }),
});

export const collections = { legal };
