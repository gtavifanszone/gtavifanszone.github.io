#!/usr/bin/env python3
"""Genera la portada, las páginas nuevas y aplica cabecera/pie a todas las páginas.
Uso: python3 _tools/build.py   (desde la raíz del repositorio)
Lee el contenido de las páginas existentes (noticias, personajes, vehículos, galería)."""
import re, glob, json, os, html as H

_B = os.path.dirname(os.path.abspath(__file__))
R = (_B if os.path.exists(os.path.join(_B, 'index.html')) else os.path.join(_B, '..')) + os.sep
SITE = 'https://gtavifanszone.com'
TODAY = '2026-12-16'
V = '5'  # versión de css/js para evitar cachés antiguas
MAIL = 'jaume.just.a@gmail.com'

# Publicidad: consentimiento por defecto (Consent Mode v2) y AdSense. El orden importa.
ADS_TAGS = '<script src="/consent-init.js"></script><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5604731942364486" crossorigin="anonymous"></script>'
def rd(f): return open(R + f, encoding='utf-8').read()
def wr(f, s): open(R + f, 'w', encoding='utf-8').write(s)
def esc(s): return H.escape(s, quote=True)

# ------------------------------------------------------------------ menú
NAV = [
 ('/', 'Inicio', None),
 ('/juego.html', 'Juego', [('/juego.html', 'Información general'), ('/juego-historia.html', 'Historia y ambientación'), ('/juego-leonida.html', 'Leonida'), ('/juego-vice-city.html', 'Vice City'), ('/juego-caracteristicas.html', 'Características'), ('/juego-gta-v-vs-gta-vi.html', 'GTA V vs GTA VI'), ('/juego-pc-y-online.html', 'PC y online')]),
 ('/mapas.html', 'Mapas', [('/mapas.html', 'Mapa 3D de Leonida'), ('/mapas-mapa-general.html', 'Mapa general (2D)'), ('/mapas-vice-city.html', 'Vice City'), ('/mapas-regiones.html', 'Regiones de Leonida'), ('/mapas-localizaciones.html', 'Localizaciones')]),
 ('/vehiculos.html', 'Vehículos', [('/vehiculos-coches.html', 'Coches'), ('/vehiculos-motos-categoria.html', 'Motos'), ('/vehiculos-barcos.html', 'Barcos'), ('/vehiculos-aire.html', 'Aviones y helicópteros'), ('/vehiculos-otros.html', 'Otros vehículos'), ('/vehiculos-secretos.html', 'Secretos y curiosidades')]),
 ('/personajes.html', 'Personajes', [('/personajes.html', 'Todos los personajes'), ('/personajes-protagonistas.html', 'Protagonistas'), ('/personajes-secundarios.html', 'Secundarios'), ('/personajes-relaciones.html', 'Relaciones')]),
 ('/noticias.html', 'Noticias', [('/noticias.html', 'Últimas noticias'), ('/noticias-cronologia.html', 'Cronología oficial'), ('/noticias-rumores.html', 'Rumores y teorías')]),
 ('/musica.html', 'Música', None),
 ('/extras.html', 'Extras', [('/extras-galeria.html', 'Galería de imágenes'), ('/extras-videos.html', 'Vídeos y tráileres'), ('/extras-quiz.html', 'Quiz de GTA VI'), ('/extras-curiosidades.html', 'Secretos y curiosidades'), ('/extras-faq.html', 'Preguntas frecuentes')]),
]

ICO_SEARCH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
ICO_MENU = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'

def header():
    li = ''
    for href, name, sub in NAV:
        if sub:
            s = ''.join(f'<li><a href="{h}">{n}</a></li>' for h, n in sub)
            li += f'<li><a href="{href}">{name}</a><button class="ch" aria-label="Submenú de {name}">▾</button><ul class="sm">{s}</ul></li>'
        else:
            li += f'<li><a href="{href}">{name}</a></li>'
    player = ('<div id="pl" role="region" aria-label="Música de la web"><button class="hid" id="pv" aria-label="Anterior">⏮</button>'
              '<button id="pp" aria-label="Reproducir música">▶</button><button class="hid" id="nx" aria-label="Siguiente">⏭</button>'
              '<span class="eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="nm" id="pn" aria-live="polite">Música ambiental</span>'
              '<button class="hid" id="sh" aria-label="Orden aleatorio" title="Aleatorio">🔀</button>'
              '<input class="hid" id="vo" type="range" min="0" max="1" step=".05" aria-label="Volumen">'
              '<button id="mn" aria-label="Activar o desactivar el sonido" title="Sonido">♪</button></div>')
    return ('<header class="hd"><a class="lg" href="/" aria-label="Leonida Files, ir al inicio"><b>VI</b><span>Leonida Files</span></a>'
            f'<nav aria-label="Principal"><ul class="mn">{li}</ul></nav>'
            f'<button class="sb" aria-label="Buscar (tecla /)">{ICO_SEARCH}</button>{player}'
            f'<button class="bg" aria-label="Menú" aria-expanded="false">{ICO_MENU}</button></header>')

def footer():
    cols = ''
    for href, name, sub in NAV[1:]:
        if sub:
            cols += f'<div><b><a href="{href}">{name}</a></b>' + ''.join(f'<a href="{h}">{n}</a>' for h, n in sub[:5]) + '</div>'
    cols += '<div><b><a href="/musica.html">Música</a></b><a href="/musica.html">Banda sonora y radio</a><a href="/noticias-the-album.html">The Album</a></div>'
    cols += ('<div><b>Legal</b><a href="/legal-aviso-legal.html">Aviso legal</a><a href="/legal-privacidad.html">Privacidad</a><a href="/legal-cookies.html">Cookies</a>'
             '<a href="/legal-condiciones.html">Condiciones de uso</a><a href="/legal-derechos-de-autor.html">Derechos de autor</a><a href="/legal-quienes-somos.html">Quiénes somos</a><a href="/legal-politica-editorial.html">Política editorial</a><a href="/legal-contacto.html">Contacto</a><a href="#" data-ck>Configurar cookies</a></div>')
    return (f'<footer class="ft"><div class="ftw"><div class="fc">{cols}</div>'
            f'<p>Portal de fans independiente y no oficial. Sin afiliación, patrocinio ni respaldo de Rockstar Games ni Take-Two Interactive. '
            f'Las imágenes, el vídeo y el mapa oficiales pertenecen a sus titulares. Contacto: <a href="mailto:{MAIL}">{MAIL}</a></p></div></footer>')

