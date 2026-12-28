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
      edades: z.string(),
      inscripcion: peso.nullable(), // 0 = sin costo, null = no lo dijeron
      mensualidad: peso.nullable(),
      uniforme: z.string().nullable(),
      futbol: z.string().nullable(),
      direccion: z.string(),
      telefono: z.string().regex(/^[\d ]{9,15}$/),
      whatsapp: z.string().regex(/^52\d{10}$/).optional(), // solo si la escuela lo confirma
      horario: z.string(),
      nota: z.string().optional(),
      verificado: z.iso.date().optional(), // fecha en que NOSOTROS lo confirmamos
    }),
  }),
};
