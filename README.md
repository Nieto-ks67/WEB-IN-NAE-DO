# IN NAE DO: Camino de la perseverancia

Web del **Club IN NAE DO**, club de Taekwondo, Hapkido y defensa personal en Bogotá.

[![Calidad](https://github.com/Brayan15p/WEB-CLUB-IN-NAE-DO/actions/workflows/ci.yml/badge.svg?branch=dev)](https://github.com/Brayan15p/WEB-CLUB-IN-NAE-DO/actions/workflows/ci.yml)

**Stack:** Astro 7 (sitio estático) · TypeScript · una función en Vercel para el formulario · Playwright + axe + Lighthouse CI.

## Empezar

```bash
nvm use        # Node 22
npm ci
npm run dev    # http://localhost:4321
```

¿Vas a contribuir? Lee **[`CONTRIBUTING.md`](CONTRIBUTING.md)**.

## Comandos

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor local con recarga |
| `npm run build` | Comprobación de tipos y build estático en `dist/` |
| `npm run preview` | Sirve `dist/` |
| `npm test` | Pruebas Playwright sobre el build (accesibilidad, SEO, enlaces, móvil) |
| `npm run test:visual` | Regresión visual en Docker (imagen oficial de Playwright) |

## Ambientes

| Rama | Ambiente | Vercel |
|---|---|---|
| `main` | Producción | Producción |
| `qa` | Validación con el club | Preview estable |
| `dev` | Integración (rama por defecto) | Preview estable |

Todo entra por PR: `feat/*` → `dev` → `qa` → `main`. Detalle en [`docs/engineering/GIT_WORKFLOW.md`](docs/engineering/GIT_WORKFLOW.md).

## Estructura

```
api/            función de Vercel: formulario de clase de prueba
src/pages/      rutas del sitio
src/components/ componentes (home/, historia/)
src/data/       datos del club con fuente y verificación
src/lib/        lógica pura (SEO, formulario, prototipos)
src/styles/     tokens y estilos globales
tests/          Playwright y capturas de referencia
docs/           estrategia, diseño, ingeniería, investigación, SEO
```

## Documentación

- Reglas del proyecto (personas y agentes): [`CLAUDE.md`](CLAUDE.md)
- Índice de documentos: [`docs/README.md`](docs/README.md)
- Fuente de verdad: [`docs/IN_NAE_DO_MASTER_WEB_GUIDE.md`](docs/IN_NAE_DO_MASTER_WEB_GUIDE.md)
- Cambios por versión: [`CHANGELOG.md`](CHANGELOG.md)
