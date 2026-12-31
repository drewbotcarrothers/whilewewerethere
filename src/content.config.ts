import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { tripTypeIds } from './config';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Optional concise <title> override (<=60 chars) for higher SERP CTR while keeping a rich H1. */
      seoTitle: z.string().optional(),
      description: z.string(),
      date: z.coerce.date(),
      /** Optional last-updated date for dateModified JSON-LD, article:modified_time, and sitemap lastmod. */
      updated: z.coerce.date().optional(),
      heroImage: image(),
      heroAlt: z.string(),
      destination: z.string(),
      region: z.string(),
      tripType: z.enum(tripTypeIds).default('family-trip'),
      tags: z.array(z.string()).default([]),
      youtubeId: z
        .string()
        .regex(/^[A-Za-z0-9_-]{11}$/, 'YouTube ids are 11 characters')
        .optional(),
      /** Set true when the linked YouTube video is a vertical Short. */
      youtubeIsShort: z.boolean().default(false),
      draft: z.boolean().default(false),
      sample: z.boolean().default(false),
      /** In-body photos match the featured image width; text stays in the measure. */
      heroWidthPhotos: z.boolean().default(false),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
          }),
        )
        .optional(),
    }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      price: z.string(),
      buyUrl: z.string().url().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      affiliate: z.boolean().default(false),
      draft: z.boolean().default(false),
      sample: z.boolean().default(false),
    }),
});

export const collections = { blog, products };
