import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
  }),
  schema: z.object({
    title: z.string(),
    translationKey: z.string(),
    locale: z.enum(['pl', 'en']),
    routeSlug: z.string(),
    order: z.number().int().positive(),
    featured: z.boolean().default(true),
    summary: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.string(),
    statusKind: z.enum(['production', 'completed', 'in-progress']),
    stack: z.array(z.string()).min(1),
    diagram: z.enum(['lightcandle', 'workai', 'wine-tasting']),
    diagramCaption: z.string(),
    liveUrl: z.string().url().nullable().default(null),
    githubUrl: z.string().url().nullable().default(null),
    codeVisibility: z.enum([
      'public',
      'private-commercial',
      'private-internship',
      'private-thesis',
    ]),
    seoDescription: z.string(),
  }),
});

export const collections = {
  projects,
};