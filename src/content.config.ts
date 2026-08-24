import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const shared = z.object({
  title: z.string(), slug: z.string(), description: z.string(),
  seoTitle: z.string(), seoDescription: z.string(), status: z.enum(['draft','published']),
});

const articles = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }), schema: shared.extend({
  excerpt:z.string(),
  publishedDate:z.coerce.date(),
  updatedDate:z.coerce.date(),
  author:z.string(),
  reviewer:z.string().optional(),
  reviewerCredentials:z.string().optional(),
  lastReviewedDate:z.coerce.date().optional(),
  nextReviewTarget:z.coerce.date().optional(),
  sourceReviewDate:z.coerce.date(),
  reviewStatus:z.enum(['draft','source_checked','clinical_review_needed','clinically_reviewed','approved','published','review_due']),
  approvalStatus:z.enum(['editorial_review','editorial_approved','clinical_approval_pending','approved']),
  topicCluster:z.string(),
  intent:z.string(),
  references:z.array(z.object({title:z.string(),url:z.url()})),
}) });
const services = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }), schema: shared });
const conditions = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/conditions' }), schema: shared });
const locations = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/locations' }), schema: shared.extend({ verifiedServiceArea:z.boolean() }) });
const physicianSpecialties = defineCollection({ loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/physician-specialties' }), schema: shared });

export const collections = { articles, services, conditions, locations, 'physician-specialties': physicianSpecialties };
