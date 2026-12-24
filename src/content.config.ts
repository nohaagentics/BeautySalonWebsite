import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const serviceText = z.object({
  name: z.string(),
  text: z.string(),
  /** Used on the treatment page where the full name would repeat the page title. */
  pageName: z.string().optional(),
  pageText: z.string().optional(),
});

/** The one price list. Every price and duration on the site comes from here. */
const services = defineCollection({
  loader: file('src/content/services.json', {
    // Collections come back sorted by id, so remember the order of the file.
    parser: (text) =>
      JSON.parse(text).map((service: Record<string, unknown>, order: number) => ({ ...service, order })),
  }),
  schema: z.object({
    order: z.number(),
    category: z.enum(['face', 'brows', 'hair']),
    treatment: reference('treatments'),
    /** null while the studio has not confirmed a duration. */
    minutes: z.number().int().positive().nullable(),
    price: z.object({ from: z.number().positive(), to: z.number().positive().optional() }),
    de: serviceText,
    en: serviceText,
  }),
});

const treatmentText = z.object({
  slug: z.string(),
  /** Page heading. May hold soft hyphens for long German words. */
  title: z.string(),
  short: z.string(),
  photoAlt: z.string(),
  lead: z.string(),
  steps: z.array(z.object({ title: z.string(), text: z.string() })),
  goodFor: z.array(z.string()),
  tellBefore: z.array(z.string()),
  aftercare: z.array(z.string()),
  faq: z.array(z.object({ question: z.string(), answer: z.string() })),
});

const treatments = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/treatments' }),
  schema: z.object({
    order: z.number(),
    /** true once the studio has checked the steps, warnings and aftercare. */
    adviceChecked: z.boolean(),
    photo: z.enum(['clay', 'eyes', 'facial', 'rf', 'thread']),
    photoPosition: z.string(),
    services: z.array(reference('services')),
    de: treatmentText,
    en: treatmentText,
  }),
});

export const collections = { services, treatments };
