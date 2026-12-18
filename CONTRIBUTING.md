# Cómo contribuir

Guía para empezar a trabajar en la web del Club IN NAE DO. Léela completa una vez; luego te sirve como referencia.

## 1. Antes de tocar código

1. Lee [`CLAUDE.md`](CLAUDE.md): las **reglas no negociables** (datos del club, menores, accesibilidad, rendimiento) aplican a personas y a agentes por igual.
2. Revisa [`docs/README.md`](docs/README.md) para saber dónde está cada decisión.
3. Pide acceso a GitHub (colaborador) y, si vas a revisar previews, al equipo de Vercel `brayan15p's projects`.

## 2. Preparar el entorno

Requisitos: Node 22 (`nvm use` lee `.nvmrc`), npm y Git. Docker solo para la regresión visual.

```bash
git clone https://github.com/Brayan15p/WEB-CLUB-IN-NAE-DO.git
cd WEB-CLUB-IN-NAE-DO
npm ci
npx playwright install chromium
cp .env.example .env   # opcional: nada es obligatorio en local
npm run dev            # http://localhost:4321
```

## 3. Ciclo de trabajo

Resumen de [`docs/engineering/GIT_WORKFLOW.md`](docs/engineering/GIT_WORKFLOW.md):

```
feat/* · fix/* · content/* · docs/* · chore/*  ──PR──▶  dev  ──PR release──▶  qa  ──PR──▶  main (producción)
hotfix/*  (sale de main) ──PR──▶ main, y luego back-merge a qa y dev
```

1. Parte siempre de `dev` actualizado:
   ```bash
   git switch dev && git pull
   git switch -c feat/nombre-corto
   ```
2. Commits pequeños con [Conventional Commits](https://www.conventionalcommits.org/es/v1.0.0/) en español: `feat: agrega página de eventos`.
3. Antes de abrir el PR, en local:
   ```bash
   npm run build   # tipos + build
   npm test        # accesibilidad, SEO, enlaces, interacción
   ```
4. Abre el PR **hacia `dev`** y llena la plantilla. Vercel deja un preview con URL propia.
5. Se fusiona con *squash* cuando la CI `Calidad` está en verde y hay revisión. La rama se borra.

Nunca hagas push directo a `dev`, `qa` ni `main`.

## 4. Qué revisa la CI

| Check | Qué valida | Si falla |
|---|---|---|
| `calidad` | `astro check`, build, Playwright (axe WCAG 2.2 AA, SEO, enlaces, móvil) y Lighthouse con presupuestos | Descarga el artefacto `reportes-calidad` del run (solo se sube cuando algo falla) |
| `visual` | Regresión visual contra capturas de referencia | Si el cambio visual es intencional: `npm run test:visual:actualizar` (Docker) y sube las capturas |
| `flujo-ramas` | Que los PR a `qa` y `main` vengan de la rama correcta | Cambia la rama destino |

## 5. Mapa del código

| Ruta | Contenido |
|---|---|
| `src/pages/` | Rutas del sitio (Astro, una carpeta por URL) |
| `src/components/` | Componentes; `home/` y `historia/` agrupan los de cada página |
| `src/layouts/` | Layout base: `<head>`, SEO, analítica |
| `src/data/` | **Datos del club** con `fuente` y `verificado`. No escribas datos institucionales en las páginas |
| `src/lib/` | Lógica pura y testeable (SEO, formulario, prototipos) |
| `src/styles/` | Tokens de diseño y estilos globales |
| `src/assets/` | Logo, fuentes recortadas y fotos (optimizadas por Astro) |
| `api/` | Única función de servidor: formulario de clase de prueba (Vercel + Resend) |
| `tests/` | Pruebas Playwright y capturas de referencia |
| `scripts/` | Generadores (fuentes, mapa) |
| `docs/` | Estrategia, diseño, ingeniería, investigación y SEO |

## 6. Reglas rápidas

- **Dato del club sin respaldo** → `TODO(club): …`, nunca un valor inventado.
- **Fotos con menores** → solo con consentimiento registrado (`src/data/fotos.ts`).
- **Dependencia nueva** → justifícala en el PR (licencia, mantenimiento, peso).
- **Secretos** → solo en Vercel. Nunca en el repo ni en `.env` comprometido.
- **Decisión de arquitectura** → anótala en `docs/engineering/TECHNICAL_ARCHITECTURE.md` o en `DECISIONES_CLUB.md`.

## 7. Reportar algo

Usa los formularios de **Issues**: *Error*, *Mejora o página nueva* o *Contenido o dato del club*.
