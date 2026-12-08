# Leonida Files · Portal de fans de GTA VI

Web estática (HTML5 + CSS3 + JavaScript, sin dependencias ni compilación) lista para publicarse gratis en **GitHub Pages**.

> Proyecto de fans, no oficial. Sin afiliación con Rockstar Games ni Take-Two Interactive. Todas las ilustraciones son originales y se generan con código; no se usa ninguna imagen, vídeo ni audio del juego.

## Publicar en GitHub Pages (5 minutos)

1. Crea un repositorio nuevo en GitHub llamado exactamente `gtavifanszone.github.io` (tu usuario + `.github.io`).
2. Sube **el contenido de esta carpeta** a la raíz del repositorio (arrastrando los archivos en la web de GitHub, o con `git`).
3. Ve a **Settings → Pages**. En *Build and deployment* elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Guarda.
4. En uno o dos minutos la web estará en `https://gtavifanszone.github.io/`.

### URLs ya configuradas

Las URLs de `index.html`, `robots.txt` y `sitemap.xml` ya apuntan a `https://gtavifanszone.github.io/`. Si algún día cambias de cuenta o dominio, actualízalas en:

- `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image` y el bloque JSON-LD.
- `robots.txt` y `sitemap.xml`.

Búsqueda rápida: `grep -rn "gtavifanszone" .`

Después puedes dar de alta la URL en [Google Search Console](https://search.google.com/search-console) y enviar el `sitemap.xml`.

## Estructura (versión plana, sin carpetas)

Todos los archivos están en la raíz del repositorio:

- `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`
- `styles.css` · estilos
- `config.js` · AJUSTES (nombre, Google Analytics, email)
- `data.js` · CONTENIDO (noticias, personajes, regiones, vehículos, guías)
- `main.js` · lógica · `analytics.js` · Google Analytics (inactivo por defecto)
- `*.svg` y `og-image.jpg` · ilustraciones originales

## Cómo editar sin tocar el código

**Añadir una noticia**: abre `data.js`, copia un bloque dentro de `news`, cambia sus campos y guarda.

```js
{
  id: "n-mi-noticia", date: "2026-12-10", cat: "Mundo", img: "scene-beach",
  title: "Título de la noticia",
  summary: "Resumen propio en 2 o 3 frases.",
  source: "Nombre del medio", url: "https://enlace-a-la-fuente"
}
```

- `cat` debe ser una de las `categories` (puedes añadir nuevas).
- `img` es el nombre de una ilustración de la raíz sin extensión (`scene-vice-city`, `scene-keys`, `scene-grassrivers`, `scene-port`, `scene-ambrosia`, `scene-kalaga`, `scene-neon`, `scene-beach`).
- Las tres noticias de «Últimas novedades» son las más recientes por fecha.

**Rellenar tus datos legales**: en `config.js` pon `ownerName` y `contactEmail`. El formulario de contacto abre el correo del visitante hacia ese email (no necesita servidor).

**Activar Google Analytics**: en `config.js` pon tu ID en `gaId` (por ejemplo `"G-ABC123XYZ"`). Aparecerá un aviso de cookies y GA solo se carga si el visitante lo acepta. Con `gaId` vacío no se carga nada.

**Colores**: variables CSS al inicio de `styles.css` (`--pink`, `--orange`, `--purple`, `--teal`…).

## Criterios de contenido

- Solo hechos contrastados con fuentes públicas, enlazadas en cada noticia y en «Fuentes principales».
- Rockstar no ha publicado un catálogo oficial de vehículos ni un mapa completo: la web lo dice y no inventa modelos. Cada vehículo indica si procede de material oficial o de la prensa.
- Sin fecha oficial para PC ni modo online: así figura. Las estimaciones de analistas no se presentan como anuncios.
- Revisa `data.js` periódicamente: la información de un juego en directo cambia.

## Probar en local

Abre `index.html` en el navegador, o sirve la carpeta: `python3 -m http.server 8000` y visita `http://localhost:8000`.

## Rendimiento y accesibilidad

- Peso total del sitio por debajo de 1 MB: las imágenes son SVG vectoriales, sin librerías.
- Imágenes con `loading="lazy"`, animaciones con `transform`/`opacity` y `prefers-reduced-motion` respetado.
- Navegación por teclado, enlace «Saltar al contenido», roles ARIA en pestañas, diálogos nativos y contraste cuidado en ambos temas.
