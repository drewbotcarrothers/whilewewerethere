import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { tripTypeIds } from './config';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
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
      /** Official YouTube upload time for VideoObject schema. Omit when unknown. */
      youtubeUploadDate: z.coerce.date().optional(),
      /** Optional video-specific description; the post description is used if this is omitted. */
      youtubeDescription: z.string().optional(),
      /** Optional ISO 8601 duration such as PT6M57S. */
      youtubeDuration: z
        .string()
        .regex(/^PT(?!$)(?:\d+H)?(?:\d+M)?(?:\d+S)?$/, 'Use ISO 8601 duration, for example PT6M57S')
        .optional(),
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
