// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { historiaPublicada } from './src/lib/historia.ts';

// ¿Hay piezas publicadas en DO JANG? Si no, su portada lleva noindex y sale del sitemap.
const dir = './src/content/do-jang';
const hayPublicadas = readdirSync(dir).some(
  (f) => f.endsWith('.md') && /^borrador:\s*false\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8')),
);

// Dominio actual del club. Se conserva en la migración (TECHNICAL_ARCHITECTURE §10).
export default defineConfig({
  site: 'https://innaedo.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Páginas con noindex mientras les faltan datos del club (BUILD_PLAN paso 6).
      filter: (page) =>
        !page.includes('/horarios-y-precios/') &&
        !page.includes('/clase-de-prueba/recibido/') &&
        !page.includes('/clase-de-prueba/no-enviado/') &&
        // Prueba de árbol con usuarios: solo en vistas previas, nunca indexable (PRUEBAS_CON_USUARIOS §3b).
        !page.includes('/prueba-de-uso/') &&
        // /historia/ entra solo publicada; en revisión lleva noindex (src/lib/historia.ts).
        (historiaPublicada || !page.includes('/historia/')) &&
        (hayPublicadas || !page.endsWith('/do-jang/')),
    }),
  ],
  build: {
    // HTML-first: CSS crítico en línea cuando es pequeño.
    inlineStylesheets: 'auto',
  },
  vite: {
    // Umbral de "pequeño" para el CSS en línea: 8 KB sin comprimir. Así el CSS propio de una página (p. ej. el del
    // formulario, 6 KB) va dentro del HTML y no cuesta una petición que bloquea el primer pintado. El CSS común
    // (BaseLayout) es más grande y sigue en su archivo, en caché entre páginas.
    build: { assetsInlineLimit: 8192 },
  },
  // Política de seguridad de contenido (QUALITY_CHECKLIST F, #96 de la checklist de Fase 0).
  // Astro calcula el hash de cada script y estilo que emite y los pone en un <meta>; nada más se ejecuta.
  // - Todo es del propio dominio: fuentes autoalojadas, imágenes optimizadas en el build y la medición
  //   de Vercel (que vive en /_vercel/… del mismo dominio). No hay terceros.
  // - Los atributos style="--i:2" (variables de las animaciones) necesitan 'unsafe-inline' solo en
  //   style-src-attr: un atributo style no puede ejecutar código, y los <style> siguen con hash.
  // - frame-ancestors no funciona en <meta>: esa protección va por cabecera (X-Frame-Options en vercel.json).
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "manifest-src 'self'",
        "form-action 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "frame-src 'none'",
        'upgrade-insecure-requests',
      ],
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});
