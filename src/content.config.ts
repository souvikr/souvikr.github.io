import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content collections. Each Markdown file in the folder becomes a page.
 * Files starting with "_" are ignored, so they are safe to use as templates.
 * The schema below is checked on every build: a typo in a field name or a
 * missing required field fails the build with a clear message.
 */

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** One or two sentences shown on cards and in search results. */
    summary: z.string(),
    kind: z.enum(['Case study', 'Open source', 'Course', 'Research']),
    /** Where the work happened, e.g. "Standard Chartered". */
    context: z.string().optional(),
    /** Free text, e.g. "2024 – now". */
    period: z.string(),
    /** Used for ordering, newest first. */
    date: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    repo: z.url().optional(),
    link: z.object({ label: z.string(), href: z.url() }).optional(),
    /** Featured projects appear on the homepage. Lower `order` comes first. */
    featured: z.boolean().default(false),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const writing = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    /** Set to link out (e.g. to a LinkedIn post) instead of rendering the body. */
    external: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, writing };
