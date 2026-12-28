import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const referenceSchema = z.object({
  id: z.string(),
  title: z.string(),
  url: z.url().optional(),
  kind: z.enum(['repository', 'paper', 'documentation', 'other']).default('other'),
  note: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['planned', 'in-progress', 'completed', 'archived']).nullish(),
    dates: z.string().optional(),
    role: z.string().optional(),
    contributions: z.array(z.string()).default([]),
    technologies: z.array(z.string()).default([]),
    repositoryUrl: z.url().optional(),
    demoUrl: z.url().optional(),
    image: z
      .object({
        src: z.string(),
        alt: z.string(),
        caption: z.string().optional(),
        attribution: z.string().optional(),
      })
      .optional(),
    references: z.array(referenceSchema).default([]),
    draft: z.boolean().default(true),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    updatedDate: z.coerce.date(),
    mediumUrl: z.url().optional(),
    references: z.array(referenceSchema).default([]),
    draft: z.boolean().default(true),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string(),
    year: z.number().int(),
    doiOrUrl: z.string().optional(),
    publicationStatus: z.enum(['published', 'accepted', 'preprint', 'under-review']),
    draft: z.boolean().default(true),
  }),
});

const moments = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/moments' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    location: z.string().optional(),
    image: z
      .object({
        src: z.string(),
        alt: z.string(),
      })
      .optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        })
      )
      .default([]),
    draft: z.boolean().default(true),
  }),
});

export const collections = { projects, articles, publications, moments };
