# Leonida Files · Portal de fans de GTA VI

Web estática (HTML, CSS y JavaScript, sin dependencias ni compilación) publicada en GitHub Pages en https://gtavifanszone.com/.

**Proyecto de fans, no oficial.** Sin afiliación con Rockstar Games ni Take-Two Interactive. Detalles en el aviso legal.

## Qué hay

- **Portada larga** con todas las secciones: novedades, lo esencial, comparativa GTA V frente a GTA VI, personajes, mapa interactivo, vehículos, música, galería, quiz, accesos por temas y preguntas frecuentes. El menú superior y el raíl lateral llevan a cada una.
- **Páginas por tema**: juego, mapas (3D y 2D), vehículos, personajes, noticias, música y extras (galería, vídeos, quiz, curiosidades, FAQ).
- **Música integrada**: suena al entrar. Si el navegador bloquea el sonido automático, la portada muestra una pantalla de entrada (un toque) y el resto de páginas arrancan con el primer toque. La preferencia se guarda en el navegador y la música no se corta al navegar entre páginas.

## Estructura

- `index.html` y las nuevas `juego-gta-v-vs-gta-vi.html`, `juego-pc-y-online.html`, `musica.html`, `extras-quiz.html`, `404.html`: se **generan** con `_tools/build.py`. No se editan a mano.
- `_tools/build.py`: genera esas páginas, aplica la cabecera y el pie a todas, y regenera `sitemap.xml` y `search.json`. Se ejecuta con `python3 _tools/build.py`.
- `_tools/enrich.py`: amplía las fichas de personajes con datos oficiales de Rockstar.
- `site.css`, `site.js`, `analytics.js`: estilo, lógica (navegación sin recarga, buscador, mapa, quiz, reproductor) y analítica opcional.
- `consent-init.js`: Google Consent Mode v2. Va en el `<head>` **antes** de AdSense y deja todo en «denegado» en el Espacio Económico Europeo, el Reino Unido y Suiza hasta que haya consentimiento.
- `ads.txt`: autoriza a Google a vender la publicidad de tu cuenta de AdSense.
- `_tools/optimize.py`: añade medidas y carga diferida a las imágenes; `build.py` lo ejecuta al final.
- `*.webp`, `og-image.jpg`, `*.mp3`: imágenes y música. `zones.json`: zonas del mapa. `search.json`: índice del buscador.

## Cómo editar

1. Cambia el contenido: el resto de páginas se editan a mano; la portada y las páginas nuevas, en `_tools/build.py`.
2. Si cambias la cabecera, el menú o el pie, edita `NAV`, `header()` o `footer()` en `_tools/build.py` y ejecútalo: se aplica a todas las páginas.
3. Sube a `main`. Si cambias `site.css` o `site.js`, sube el número `V` en `_tools/build.py` para evitar cachés antiguas.

## Contenido y derechos

- Los textos y el código son propios.
- Las imágenes del juego, el arte de personajes y el póster del mapa son © Rockstar Games / Take-Two Interactive. Proceden del material que Rockstar publica para prensa y aficionados, y se muestran con finalidad informativa.
- La música ambiental es de terceros (Monume, IceDavidBeats, Universfield), no del juego.
- Cada dato se marca como confirmado, de prensa o sin anunciar, y las páginas nuevas citan sus fuentes.
- Si eres titular de derechos y quieres que se retire algo, escribe al contacto del aviso legal.

## Analítica

Está desactivada. Para activar Google Analytics, pon tu ID en `analytics.js` (`GA_ID`). Entonces aparecerá un aviso de cookies y solo se carga si el visitante acepta. Actualiza antes la política de cookies.

## Publicidad y contenido (diciembre 2026)

- Google AdSense (`ca-pub-5604731942364486`): el script va en el `<head>` de todas las páginas de contenido (se añade desde `head()` en `_tools/build.py`). No lo llevan la 404 ni las redirecciones. `ads.txt` está en la raíz.
- `_tools/editorial.py` añade a las páginas de contenido el bloque «Análisis propio». Es idempotente: edita los textos en ese archivo y ejecútalo.
- `personaje-*`, `noticia-*`, `vehiculo-*` y `zona-*` son redirecciones (noindex) a `personajes-*`, `noticias-*`, `vehiculos-*` y `mapas-regiones-*`, para evitar contenido duplicado.

Nota: la carpeta `_tools` (build.py, editorial.py, enrich.py) no se sube a GitHub; se conserva aparte para regenerar la web.

## Publicidad y consentimiento

- El código de AdSense (cuenta `ca-pub-5604731942364486`) va en el `<head>` de todas las páginas con contenido, salvo `404.html` y las páginas de redirección. Lo añade `head()` en `_tools/build.py` y, en las páginas editadas a mano, `apply_shell()`.
- Orden obligatorio en el `<head>`: primero `consent-init.js` y después AdSense.
- La analítica (Google Analytics 4, ID en `analytics.js`) solo se carga si la persona pulsa «Aceptar». Los anuncios de Google en la UE, el Reino Unido y Suiza se rigen por el mensaje de consentimiento de Google (AdSense → Privacidad y mensajes), que debe estar activado para este dominio.
- Eventos de GA4 disponibles: `page_view`, `menu_clic`, `clic_externo`, `descarga` y `contacto_email`. Para usarlos en Google Ads, márcalos como eventos clave en GA4 e impórtalos como conversiones.
- Si cambias la cabecera, el menú o el pie, sigue siendo en `_tools/build.py`. Después de editar páginas a mano, ejecuta `python3 _tools/build.py` solo si `build.py` está al día con ellas (hoy lo está).
