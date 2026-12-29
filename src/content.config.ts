import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';

// The build fails if a school is malformed: this schema is the data check.
const peso = z.number().nonnegative();

export const collections = {
  escuelas: defineCollection({
    loader: file('src/content/escuelas.json'),
    schema: z.object({
      nombre: z.string().min(3),
      estado: z.string(),
      municipio: z.string(),
      edades: z.string().nullable(),
      inscripcion: peso.nullable(), // 0 = sin costo, null = no lo dijeron
      mensualidad: peso.nullable(),
      uniforme: z.string().nullable(),
      futbol: z.string().nullable(),
      direccion: z.string().nullable(),
      telefono: z.string().regex(/^[\d ]{9,15}$/).nullable(),
      whatsapp: z.string().regex(/^52\d{10}$/).optional(), // solo si la escuela lo confirma
      horario: z.string().nullable(),
      web: z.url().optional(),
      // Where this school's data comes from; without it, the Profeco survey (FUENTE) is the source.
      fuente: z.object({ nombre: z.string(), url: z.url(), fecha: z.string() }).optional(),
      nota: z.string().optional(),
      verificado: z.iso.date().optional(), // fecha en que NOSOTROS lo confirmamos
    }).refine((e) => e.telefono || e.whatsapp || e.web, { message: 'Cada escuela necesita teléfono, WhatsApp o web' }),
  }),
};