OVERLAYS = ('<div id="rp" aria-hidden="true"></div><button id="up" aria-label="Volver arriba" hidden>↑</button>'
 '<div id="lbx" role="dialog" aria-label="Imagen ampliada"><img alt=""><div><button class="ib" id="lp" aria-label="Anterior">←</button> '
 '<a class="btn o" id="dl" download href="#">Descargar</a> <button class="ib" id="ln" aria-label="Siguiente">→</button> <button class="ib" id="lx" aria-label="Cerrar">✕</button></div></div>'
 '<div id="sd" role="dialog" aria-label="Buscar"><div><input id="sq" type="search" placeholder="Buscar personajes, noticias, vehículos, zonas…" aria-label="Buscar"><div id="sr"></div></div></div>'
 '<div id="gate" role="dialog" aria-modal="true" aria-label="Entrar a Leonida Files"><div class="gbg"></div><div class="gc">'
 '<h2>Leonida te espera</h2><p>Esta web tiene música ambiental. Entra con sonido para vivirla completa.</p>'
 '<button class="btn" id="gin">Entrar con sonido</button><button class="skp" id="gno">Entrar sin música</button></div></div>'
 '<div id="toast" role="status"></div>')

# ------------------------------------------------------------------ cabecera <head>
def head(title, desc, path, img='/og-image.jpg', ld=None, typ='website', ads=True):
    url = SITE + path
    ld = ld or []
    ldj = ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)
    return ('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{esc(title)}</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{url}">'
            '<meta name="robots" content="index,follow,max-image-preview:large">'
            f'<meta property="og:type" content="{typ}"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(desc)}">'
            f'<meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}{img}"><meta property="og:site_name" content="Leonida Files"><meta property="og:locale" content="es_ES">'
            '<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#0a0712">'
            '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/m.png">'
            f'<link rel="stylesheet" href="/site.css?v={V}">{ldj}' + (ADS_TAGS if ads else '') + '</head>')

def shell(main_attrs, inner):
    return ('<body><a class="skip" href="#app">Saltar al contenido</a>' + header() + f'<main id="app"{main_attrs}>{inner}</main>' + footer() + OVERLAYS +
            f'<script src="/analytics.js"></script><script src="/site.js?v={V}"></script></body></html>')

def bc(*items):
    parts = ['<a href="/">Inicio</a>'] + [f'<a href="{h}">{n}</a>' if h else f'<span>{n}</span>' for h, n in items]
    return '<nav class="bc" aria-label="Migas de pan">' + ' › '.join(parts) + '</nav>'

# ------------------------------------------------------------------ lectura de contenido existente
def app_of(f):
    s = rd(f)
    return re.search(r'<main id="app"[^>]*>(.*?)</main>', s, re.S).group(1)

def cards(f):
    out = []
    for m in re.finditer(r'<a class="cd"([^>]*)href="([^"]+)"><img[^>]*src="([^"]+)" alt="([^"]*)"><span><small>(.*?)</small><b>(.*?)</b>(?:<em>(.*?)</em>)?</span></a>', app_of(f), re.S):
        out.append(dict(attrs=m.group(1), href=m.group(2), img=m.group(3), alt=m.group(4), small=m.group(5), title=m.group(6), em=m.group(7) or ''))
    return out

NEWS = cards('noticias.html')
CHARS = cards('personajes.html')
VEH = re.findall(r'<a class="cd" href="/vehiculos-(?:coches|motos-categoria|barcos)\.html">.*?</a>', app_of('vehiculos.html'), re.S)
GAL = re.findall(r'<img [^>]*>', app_of('extras-galeria.html'))

def bio(href):
    s = rd(href.lstrip('/'))
    m = re.search(r'<h2>Biografía</h2><p>(.*?)</p>', s, re.S)
    t = re.sub('<[^>]+>', '', m.group(1)) if m else ''
    return (t[:118].rsplit(' ', 1)[0] + '…') if len(t) > 120 else t

# ------------------------------------------------------------------ datos compartidos
QUIZ = [
 dict(q='¿En qué fecha salió GTA VI?', o=['4 de diciembre de 2023', '19 de noviembre de 2026', '26 de mayo de 2026', '1 de octubre de 2026'], a=1, e='Salió el 19 de noviembre de 2026 en PS5 y Xbox Series X|S.'),
 dict(q='¿Cuántos protagonistas jugables tiene?', o=['Uno', 'Dos', 'Tres', 'Cuatro'], a=1, e='Lucia Caminos y Jason Duval. GTA V tenía tres: Michael, Franklin y Trevor.'),
 dict(q='¿Cómo se llama el estado ficticio donde transcurre?', o=['San Andreas', 'Leonida', 'Liberty State', 'Blaine'], a=1, e='Leonida es el estado de ficción, con Vice City como gran núcleo urbano.'),
 dict(q='¿Qué dúo francés firma la partitura original?', o=['Daft Punk', 'Air', 'Justice', 'M83'], a=2, e='Justice compone la partitura original y además aparece en The Album.'),
 dict(q='¿Cuántas canciones tiene «The Album»?', o=['20', '34', '45', '60'], a=1, e='El álbum reúne 34 canciones y salió junto al juego.'),
 dict(q='¿Cuál es la gran ciudad de Leonida?', o=['Los Santos', 'Miami', 'Vice City', 'Port Gellhorn'], a=2, e='Vice City es el gran núcleo urbano. Port Gellhorn es otra región del estado.'),
 dict(q='¿Qué tráiler se publicó el 4 de diciembre de 2023?', o=['Tráiler 2', 'Tráiler 1', 'An Extended Look', 'Tráiler de lanzamiento'], a=1, e='El Tráiler 1 se publicó el 4 de diciembre de 2023.'),
 dict(q='¿Qué ha dicho Rockstar de una versión para PC?', o=['Sale en 2027', 'Está cancelada', 'Nada: no hay anuncio oficial', 'Sale con la de consola'], a=2, e='Rockstar solo ha anunciado PS5 y Xbox Series X|S. Las fechas de PC que circulan son informes sin confirmar.'),
 dict(q='¿Cuál de estas NO es una región de Leonida?', o=['Grassrivers', 'Los Santos', 'Ambrosia', 'Port Gellhorn'], a=1, e='Los Santos es la ciudad de GTA V. En Leonida están Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia y Mount Kalaga.'),
]
QJSON = '<script type="application/json" class="qdata">' + json.dumps(QUIZ, ensure_ascii=False) + '</script>'

