# PI Arquitectos — Landing + Portafolio

Sitio estático con **Astro 7 + React**, minimalista (blancos, negros y grises fríos) y optimizado para SEO.

## Requisitos
- Node.js ≥ 22.23.4 (recomendado 24, ver `.nvmrc`) **o** solo Docker.

## Comandos (`make help`)
| Comando | Qué hace |
|---|---|
| `make install` | Instala dependencias |
| `make dev` | Desarrollo en http://localhost:4321 |
| `make build` | Build estático en `dist/` |
| `make up` / `make down` | Producción con Docker + Nginx en http://localhost:8088 (es) y /en |
| `make dev-docker` | Desarrollo con hot reload dentro de Docker |
| `make docker-run` | Construye y ejecuta la imagen suelta |

Variables: `SITE_URL` (dominio real, para canonical/sitemap/OG) y `PORT`.
Ej.: `make up SITE_URL=https://midominio.com PORT=9000`

## Idiomas (español / inglés)
- Español en `/`, inglés en `/en` (proyectos: `/proyectos/slug` y `/en/projects/slug`).
- Textos de la interfaz en `src/i18n/ui.ts`.
- Cada página enlaza a su versión en el otro idioma con `hreflang`.

## Subir un proyecto al portafolio
1. Copia las fotos en `src/assets/proyectos/` (JPG/PNG; Astro las convierte a WebP y genera tamaños responsive).
   Si son de baja resolución, escálalas con Upscayl (modelo *upscayl-standard-4x*) antes de copiarlas.
2. Crea **dos** archivos con el mismo nombre: `src/content/proyectos/es/mi-proyecto.md` y `src/content/proyectos/en/mi-proyecto.md`. El nombre es la URL.
3. Campos: `title`, `description` (≤170 caracteres, se usa en Google), `category` (Remodelación | Interiorismo | Mobiliario | Residencial | Comercial — siempre en español, se traduce sola), `location`, `year`, `area`, `cover`, `coverAlt`, `gallery`, `featured` (sale primero en el carrete), `order`, `draft`.
4. El texto bajo el `---` es la memoria del proyecto (Markdown).

## Accesibilidad y color
- Contraste WCAG AA en todos los textos; foco visible en azul acero; objetivos táctiles ≥ 44 px.
- Carrete con botón de pausa, teclado (← →), swipe, pausa al pasar el ratón y sin animación si el sistema pide menos movimiento.
- Paleta: blancos y grafitos (calma, orden) + azul acero `#2c4a66` (confianza). Respeta `prefers-contrast: more`.

## SEO incluido
- `<title>`, meta description, canonical, Open Graph y Twitter Cards por página
- JSON-LD: `ProfessionalService`/`ArchitecturalFirm`, `WebSite`, `CreativeWork` y `BreadcrumbList`
- `sitemap-index.xml` automático y `robots.txt`
- Imágenes optimizadas (WebP, `srcset`, `width/height` para evitar CLS), HTML semántico, accesible y casi sin JS (React solo hidrata el filtro y el formulario)

## Por personalizar
- Datos del estudio en `src/consts.ts` (email, teléfono, dirección, redes)
- `public/og-default.png` (imagen al compartir en redes, 1200×630)
- Las imágenes actuales son placeholders

## Despliegue en GitHub Pages
El workflow `.github/workflows/deploy.yml` compila y publica el sitio en cada push a `main`.
- Activación (una sola vez): en GitHub, *Settings → Pages → Build and deployment → Source: **GitHub Actions***.
- URL: `https://hectorsa2509.github.io/piarquitectos/` (el workflow pasa `BASE_PATH=/piarquitectos` automáticamente).
- Dominio propio: en *Settings → Pages → Custom domain* pon `www.piarquitectos.com.mx` y un CNAME en el DNS hacia `hectorsa2509.github.io`. El sitio pasa a vivir en `/` sin tocar código.
- Probar la build de Pages en local: `docker build --target build --build-arg BASE_PATH=/piarquitectos .`
