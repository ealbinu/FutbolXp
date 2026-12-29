import datos from '../content/escuelas.json';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Escuela = CollectionEntry<'escuelas'>;

export const FUENTE = {
  nombre: 'Profeco, Revista del Consumidor (junio 2026)',
  url: 'https://revistadelconsumidor.profeco.gob.mx/media/revistas/sumario/sumario_brujula_de_compra_2026_6_slPhHuE1.pdf',
  detalle: 'Sondeo telefónico del 3 al 6 de marzo de 2026, para un niño o niña de 8 años principiante. Los precios pueden haber cambiado.',
};
// ponytail: thin pages hurt SEO; a state is indexed once it has this many schools.
export const MIN_INDEXABLE = 5;

export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const PREGUNTA = 'Pregunta en la escuela';

export const pesos = (n: number | null) =>
  n === null ? PREGUNTA : n === 0 ? 'Sin costo' : '$' + n.toLocaleString('es-MX', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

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

// Generic scenes (generated with Codex, no logos). They illustrate, they are not photos of the listed schools.
export const ESCENAS = [
  { src: 'entrenadora', alt: 'Entrenadora hablando con niñas en la cancha' },
  { src: 'portero', alt: 'Niño portero atajando un balón' },
  { src: 'equipo', alt: 'Niños chocando las manos al terminar el entrenamiento' },
  { src: 'pequenos', alt: 'Niños de 4 a 5 años jugando en una cancha techada' },
  { src: 'familias', alt: 'Familias viendo el entrenamiento desde la banda' },
  { src: 'balon', alt: 'Balón y conos sobre pasto sintético' },
  { src: 'tiro', alt: 'Niña pateando el balón en una cancha de pasto' },
  { src: 'calentamiento', alt: 'Niños estirando antes de entrenar con su entrenador' },
  { src: 'cancha-noche', alt: 'Cancha de pasto sintético iluminada de noche' },
  { src: 'agua', alt: 'Niños tomando agua en un descanso del entrenamiento' },
  { src: 'duelo', alt: 'Dos niños disputando el balón en una cancha de tierra' },
  { src: 'papa', alt: 'Papá amarrando los tacos de su hijo junto a la cancha' },
] as const;
// Round-robin in data order, so scenes spread evenly; unknown keys (states) fall back to a hash.
const orden = new Map(datos.map((e, i) => [e.id, i]));
export const escenaDe = (key: string) =>
  ESCENAS[(orden.get(key) ?? [...key].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)) % ESCENAS.length];
