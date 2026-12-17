#!/usr/bin/env python3
"""Amplía la lista «Información confirmada» de las fichas de personajes con lo que Rockstar cuenta en
https://www.rockstargames.com/VI/only-in-leonida (resumido con palabras propias). Es idempotente."""
import re, os
_B = os.path.dirname(os.path.abspath(__file__))
R = (_B if os.path.exists(os.path.join(_B, 'index.html')) else os.path.join(_B, '..')) + os.sep
SRC = '<p class="src">Fuente: <a href="https://www.rockstargames.com/VI/only-in-leonida" target="_blank" rel="noopener">Rockstar Games, «Only in Leonida»</a>. Resumen propio.</p>'
D = {
 'jason': ['Es uno de los dos protagonistas jugables.', 'Creció entre timadores y delincuentes y sirvió en el Ejército.', 'Después trabajó para traficantes locales de los Cayos de Leonida.', 'Según Rockstar, quiere una vida fácil, pero las cosas no paran de complicarse.', 'Aparece en el Tráiler 2 junto a Lucia.'],
 'lucia': ['Es una de las dos protagonistas jugables.', 'Su padre le enseñó a pelear en cuanto empezó a caminar.', 'Estuvo en la penitenciaría de Leonida y salió, según Rockstar, por pura suerte.', 'Su madre sueña con una vida mejor desde sus tiempos en Liberty City.', 'Aparece en el Tráiler 1, que se publicó el 4 de diciembre de 2023.'],
 'cal': ['Es amigo de Jason y colabora con Brian Heder.', 'Rockstar lo retrata como alguien que vive en «la marea baja de EE. UU.» y es feliz ahí.', 'Se dedica a espiar las comunicaciones de la Guardia Costera.'],
 'boobie': ['Es una leyenda de Vice City con un imperio de inmobiliarias, un club de striptease y un estudio de grabación.', 'Con Dre\'Quan Priest lleva el sello Only Raw Records.'],
 'dequan': ['Empezó como buscavidas y ahora quiere triunfar en la música.', 'Ha fichado a Real Dimez y busca hacerse un hueco en la escena de Vice City.', 'Lleva Only Raw Records junto a Boobie Ike.'],
 'real': ['Es un dúo formado por Bae-Luxe y Roxy, amigas desde el instituto.', 'Su primer gran éxito fue con DWNPLY.', 'Ahora están fichadas por Only Raw Records.'],
 'raul': ['Es un atracador de bancos veterano.', 'Busca talento para golpes arriesgados.'],
 'brian': ['Es un traficante de los Cayos que dirige un astillero con su tercera esposa, Lori.', 'Deja que Jason viva sin pagar alquiler a cambio de su ayuda en extorsiones locales.', 'Cal colabora con él.'],
}
for k, items in D.items():
    f = f'{R}personajes-{k}.html'
    s = open(f, encoding='utf-8').read()
    li = ''.join(f'<li>{i}</li>' for i in items)
    s2, n = re.subn(r'(<div class="ok"><span class="bd">Confirmado</span>)<ul>.*?</ul>', lambda m: m.group(1) + f'<ul>{li}</ul>', s, count=1, flags=re.S)
    if n == 0:
        print('SIN BLOQUE', k); continue
    if 'only-in-leonida' not in s2:
        s2 = s2.replace('<h2>Sigue explorando</h2>', SRC + '<h2>Sigue explorando</h2>', 1)
    open(f, 'w', encoding='utf-8').write(s2)
    print('ok', k, len(items))
