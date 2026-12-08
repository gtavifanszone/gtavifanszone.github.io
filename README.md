# Leonida Files · Portal de fans de GTA VI

Web estática multipágina (HTML + CSS + JS, sin dependencias ni compilación) para GitHub Pages. Proyecto de fans, no oficial, sin afiliación con Rockstar Games ni Take-Two.

- Cada página es una carpeta con su `index.html` (`/mapas/`, `/vehiculos/coches/`, `/personajes/jason/`…). Funciona al entrar directamente por URL.
- `site.css` y `site.js`: diseño y lógica (navegación sin recarga para que la música no se corte, mapa 3D con CSS 3D, buscador, galería).
- `analytics.js`: **Google Analytics 4**. Pega tu ID `G-XXXXXXXXXX` en `const GA_ID = "";` (primera línea de código). Vacío = no se carga nada de Google.
- `zones.json` y `search.json`: datos del mapa y del buscador.
- `sitemap.xml` y `robots.txt` listos. Las URLs antiguas (`personaje-jason.html`…) redirigen a las nuevas.
- Música: `musica-01.mp3`, `musica-02.mp3`, `musica-03.mp3`.

Prueba en local: `python3 -m http.server 8000` y abre http://localhost:8000
