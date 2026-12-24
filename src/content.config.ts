import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** A short text in every language of the site. French can be added at any time. */
const words = z.object({ en: z.string(), pt: z.string(), fr: z.string().optional() });

const story = z.object({
  /** What search engines and link previews show. Results cut off anything longer. */
  search: z.object({ title: z.string().max(46), description: z.string().min(70).max(158) }),
  /** One sentence. Shown on the home page and under the name. */
  line: z.string(),
  /** What the project is for */
  intro: z.string(),
  /** Decisions worth reading about. `shots` are ids from the list of screenshots; `big` gives them the full width. */
  sections: z.array(z.object({ title: z.string(), text: z.string(), shots: z.array(z.string()).default([]), big: z.boolean().default(false) })),
  /** What Renan learned, in his own words. The section appears once this is filled in. */
  learned: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      group: z.enum(['canada', 'leisure', 'children', 'health']),
      status: z.enum(['live', 'beta', 'stores', 'testing', 'rebuilding', 'pilot']),
      /** A sentence of its own next to the status, for example who can sign up */
      statusNote: words.optional(),
      platform: words,
      /** For search engines: what schema.org and app stores would call it */
      type: z.enum(['MobileApplication', 'WebApplication', 'VideoGame']),
      category: z.string(),
      /** The phones it runs on, for apps: iOS, Android */
      os: z.string().optional(),
      /** A game that opens in the browser */
      browser: z.boolean().default(false),
      /** Only if the text says so */
      free: z.boolean().default(false),
      built: z.array(z.string()),
      url: z.url().optional(),
      code: z.url().optional(),
      demo: z.url().optional(),
      /** Set to false for screens without invented people or prices */
      sampleData: z.boolean().default(true),
      cover: z.string(),
      shots: z.array(z.object({ id: z.string(), src: image(), kind: z.enum(['page', 'phone']), alt: words })),
      text: z.object({ en: story, pt: story, fr: story.optional() }),
    }),
});

/** Writing. One folder per language: src/content/notes/en/my-post.md */
const notes = defineCollection({
  loader: glob({ pattern: '{en,pt,fr}/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
