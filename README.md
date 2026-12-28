# FutbolExperto

Directorio de escuelas de futbol infantil en México: precios, edades y horarios para comparar.
Astro 6 estático, desplegado en Cloudflare.

- Datos: `src/content/escuelas.json`. El esquema en `src/content.config.ts` hace fallar el build si una escuela está mal capturada.
- Semilla: sondeo de Profeco (3 al 6 de marzo de 2026, 33 escuelas). Cuando confirmes datos con una escuela, pon `verificado: "AAAA-MM-DD"` y, si lo da, `whatsapp: "52XXXXXXXXXX"`.
- Un estado se indexa y entra al sitemap a partir de 5 escuelas (`MIN_INDEXABLE`).

```bash
npm install
npm run dev     # desarrollo
npm run build   # astro check + build
```
