"""Optimiza las imágenes de las páginas HTML (idempotente: se puede ejecutar varias veces).

- Añade width y height a las <img> locales que no los tengan (evita saltos de diseño).
- Añade loading="lazy" y decoding="async" a todas las imágenes salvo la primera de cada página
  (la que suele verse al abrir) y las que ya tengan loading o fetchpriority.

Si a una imagen le faltan las medidas, se leen del archivo con Pillow (pip install pillow) y se
guardan en _tools/img-dims.json; si Pillow no está instalado, esa imagen se deja como estaba.
Se ejecuta solo al final de build.py, o a mano: python3 _tools/optimize.py
"""
import glob
import json
import os
import re

_B = os.path.dirname(os.path.abspath(__file__))
R = (_B if os.path.exists(os.path.join(_B, 'index.html')) else os.path.join(_B, '..')) + os.sep
DIMS_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'img-dims.json')


def load_dims():
    try:
        with open(DIMS_FILE, encoding='utf-8') as f:
            return json.load(f)
    except (OSError, ValueError):
        return {}


def local_name(src):
    if re.match(r'(https?:|data:|//)', src):
        return None
    return src.split('?')[0].split('#')[0].lstrip('/')


def size_of(name, dims):
    if name in dims:
        return dims[name]
    path = R + name
    if not os.path.exists(path):
        return None
    try:
        from PIL import Image
        with Image.open(path) as im:
            dims[name] = [im.width, im.height]
        return dims[name]
    except Exception:
        return None


def run():
    dims = load_dims()
    touched = 0
    for f in sorted(glob.glob(R + '*.html')):
        s = open(f, encoding='utf-8').read()
        if 'http-equiv="refresh"' in s:
            continue
        seen = [0]

        def fix(m):
            tag = m.group(0)
            src = re.search(r'\ssrc="([^"]+)"', tag)
            if not src:
                return tag  # marcador sin imagen: lo rellena el JavaScript (p. ej. la ampliación de la galería)
            seen[0] += 1
            first = seen[0] == 1
            extra = ''
            if src and ' width=' not in tag and ' height=' not in tag:
                name = local_name(src.group(1))
                wh = size_of(name, dims) if name else None
                if wh:
                    extra += f' width="{wh[0]}" height="{wh[1]}"'
            if not first and ' loading=' not in tag and 'fetchpriority' not in tag:
                extra += ' loading="lazy" decoding="async"'
            if not extra:
                return tag
            return tag[:-1].rstrip('/').rstrip() + extra + '>'

        out = re.sub(r'<img\b[^>]*>', fix, s)
        if out != s:
            open(f, 'w', encoding='utf-8').write(out)
            touched += 1
    if dims:
        try:
            with open(DIMS_FILE, 'w', encoding='utf-8') as fh:
                json.dump(dims, fh, indent=0, sort_keys=True)
        except OSError:
            pass
    return touched


if __name__ == '__main__':
    print('páginas con imágenes optimizadas:', run())