FAQ = [
 ('¿Cuándo salió GTA VI?', 'El 19 de noviembre de 2026 en PS5 y Xbox Series X|S.'),
 ('¿Habrá versión de PC?', 'Rockstar no ha anunciado una versión de PC. Un informe de GamesBeat con fuentes anónimas habla de los primeros meses de 2027, pero ni Rockstar ni Take-Two lo han confirmado.'),
 ('¿Quiénes son los protagonistas?', 'Lucia Caminos y Jason Duval, los dos jugables. Tienes sus fichas en la sección de personajes.'),
 ('¿Cómo de grande es el mapa?', 'Rockstar no ha publicado una cifra oficial. La prensa, citando a desarrolladores en entrevistas, lo sitúa en torno al doble que el de GTA V.'),
 ('¿Tiene GTA VI modo online?', 'Rockstar no ha dado detalles oficiales de un modo online para GTA VI. Lo que circula son rumores.'),
 ('¿Es una web oficial de Rockstar?', 'No. Es un proyecto independiente de aficionados, sin afiliación con Rockstar Games ni Take-Two Interactive.'),
 ('¿Cómo pido que se retire una imagen?', f'Escribe a <a href="mailto:{MAIL}">{MAIL}</a> indicando qué contenido es y se retira lo antes posible.'),
]

def faq_html(items=FAQ):
    return ''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q, a in items)

