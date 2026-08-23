import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const shared = z.object({
  title: z.string(), slug: z.string(), description: z.string(),
  seoTitle: z.string(), seoDescription: z.string(), status: z.enum(['draft','published']),
});

const articles = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }), schema: shared.extend({ excerpt:z.string(), publishedDate:z.coerce.date(), updatedDate:z.coerce.date(), author:z.string(), reviewer:z.string().optional(), topicCluster:z.string(), intent:z.string(), references:z.array(z.object({title:z.string(),url:z.url()})) }) });
const services = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }), schema: shared });
const conditions = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/conditions' }), schema: shared });
const locations = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }), schema: shared.extend({ verifiedServiceArea:z.boolean() }) });
const physicianSpecialties = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/physician-specialties' }), schema: shared });

export const collections = { articles, services, conditions, locations, 'physician-specialties': physicianSpecialties };
