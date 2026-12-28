import { getCollection, type CollectionEntry } from 'astro:content';

export type Escuela = CollectionEntry<'escuelas'>;

export const CONTACTO = 'hola@futbolexperto.com';
export const FUENTE = {
  nombre: 'Profeco, Revista del Consumidor (junio 2026)',
  url: 'https://revistadelconsumidor.profeco.gob.mx/media/revistas/sumario/sumario_brujula_de_compra_2026_6_slPhHuE1.pdf',
  detalle: 'Sondeo telefónico del 3 al 6 de marzo de 2026, para un niño o niña de 8 años principiante. Los precios pueden haber cambiado.',
};
// ponytail: thin pages hurt SEO; a state is indexed once it has this many schools.
export const MIN_INDEXABLE = 5;

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const pesos = (n: number | null) =>
  n === null ? 'No lo dijeron' : n === 0 ? 'Sin costo' : '$' + n.toLocaleString('es-MX', { maximumFractionDigits: 2 });

export async function porEstado() {
  const escuelas = await getCollection('escuelas');
  const mapa = new Map<string, Escuela[]>();
  for (const e of escuelas) mapa.set(e.data.estado, [...(mapa.get(e.data.estado) ?? []), e]);
  return [...mapa]
    .map(([estado, lista]) => ({
      estado,
      slug: slug(estado),
      escuelas: lista.sort((a, b) => (a.data.mensualidad ?? Infinity) - (b.data.mensualidad ?? Infinity)),
    }))
    .sort((a, b) => a.estado.localeCompare(b.estado, 'es'));
}
