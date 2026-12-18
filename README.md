# Jaya Coffee · App (fase 1)

App web instalable (PWA) en español, francés e inglés: Guía Jaya, guías de preparación,
cuaderno de recetas y colección de cafés con escáner de bolsas.

**Coste fijo: 0 €/mes.** Supabase (plan gratuito) + GitHub Pages (gratis). La IA del escáner
se paga por uso (≈ 0,03 céntimos por foto) y está limitada a 20 fotos por usuario y día.

Sin configurar nada, la app funciona en **modo demo**: los datos se guardan en el propio móvil.

## Ponerla en marcha (una sola vez)

1. **Base de datos.** En [supabase.com](https://supabase.com) crea un proyecto gratuito.
   En *SQL Editor* ejecuta `supabase/schema.sql` y después `supabase/contenido_inicial.sql`.
2. **Acceso por email.** En *Authentication > URL Configuration* pon como *Site URL* la dirección
   de la app (la de GitHub Pages del paso 4).
3. **Escáner con IA.** En *Edge Functions > Deploy a new function > Via editor* crea la función
   `escanear-bolsa` y pega `supabase/functions/escanear-bolsa/index.ts`. En *Edge Functions > Secrets*
   añade `ANTHROPIC_API_KEY` (clave de [console.anthropic.com](https://console.anthropic.com); basta con recargar 5 $).
4. **Publicar.** En GitHub: *Settings > Pages > Source: GitHub Actions*. En *Settings > Secrets and variables >
   Actions > Variables* añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (Supabase > *Project Settings > API*).
   Cada cambio en `main` se publica solo.

## Gestionar el contenido

Desde el *Table Editor* de Supabase:
- **cafeterias**: añade un local y marca `sello = true` cuando cumpla los 12 criterios. Solo se muestran las que tienen sello.
- **guias_preparacion**: tutoriales. Los textos van en varios idiomas: `{"es": "…", "fr": "…", "en": "…"}`.

## Para desarrollar

```bash
npm install
npm run dev
```

Estructura: `src/pantallas` (pantallas), `src/lib/i18n.js` (textos e idiomas), `src/lib/db.js` (datos),
`src/data/contenido.js` (criterios, guías y cafeterías de ejemplo).

El mapa usa OpenStreetMap, gratuito para un uso moderado. Si la app crece mucho, conviene pasar a un
proveedor de mapas con plan gratuito (por ejemplo MapTiler).
