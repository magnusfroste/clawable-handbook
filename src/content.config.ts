import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const builder = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/builder',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    icon: z.string().optional(),
  }),
});

const business = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/business',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    icon: z.string().optional(),
    appendix: z.boolean().optional(),
  }),
});

export const collections = { builder, business };
