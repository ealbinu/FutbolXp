import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';

// Keep noindex state pages (fewer than MIN_INDEXABLE schools, see src/lib/escuelas.ts) out of the sitemap.
const MIN_INDEXABLE = 5;
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cuenta = {};
for (const e of JSON.parse(readFileSync('src/content/escuelas.json', 'utf8'))) cuenta[slug(e.estado)] = (cuenta[slug(e.estado)] ?? 0) + 1;
const delgada = (page) => {
  const m = page.match(/\/escuelas-de-futbol\/([^/]+)\/?$/);
  return m && cuenta[m[1]] < MIN_INDEXABLE;
};

export default defineConfig({
  site: 'https://futbolexperto.com',
  integrations: [sitemap({ filter: (page) => !delgada(page) })],
  adapter: cloudflare({ imageService: 'passthrough', sessions: false }),
  // Old news portal sections. ponytail: detail pages (/noticia/*, /jugador/*) just 404 and drop out of Google.
  redirects: {
    '/noticias': '/',
    '/analista': '/',
    '/jugadores': '/',
    '/tu-11': '/',
  },
});