def faq_ld(items=FAQ):
    return {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": re.sub('<[^>]+>', '', a)}} for q, a in items]}

def share_block(path='/'):
    t = 'Todo sobre GTA VI: noticias, personajes, mapa y comparativa con GTA V'
    u = SITE + path
    from urllib.parse import quote
    return (f'<div class="sh"><span>Compártelo:</span><a target="_blank" rel="noopener" href="https://wa.me/?text={quote(t + " " + u)}">WhatsApp</a>'
            f'<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text={quote(t)}&url={quote(u)}">X</a>'
            f'<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u={quote(u)}">Facebook</a>'
            f'<button data-copy="{path}">Copiar enlace</button></div>')

# ------------------------------------------------------------------ COMPARATIVA (datos)
CMP = [
 ('Lanzamiento', '17 sep 2013', 'GTA V salió en Xbox 360 y PS3.', '19 nov 2026', 'GTA VI sale en PS5 y Xbox Series X|S.', None, None, 'Confirmado'),
 ('Protagonistas', '3', 'Michael, Franklin y Trevor.', '2', 'Lucia Caminos y Jason Duval.', 100, 66, 'Confirmado'),
 ('Escenario', 'Los Santos', 'Ciudad y condado de Blaine, en San Andreas.', 'Leonida', 'Estado con seis regiones y Vice City como gran ciudad.', None, None, 'Confirmado'),
 ('Tamaño del mapa', '≈ 76 km²', 'Cifra habitual de la comunidad, tierra y agua incluidas.', '≈ el doble', 'Rockstar no da una cifra oficial; la prensa cita a desarrolladores.', 50, 100, 'Prensa'),
 ('Historia principal', '≈ 52 h', 'Historia y secundarias, según HowLongToBeat.', '≈ 80 h', 'Cifra atribuida a Rob Nelson, de Rockstar, en previews.', 65, 100, 'Prensa'),
 ('Animaciones de personajes', '≈ 55.000', 'Cifra citada por la prensa.', '+ 600.000', 'Cifra citada en previews.', 9, 100, 'Prensa'),
]

def cmp_html():
    rows = '<div class="cmp-h"><div class="l">GTA V</div><div class="m"></div><div class="r">GTA VI</div></div>'
    for n, lv, ln, rv, rn, lb, rb, tag in CMP:
        bar_l = f'<div class="bar"><i style="--w:{lb}%"></i></div>' if lb else ''
        bar_r = f'<div class="bar"><i style="--w:{rb}%"></i></div>' if rb else ''
        rows += (f'<div class="cr"><div class="l"><span class="v">{lv}</span><small>{ln}</small>{bar_l}</div>'
                 f'<div class="m">{n}<br><span class="bd{" t" if tag != "Confirmado" else ""}" style="margin:6px 0 0">{tag}</span></div>'
                 f'<div class="r"><span class="v">{rv}</span><small>{rn}</small>{bar_r}</div></div>')
    return rows

# ------------------------------------------------------------------ PORTADA
def build_home():
    news_by = {n['href']: n for n in NEWS}
    feat = news_by.get('/noticias-lanzamiento.html', NEWS[0])
    rest = [n for n in NEWS if n['href'] != feat['href'] and n['href'] not in ('/noticias-trailer-1.html', '/noticias-trailer-2.html')][:4]
    ticker = ''.join(f'<a href="{n["href"]}"><small>{n["small"].split(" · ")[1] if " · " in n["small"] else ""}</small>{n["title"]}</a>' for n in NEWS[:9])
    rail = [('inicio', 'Inicio'), ('novedades', 'Novedades'), ('esencial', 'Lo esencial'), ('comparativa', 'GTA V vs VI'), ('personajes', 'Personajes'), ('mapa', 'Mapa'), ('vehiculos', 'Vehículos'), ('musica', 'Música'), ('galeria', 'Galería'), ('quiz', 'Quiz'), ('temas', 'Explorar'), ('faq', 'Preguntas')]
    railh = '<nav class="rail" data-mod="rail" aria-label="Secciones de la portada">' + ''.join(f'<a href="#{i}" aria-label="{n}"><span>{n}</span></a>' for i, n in rail) + '</nav>'

    hero_imgs = ['galeria-06', 'galeria-18', 'galeria-02', 'galeria-20']
    bgs = ''.join(f'<img src="/{g}.webp" alt=""{" class=on" if i == 0 else ""}{"" if i == 0 else " loading=lazy"} width="1400" height="788">' for i, g in enumerate(hero_imgs))
    words = ['Bienvenido', 'a', 'Leonida']
    h1 = ' '.join(f'<span class="w"><span style="--i:{i}">{w}</span></span>' for i, w in enumerate(words))
    hero = (f'<section class="hero" id="inicio" data-mod="hero count"><div class="bgs" aria-hidden="true">{bgs}</div>'
            f'<div class="wrap hc"><h1>{h1}</h1><p class="sub">Todo sobre Grand Theft Auto VI con la fuente a la vista: noticias, personajes, mapa y la comparativa con GTA V.</p>'
            '<p class="cta"><a class="btn" href="#novedades">Ver las novedades</a><a class="btn o" href="/juego-gta-v-vs-gta-vi.html">GTA V frente a GTA VI</a></p></div>'
            '<div class="facts"><div><b>19 nov</b><span>Lanzamiento en PS5 y Xbox Series X|S</span></div><div><b data-n="2">0</b><span>protagonistas jugables</span></div>'
            '<div><b data-n="6">0</b><span>regiones en el estado de Leonida</span></div><div><b data-n="34">0</b><span>canciones en The Album</span></div></div></section>')

    tick = f'<div class="tick" aria-label="Últimas noticias"><div class="tr">{ticker}{ticker}</div></div>'

    nl = ''.join(f'<a class="ni" href="{n["href"]}"><span class="im"><img loading="lazy" src="{n["img"]}" alt="{n["alt"]}" width="256" height="168"></span><span><small>{n["small"]}</small><b>{n["title"]}</b></span></a>' for n in rest)
    novedades = (f'<section class="band" id="novedades"><div class="wrap"><div class="shead"><div><h2>Últimas novedades</h2><p class="lead">Con fecha y fuente. Sin rumores presentados como hechos.</p></div><a class="more" href="/noticias.html">Todas las noticias</a></div>'
                 f'<div class="news"><a class="nf" href="{feat["href"]}"><img loading="lazy" src="{feat["img"]}" alt="{feat["alt"]}" width="1280" height="720"><span><small>{feat["small"]}</small><b>{feat["title"]}</b><em>Rockstar confirma el lanzamiento mundial en PS5 y Xbox Series X|S.</em></span></a><div class="nl">{nl}</div></div></div></section>')

    know_items = [
     ('Confirmado', 'Ya se puede jugar', 'Salió el 19 de noviembre de 2026 en PS5 y Xbox Series X|S.'),
     ('Confirmado', 'Dos protagonistas', 'Jason Duval y Lucia Caminos, los dos jugables.'),
     ('Confirmado', 'Leonida', 'Un estado ficticio con seis regiones. Vice City es el gran núcleo urbano.'),
     ('Sin anunciar', 'Versión de PC', 'Rockstar no ha dicho nada. Los informes sobre 2027 no están confirmados.'),
     ('Sin anunciar', 'Modo online', 'Rockstar no ha dado detalles oficiales de un online para GTA VI.'),
     ('Confirmado', 'Banda sonora', 'The Album tiene 34 canciones y la partitura original es de Justice.'),
    ]
    know = ''.join(f'<div><span class="bd{" t" if c != "Confirmado" else ""}">{c}</span><h3>{t}</h3><p>{d}</p></div>' for c, t, d in know_items)
    esencial = f'<section class="band alt" id="esencial"><div class="wrap"><h2>Lo esencial, en seis datos</h2><p class="lead">Lo confirmado, separado de lo que todavía no lo está.</p><div class="know">{know}</div><p><a class="btn o" href="/juego.html">Toda la información del juego</a><a class="btn o" href="/noticias-rumores.html">Rumores y teorías</a></p></div></section>'

    comparativa = (f'<section class="band" id="comparativa"><div class="wrap"><div class="shead"><div><h2>GTA V frente a GTA VI</h2><p class="lead">Doce años separan los dos juegos. Esto es lo que cambia, con cada dato marcado como confirmado o de prensa.</p></div><a class="more" href="/juego-gta-v-vs-gta-vi.html">Comparativa completa</a></div>'
                   f'<div class="cmp" data-mod="cmp">{cmp_html()}</div><p class="src">Fuentes: Rockstar Games, <a href="https://www.redbull.com/int-en/gta-6-gta-5-key-differences" target="_blank" rel="noopener">Red Bull</a>, <a href="https://www.pcgamer.com/games/live/news/grand-theft-auto-6-live-launch-coverage" target="_blank" rel="noopener">PC Gamer</a>. «Prensa» significa cifra citada por medios, no publicada por Rockstar.</p></div></section>')

    pc = ''.join(f'<a class="pc" href="{c["href"]}"><img loading="lazy" src="{c["img"]}" alt="{c["alt"]}" width="720" height="960"><span><small>{c["small"]}</small><b>{c["title"]}</b><em>{esc(bio(c["href"]))}</em></span></a>' for c in CHARS)
    personajes = (f'<section class="band alt" id="personajes" data-mod="strip"><div class="wrap"><div class="shead"><div><h2>Los personajes</h2><p class="lead">Dos protagonistas y el reparto que los rodea. Pulsa una ficha para ver todo lo confirmado.</p></div>'
                  '<div class="parrows"><button class="ib" data-sc="-1" aria-label="Anteriores">←</button><button class="ib" data-sc="1" aria-label="Siguientes">→</button></div></div></div>'
                  f'<div class="wrap"><div class="pstrip">{pc}</div><p><a class="btn o" href="/personajes.html">Todos los personajes</a><a class="btn o" href="/personajes-relaciones.html">Cómo se relacionan</a></p></div></section>')

    mapa = ('<section class="band" id="mapa"><div class="wrap"><div class="shead"><div><h2>Mapa de Leonida</h2><p class="lead">Basado en el póster oficial de Rockstar. Pulsa un pin y descubre cada zona.</p></div><a class="more" href="/mapas.html">Abrir el mapa 3D</a></div>'
            '<div class="mapx" data-mod="mapx"><div class="mapbox"><img loading="lazy" src="/mapa.webp" width="1100" height="1506" alt="Póster oficial del mapa de Leonida con sus condados, ciudades e islas"></div>'
            '<div class="mpl"><div class="panel" aria-live="polite"></div><div class="chips zl" aria-label="Zonas del mapa"></div><p><a class="btn" href="/mapas.html">Mapa 3D</a><a class="btn o" href="/mapas-mapa-general.html">Mapa 2D con zoom</a><a class="btn o" href="/mapas-regiones.html">Regiones</a></p></div></div></div></section>')

    vehiculos = (f'<section class="band alt" id="vehiculos"><div class="wrap"><div class="shead"><div><h2>Vehículos</h2><p class="lead">Rockstar no ha publicado un catálogo oficial. Aquí solo hay lo que se ve en su material.</p></div><a class="more" href="/vehiculos.html">Todos los vehículos</a></div>'
                 f'<div class="cg w">{"".join(VEH)}</div></div></section>')

    artists = ['Justice', 'Dua Lipa', 'Lana Del Rey', 'Playboi Carti', 'Arca', 'Fred again..', 'PinkPantheress', 'Travis Scott', 'Kali Uchis', 'Zara Larsson', 'Rina Sawayama', 'Gunna']
    musica = ('<section class="band" id="musica"><div class="wrap"><div class="mus"><div class="disc"><img loading="lazy" src="/album.webp" width="900" height="900" alt="Portada de Grand Theft Auto VI: The Album"></div>'
              '<div><h2>La música de Leonida</h2><p class="lead">«The Album» reúne 34 canciones y salió junto al juego. La partitura original es del dúo francés Justice.</p>'
              '<div class="artists">' + ''.join(f'<span>{a}</span>' for a in artists) + '</div>'
              '<p class="src" style="margin:-8px 0 20px">Selección de artistas citados por la prensa musical. La lista completa está en la web de Rockstar.</p>'
              '<p><a class="btn" href="/musica.html">Banda sonora y radio</a><a class="btn o" href="/noticias-the-album.html">La noticia</a></p></div></div></div></section>')

    gal = ''.join(GAL[:12])
    galeria = (f'<section class="band alt" id="galeria" data-mod="gallery"><div class="wrap"><div class="shead"><div><h2>Galería</h2><p class="lead">Material oficial de Rockstar Games. Pulsa una imagen para ampliarla.</p></div><a class="more" href="/extras-galeria.html">Ver las 20 imágenes</a></div>'
               f'<div class="mas">{gal}</div></div></section>')
    galeria = galeria.replace('<section class="band alt" id="galeria" data-mod="gallery"><div class="wrap">', '<section class="band alt" id="galeria"><div class="wrap">').replace('<div class="mas">', '<div class="mas" data-mod="gallery">')

    quiz = ('<section class="band" id="quiz"><div class="wrap"><h2>¿Cuánto sabes de GTA VI?</h2><p class="lead">Nueve preguntas. Cada respuesta incluye el dato, para que aprendas aunque falles.</p>'
            f'<div data-mod="quiz"><div class="qz"></div>{QJSON}</div></div></section>')

    tiles_def = [('/juego-gta-v-vs-gta-vi.html', 'GTA V vs GTA VI', 'Qué ha cambiado en doce años', '/galeria-02.webp', True), ('/personajes.html', 'Personajes', 'Fichas y relaciones', '/p-lucia.webp', False),
                 ('/mapas.html', 'Mapas', '3D, 2D y regiones', '/mapa-vice-city.webp', False), ('/noticias.html', 'Noticias', 'Con fecha y fuente', '/galeria-20.webp', False),
                 ('/juego-pc-y-online.html', 'PC y online', 'Qué se sabe y qué no', '/galeria-10.webp', False), ('/musica.html', 'Música', 'The Album y la radio', '/album.webp', False),
                 ('/vehiculos.html', 'Vehículos', 'Lo que se ve en el material', '/galeria-14.webp', False), ('/extras-videos.html', 'Vídeos', 'Tráileres oficiales', '/galeria-17.webp', False), ('/extras-quiz.html', 'Quiz', '¿Cuánto sabes de GTA VI?', '/galeria-13.webp', False)]
    tiles = ''.join(f'<a class="tile{" big" if b else ""}" href="{h}"><img loading="lazy" src="{i}" alt="" width="640" height="480"><span><b>{t}</b><small>{s}</small></span></a>' for h, t, s, i, b in tiles_def)
    temas = f'<section class="band alt" id="temas"><div class="wrap"><h2>Explora por temas</h2><p class="lead">Todo lo que hay en la web, a un toque.</p><div class="tiles">{tiles}</div></div></section>'

    faq = (f'<section class="band" id="faq"><div class="wrap"><div style="max-width:820px"><h2>Preguntas frecuentes</h2><p class="lead">Lo que más se pregunta, con respuesta corta.</p>{faq_html()}'
           f'{share_block("/")}</div></div></section>')

    inner = railh + hero + tick + novedades + esencial + comparativa + personajes + mapa + vehiculos + musica + galeria + quiz + temas + faq
    ld = [{"@context": "https://schema.org", "@type": "WebSite", "name": "Leonida Files", "url": SITE + "/", "inLanguage": "es",
           "description": "Portal de fans no oficial de GTA VI: noticias con fuente, personajes, mapa, comparativa con GTA V y música."}, faq_ld()]
    page = head('GTA VI: noticias, personajes, mapa y GTA V | Leonida Files',
                'Portal de fans no oficial de GTA VI: noticias con fuente, personajes, mapa de Leonida, comparativa con GTA V y música. Lo confirmado, separado de los rumores.',
                '/', ld=ld) + shell('', inner)
    page = page.replace('<link rel="stylesheet"', '<noscript><style>.hero h1 .w>span{transform:none;animation:none}.cmp .bar i{width:var(--w)}</style></noscript><link rel="stylesheet"', 1)
    wr('index.html', page)

# ------------------------------------------------------------------ PÁGINAS NUEVAS
SEARCH_EXTRA = []

def add_page(slug, title, desc, body, kind, crumbs, og='/og-image.jpg', ld=None, attrs=''):
    path = '/' + slug
    page = head(title + ' | Leonida Files', desc, path, img=og, ld=ld) + shell(attrs, bc(*crumbs) + body)
    wr(slug, page)
    SEARCH_EXTRA.append(dict(t=title, u=path, d=desc, k=kind))

def src_links(items):
    return '<p class="src">Fuentes: ' + ', '.join(f'<a href="{u}" target="_blank" rel="noopener">{n}</a>' for n, u in items) + '.</p>'

def build_pages():
    # --- GTA V vs GTA VI
    tbl = [
     ('Lanzamiento', '17 de septiembre de 2013', '19 de noviembre de 2026', 'Confirmado'),
     ('Plataformas al salir', 'Xbox 360 y PS3 (después, otras consolas y PC)', 'PS5 y Xbox Series X|S', 'Confirmado'),
     ('Protagonistas', 'Michael, Franklin y Trevor', 'Lucia Caminos y Jason Duval', 'Confirmado'),
     ('Escenario', 'Los Santos y el condado de Blaine (San Andreas)', 'Leonida, con Vice City como gran ciudad', 'Confirmado'),
     ('Modo online', 'GTA Online, desde el 1 de octubre de 2013', 'Sin detalles oficiales', 'Sin anunciar'),
     ('Versión de PC', 'Sí, tiempo después de las consolas', 'Sin anunciar', 'Sin anunciar'),
     ('Tamaño del mapa', 'Cerca de 76 km² (cifra habitual de la comunidad)', 'Alrededor del doble, según prensa. Sin cifra oficial', 'Prensa'),
     ('Duración', 'Unas 52 horas con secundarias (HowLongToBeat)', 'Unas 80 horas de historia, según previews', 'Prensa'),
     ('Animaciones de personajes', 'Unas 55.000', 'Más de 600.000, según previews', 'Prensa'),
     ('Fotogramas por segundo', 'Hasta 60 en versiones recientes', 'Objetivo de 30 en consola. Rockstar no descarta una opción de 60', 'Prensa'),
    ]
    rows = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c} <span class="bd{"" if d == "Confirmado" else " t"}">{d}</span></td></tr>' for a, b, c, d in tbl)
    body = f'''<h1>GTA V frente a GTA VI</h1><p class="lead">Dos juegos separados por más de doce años. Aquí tienes lo que cambia, con cada dato marcado según su fiabilidad.</p>
<img class="hh" src="/galeria-18.webp" width="1400" height="788" alt="Lucia y Jason, protagonistas de GTA VI" style="object-position:center 30%">
<div class="th"><span class="bd t">Cómo leerlo</span> <b>Confirmado</b> es lo que ha publicado Rockstar. <b>Prensa</b> es una cifra citada por medios o previews, no publicada por Rockstar. <b>Sin anunciar</b> es lo que todavía no existe oficialmente.</div>
<table class="tbl"><thead><tr><th></th><th>GTA V</th><th>GTA VI</th></tr></thead><tbody>{rows}</tbody></table>
<h2>Lo que más cambia</h2>
<h3>De tres protagonistas a dos</h3><p>GTA V alternaba entre Michael, Franklin y Trevor. GTA VI se centra en Lucia Caminos y Jason Duval, que se presentaron juntos en el Tráiler 1 y son los dos jugables.</p>
<h3>De una ciudad a un estado entero</h3><p>Los Santos era el corazón de GTA V. Ahora la acción se reparte por Leonida: Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia y Mount Kalaga. Rob Nelson, de Rockstar, ha dicho en una entrevista con IGN que es «un mapa muy grande» y lo ha comparado con el de Red Dead Redemption 2.</p>
<h3>Un mundo más simulado</h3><p>Las previews destacan más animaciones, un sistema de tiempo local con tormentas y una policía que tiene que llegar hasta la escena antes de actuar. Son rasgos vistos en vídeos y previews, no una ficha técnica oficial.</p>
<h3>La radio, en el móvil</h3><p>Según Red Bull, la radio se puede escuchar a pie con el teléfono y los auriculares, y los pódcast a la carta son nuevos en la serie. La web oficial de Rockstar ya lista emisoras como Flash FM, Back Country o Afro Bank FM.</p>
<h3>El online, la gran incógnita</h3><p>GTA Online salió dos semanas después de GTA V y sigue vivo. Para GTA VI, Rockstar no ha dado detalles. Mira <a href="/juego-pc-y-online.html">qué se sabe de PC y online</a>.</p>
<p><a class="btn" href="/juego.html">Información general</a><a class="btn o" href="/personajes-protagonistas.html">Los protagonistas</a><a class="btn o" href="/mapas.html">Explorar el mapa</a></p>
{src_links([("Red Bull: diferencias entre GTA 5 y GTA 6", "https://www.redbull.com/int-en/gta-6-gta-5-key-differences"), ("PC Gamer: cobertura del lanzamiento", "https://www.pcgamer.com/games/live/news/grand-theft-auto-6-live-launch-coverage"), ("Rockstar Games: Newswire", "https://www.rockstargames.com/newswire")])}
{share_block("/juego-gta-v-vs-gta-vi.html")}'''
    add_page('juego-gta-v-vs-gta-vi.html', 'GTA V vs GTA VI: diferencias y comparativa', 'Comparativa entre GTA V y GTA VI: lanzamiento, protagonistas, mapa, duración y modo online, con cada dato marcado como confirmado o de prensa.', body, 'Juego', [('/juego.html', 'Juego'), (None, 'GTA V vs GTA VI')], og='/galeria-18.webp')

    # --- PC y online
    body = f'''<h1>GTA VI en PC y GTA Online</h1><p class="lead">Las dos preguntas más repetidas, con lo que sí se sabe y lo que no.</p>
<img class="hh" src="/galeria-10.webp" width="1400" height="788" alt="Pantano de Leonida con casas sobre pilotes y el skyline al fondo">
<h2>¿Hay versión de PC?</h2>
<div class="ok"><span class="bd">Confirmado</span><ul><li>Rockstar solo ha anunciado GTA VI para PlayStation 5 y Xbox Series X|S.</li><li>No hay página de reserva en Steam, Epic Games Store ni en el lanzador de Rockstar.</li><li>No hay precio ni requisitos de sistema para PC.</li></ul></div>
<div class="th"><span class="bd t">Sin confirmar</span> Un informe de GamesBeat, con fuentes anónimas, habla de los primeros meses de 2027. Ni Rockstar ni Take-Two lo han confirmado. Cualquier fecha que circule es especulación.</div>
<h3>El precedente de Rockstar</h3><p>GTA V llegó a PC unos 19 meses después de salir en consola. Red Dead Redemption 2 tardó algo más de un año. Es contexto, no una promesa.</p>
<h3>Y el rendimiento</h3><p>PC Gamer recoge que Rockstar ha dicho que ni siquiera la PS5 Pro puede ejecutar la simulación del juego a más fotogramas por segundo, y que el objetivo en consola es de 30.</p>
<h2>¿Habrá GTA Online en GTA VI?</h2>
<div class="th"><span class="bd t">Sin anunciar</span> Rockstar no ha dado ningún detalle oficial sobre un modo online de GTA VI. Lo que circula son filtraciones y declaraciones de terceros, sin confirmar.</div>
<p>Mientras tanto, <strong>GTA Online</strong> de GTA V sigue activo. Salió el 1 de octubre de 2013, a las dos semanas del juego base.</p>
<h2>¿Y Nintendo Switch 2?</h2><p>Según Red Bull, no hay prevista una versión para Switch 2.</p>
<p><a class="btn" href="/noticias-rumores.html">Rumores y teorías</a><a class="btn o" href="/juego-gta-v-vs-gta-vi.html">GTA V vs GTA VI</a><a class="btn o" href="/extras-faq.html">Preguntas frecuentes</a></p>
{src_links([("IBTimes: qué está confirmado de la versión de PC", "https://www.ibtimes.co.uk/gta-vi-pc-release-early-2027-report-1833680"), ("PC Gamer: cobertura del lanzamiento", "https://www.pcgamer.com/games/live/news/grand-theft-auto-6-live-launch-coverage"), ("Red Bull", "https://www.redbull.com/int-en/gta-6-gta-5-key-differences")])}
{share_block("/juego-pc-y-online.html")}'''
    ld = [faq_ld([('¿Hay versión de PC de GTA VI?', 'Rockstar no ha anunciado una versión de PC. Un informe sin confirmar de GamesBeat habla de principios de 2027.'), ('¿Tendrá GTA VI modo online?', 'Rockstar no ha dado detalles oficiales de un modo online para GTA VI.')])]
    add_page('juego-pc-y-online.html', 'GTA VI en PC y GTA Online: qué se sabe', '¿Sale GTA VI en PC? ¿Habrá modo online? Lo confirmado por Rockstar, lo que son informes sin confirmar y el precedente de GTA V.', body, 'Juego', [('/juego.html', 'Juego'), (None, 'PC y online')], og='/galeria-10.webp', ld=ld)

    # --- Música
    stations = [('Afro Bank FM', 'Amapiano, clásicos africanos y 3-step, con Burna y Palmsy.'), ('Back Country', 'Country renegado para ir en lancha, con MW y Delta Dawne.'), ('Circoloco Records', ''), ('Cocoteo', ''), ('The Chamber', ''), ('Flash FM', ''), ('Dirty South Classics', '')]
    st = ''.join(f'<li><b>{n}</b>{(" · " + d) if d else ""}</li>' for n, d in stations)
    artists = ['Justice', 'Dua Lipa', 'Lana Del Rey', 'Playboi Carti', 'Arca', 'Fred again..', 'PinkPantheress', 'Travis Scott', 'Kali Uchis', 'Zara Larsson', 'Rina Sawayama', 'Gunna', 'Jennie']
    body = f'''<h1>La banda sonora de GTA VI</h1><p class="lead">Un álbum con 34 canciones, una partitura original y una radio que se escucha hasta a pie.</p>
<div class="two" style="margin:22px 0"><div class="disc" style="max-width:380px"><img src="/album.webp" width="900" height="900" alt="Portada de Grand Theft Auto VI: The Album"></div>
<div><h2 style="margin-top:0">The Album</h2><p>«Grand Theft Auto VI: The Album» salió el 19 de noviembre junto al juego y reúne 34 canciones. Rockstar también ha puesto a la venta ediciones en vinilo y CD.</p>
<div class="artists">{"".join(f"<span>{a}</span>" for a in artists)}</div><p class="src">Selección de artistas citados por la prensa musical (DJ Mag, Complex, GamesBeat). La lista completa está en la web de Rockstar.</p></div></div>
<h2>La partitura de Justice</h2><p>El dúo francés Justice firma la música original del juego. Además aparecen en el álbum con dos temas: «Flower in a Hurricane», con Tame Impala, SZA y King Gizzard &amp; the Lizard Wizard, y «Starting From Zero», con Michael McDonald.</p>
<h2>La radio</h2><p>La web oficial de Rockstar lista estas emisoras, y cada una se puede escuchar en una vista previa:</p><ul class="stl">{st}</ul>
<p>Según Red Bull, la radio también se escucha a pie con el móvil y los auriculares, y los pódcast a la carta son una novedad en la serie.</p>
<h2>La música de esta web</h2><p>Mientras navegas suena música ambiental de terceros: <em>Ambient</em> de Monume, <em>Slowed Reverb Dark Trap</em> de IceDavidBeats y <em>Dark 80s Sci-Fi Atmosphere</em> de Universfield. No es música del juego. Puedes pausarla o bajarle el volumen en la barra de arriba, y la web recordará tu elección.</p>
<p><a class="btn" href="https://www.rockstargames.com/VI/music" target="_blank" rel="noopener">Escuchar en Rockstar</a><a class="btn o" href="/noticias-the-album.html">La noticia de The Album</a></p>
{src_links([("Rockstar Games: música de GTA VI", "https://www.rockstargames.com/VI/music"), ("DJ Mag: lista del álbum", "https://djmag.com/news/full-gta-vi-album-tracklist-revealed-featuring-justice-arca-fcukers-more"), ("Red Bull", "https://www.redbull.com/int-en/gta-6-gta-5-key-differences")])}
{share_block("/musica.html")}'''
    add_page('musica.html', 'Banda sonora de GTA VI: The Album y la radio', 'La música de GTA VI: The Album con 34 canciones, la partitura original de Justice y las emisoras de radio del juego.', body, 'Música', [(None, 'Música')], og='/album.webp')

    # --- Quiz
    body = f'''<h1>Quiz de GTA VI</h1><p class="lead">Nueve preguntas sobre el juego. Cada respuesta incluye el dato, para que aprendas aunque falles.</p>
<div data-mod="quiz" style="margin-top:22px"><div class="qz"></div>{QJSON}</div>
<p class="src" style="margin-top:24px">Todas las preguntas se basan en datos publicados por Rockstar o recogidos en esta web.</p>
{share_block("/extras-quiz.html")}<!--ed--><section class="ed"><h2>Sobre el quiz</h2><p>El quiz está pensado para repasar lo publicado por Rockstar: personajes, regiones y novedades. Las preguntas se basan solo en información oficial.</p><p>Si ves alguna respuesta dudosa, escríbenos y la revisamos.</p><p class="src">Análisis propio de Leonida Files, basado en el material oficial de Rockstar Games. No es información oficial.</p></section><!--/ed-->'''
    add_page('extras-quiz.html', 'Quiz de GTA VI: ¿cuánto sabes?', 'Pon a prueba lo que sabes de GTA VI con nueve preguntas sobre el juego, Leonida, los personajes y la banda sonora.', body, 'Extras', [('/extras.html', 'Extras'), (None, 'Quiz')], og='/galeria-13.webp')

