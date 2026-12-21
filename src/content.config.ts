import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada proyecto del portafolio es un archivo .md en src/content/proyectos.
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().max(170, 'La descripción SEO debe tener 170 caracteres o menos'),
      category: z.enum(['Remodelación', 'Interiorismo', 'Mobiliario', 'Residencial', 'Comercial']),
      location: z.string(),
      year: z.number().int(),
      area: z.string().optional(),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

export const collections = { proyectos };
