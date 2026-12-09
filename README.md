# Leonida Files · Portal de fans de GTA VI

Web estática (HTML, CSS y JavaScript, sin dependencias ni compilación) publicada en GitHub Pages.

**Proyecto de fans, no oficial.** Sin afiliación con Rockstar Games ni Take-Two Interactive.

## Contenido y derechos

- Los textos, los resúmenes y el código son propios.
- Las imágenes del juego, el arte de personajes y el póster del mapa de Leonida son © Rockstar Games / Take-Two Interactive. Proceden del material que Rockstar publica para prensa y aficionados, y se muestran sin ánimo de lucro y solo con fines informativos.
- Las ilustraciones `*.svg` son originales.
- Si eres titular de derechos y quieres que se retire algo, usa el formulario de contacto de la web. Detalles en el Aviso legal.

## Estructura

Todos los archivos están en la raíz del repositorio:

- `index.html`: la web completa (estilos y script incluidos) y los textos de aviso legal y privacidad.
- `404.html`, `robots.txt`, `sitemap.xml`, `.nojekyll`.
- `*.webp`, `og-image.jpg`: imágenes. `*.svg`: ilustraciones originales.
- `config.js`, `data.js`, `main.js`, `analytics.js`, `styles.css`: versión modular anterior. La web actual no los carga.

## Editar

- El email de contacto está en la constante `CONTACT_EMAIL` del script al final de `index.html`.
- Los textos legales están en los bloques `#legal` y `#priv` de `index.html`.
- Si añades analítica, publicidad o cookies, actualiza antes la sección de Privacidad y pide consentimiento.

## Publicar

Settings → Pages → Deploy from a branch → `main` y carpeta `/ (root)`. La web queda en https://gtavifanszone.github.io/.

## Probar en local

```
python3 -m http.server 8000
```

y abre http://localhost:8000.