# ------------------------------------------------------------------ aplicar cabecera/pie a las páginas existentes
GENERATED = {'404.html', 'index.html', 'juego-gta-v-vs-gta-vi.html', 'juego-pc-y-online.html', 'musica.html', 'extras-quiz.html'}

def apply_shell():
    n = 0
    for f in sorted(glob.glob(R + '*.html')):
        name = os.path.basename(f)
        if name in GENERATED:
            continue
        s = open(f, encoding='utf-8').read()
        if '<header class="hd">' not in s:
            continue  # redirecciones y 404
        s = re.sub(r'<header class="hd">.*?</header>', lambda m: header(), s, flags=re.S)
        s = re.sub(r'<footer class="ft">.*?(?=<script src="/analytics\.js">)', lambda m: footer() + OVERLAYS, s, flags=re.S)
        s = re.sub(r'/site\.css(\?v=\w+)?', f'/site.css?v={V}', s)
        s = re.sub(r'/site\.js(\?v=\w+)?', f'/site.js?v={V}', s)
        s = s.replace('content="#1a0b33"', 'content="#0a0712"')
        if 'adsbygoogle' not in s and 'noindex' not in s:
            s = s.replace('</head>', ADS_TAGS + '</head>', 1)
        open(f, 'w', encoding='utf-8').write(s)
        n += 1
    return n

