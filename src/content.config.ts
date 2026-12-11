import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    group: z.enum(['research', 'robotics', 'vision', 'electronics', 'software']),
    date: z.string(),
    when: z.string(),
    summary: z.string(),
    tech: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })),
    image: image().optional(),
    alt: z.string().optional(),
    video: z.string().optional(),
    role: z.string().optional(),
    featured: z.boolean().default(false),
    find: z.string().default(''),
    fit: z.enum(['cover', 'contain']).default('cover'),
  }),
});

export const collections = { projects };
