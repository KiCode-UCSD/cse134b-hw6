import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const photoCollection = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}', base: './src/content/photo-essays/',
    generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    summary: z.string(),
  }),
});

export const collections = {
  photoEssays: photoCollection,
};