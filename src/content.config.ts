import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const track = z.object({
  /** "Name : detail" — the part before " : " is set in white. */
  title: z.string(),
  side: z.string().default('A'),
  tag: z.string().optional(),
  href: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    code: z.string(),
    order: z.number(),
    year: z.number(),
    status: z.string(),
    color: z.string(),
    stack: z.array(z.string()),
    summary: z.string(),
    url: z.string().url().optional(),
    repo: z.string().optional(),
    private: z.boolean().default(false),
    /** Each "format" is one pressing of the release: a sleeve plus a tracklist. */
    formats: z.array(
      z.object({
        medium: z.string(),
        /** Short code after the catalogue number, e.g. WEB → MW001-WEB. Defaults to the first word of medium. */
        sku: z.string().optional(),
        action: z.object({ label: z.string(), value: z.string(), href: z.string().optional() }),
        tracks: z.array(track),
      }),
    ),
    notes: z.array(z.object({ label: z.string(), text: z.string(), href: z.string().optional() })).default([]),
  }),
});

export const collections = { projects };