def write_indexes():
    ss = json.load(open(R + 'search.json', encoding='utf-8'))
    ss = [x for x in ss if not re.match(r'^/(fr|en)', x['u']) and x['u'] not in {e['u'] for e in SEARCH_EXTRA}]
    ss += SEARCH_EXTRA
    ss[0] = dict(t='GTA VI: noticias, personajes, mapa y GTA V', u='/', d='Portal de fans no oficial de GTA VI: noticias con fuente, personajes, mapa de Leonida, comparativa con GTA V y música.', k='Inicio')
    json.dump(ss, open(R + 'search.json', 'w', encoding='utf-8'), ensure_ascii=False)
    urls = ['/'] + sorted('/' + os.path.basename(f) for f in glob.glob(R + '*.html')
            if os.path.basename(f) not in ('index.html', '404.html') and '<header class="hd">' in open(f, encoding='utf-8').read())
    sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{SITE}{u}</loc><lastmod>{TODAY}</lastmod></url>\n' for u in urls) + '</urlset>\n'
    wr('sitemap.xml', sm)
    return len(ss), len(urls)

def build_404():
    body = ('<h1>Esta página no existe</h1><p class="lead">Puede que el enlace esté roto o que la página se haya movido. Prueba con el buscador (tecla /) o vuelve al inicio.</p>'
            '<p><a class="btn" href="/">Volver al inicio</a><a class="btn o" href="/noticias.html">Ver las noticias</a><a class="btn o" href="/mapas.html">Explorar el mapa</a></p>')
    page = head('Página no encontrada | Leonida Files', 'Esta página no existe.', '/404.html', ads=False) + shell('', body)
    wr('404.html', page.replace('index,follow', 'noindex'))

if __name__ == '__main__':
    build_404()
    build_pages()
    build_home()
    print('páginas con cabecera nueva:', apply_shell())
    print('buscador / sitemap:', write_indexes())
    import optimize  # medidas y carga diferida de imágenes (ver _tools/optimize.py)
    print('imágenes optimizadas en páginas:', optimize.run())
