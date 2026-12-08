/* ==========================================================================
   CONTENIDO DEL PORTAL
   Todo lo que aparece aquí está contrastado con fuentes públicas (Rockstar Games,
   Take-Two Interactive y prensa especializada). Para añadir una noticia, copia un
   bloque de `news`, cambia los campos y guarda. Fechas en formato AAAA-MM-DD.
   Imágenes: ilustraciones originales del proyecto (assets/img), NO material oficial.
   ========================================================================== */
window.GTA_DATA = {

  /* ---------------------------- Noticias ---------------------------- */
  categories: ["Lanzamiento", "Ventas", "Tráilers", "Plataformas", "Mundo"],

  news: [
    {
      id: "n-ventas-dia1", date: "2026-11-20", cat: "Ventas", img: "scene-neon",
      title: "GTA VI factura 3.790 millones de dólares en su primer día",
      summary: "Take-Two calcula 3.790 M$ en ventas minoristas el día del lanzamiento y 32,5 millones de copias vendidas antes de salir. La cifra es una estimación de la propia compañía; analistas externos como Sensor Tower manejaron estimaciones inferiores.",
      source: "AP vía Boston Globe", url: "https://www.bostonglobe.com/2026/11/20/business/grand-theft-auto-first-day-sales/"
    },
    {
      id: "n-pc-online", date: "2026-11-20", cat: "Plataformas", img: "scene-port",
      title: "Sigue sin haber fecha oficial para PC ni para un modo online",
      summary: "Tras el lanzamiento en consolas, los inversores esperan novedades sobre una versión para PC y un componente online. Rockstar no ha confirmado ni lo uno ni lo otro; las fechas que circulan (2027) son estimaciones de analistas, no anuncios oficiales.",
      source: "Reuters (vía GV Wire)", url: "https://gvwire.com/2026/11/20/take-two-shatters-sales-record-as-gta-vi-launches-to-massive-fanfare/"
    },
    {
      id: "n-lanzamiento", date: "2026-11-19", cat: "Lanzamiento", img: "scene-vice-city",
      title: "Grand Theft Auto VI ya está disponible en PS5 y Xbox Series X|S",
      summary: "El juego salió el jueves 19 de noviembre de 2026 a medianoche hora local en cada región, con un lanzamiento escalonado en lugar de un desbloqueo mundial simultáneo.",
      source: "Forbes", url: "https://www.forbes.com/sites/erikkain/2026/11/16/gta-6-release-date-time-ps5-xbox-series-x-download-size-day-one-update/"
    },
    {
      id: "n-precarga", date: "2026-11-16", cat: "Plataformas", img: "scene-keys",
      title: "Precarga: hasta 212 GB según el dispositivo",
      summary: "Antes del estreno, la prensa detalló el espacio requerido para la precarga oficial (hasta 212 GB según la plataforma) y la llegada de parches previos al lanzamiento.",
      source: "Forbes", url: "https://www.forbes.com/sites/erikkain/2026/11/16/gta-6-release-date-time-ps5-xbox-series-x-download-size-day-one-update/"
    },
    {
      id: "n-festival", date: "2026-11-20", cat: "Mundo", img: "scene-beach",
      title: "«GTA VI: The Festival», un fin de semana de música",
      summary: "Según Reuters, la compañía organizó un espectáculo musical durante el fin de semana del estreno con artistas como Cardi B, Metro Boomin y Travis Scott.",
      source: "Reuters (vía GV Wire)", url: "https://gvwire.com/2026/11/20/take-two-shatters-sales-record-as-gta-vi-launches-to-massive-fanfare/"
    },
    {
      id: "n-extended", date: "2026-08-27", cat: "Tráilers", img: "scene-ambrosia",
      title: "«An Extended Look»: nuevo vistazo en Netflix y YouTube",
      summary: "Rockstar estrenó una mirada ampliada al juego el 27 de agosto de 2026, primero en Netflix y después en YouTube. Sensor Tower atribuyó a este avance un fuerte salto en las reservas.",
      source: "Gamer Guides (cronología)", url: "https://www.gamerguides.com/grand-theft-auto-vi/timeline"
    },
    {
      id: "n-reservas", date: "2026-06-25", cat: "Plataformas", img: "scene-kalaga",
      title: "Se abren las reservas de GTA VI para PS5 y Xbox Series X|S",
      summary: "Rockstar y Take-Two anunciaron las reservas a partir del 25 de junio de 2026, con un precio base de 79,99 $ según la nota de prensa recogida por la prensa tecnológica.",
      source: "Make Tech Easier", url: "https://maketecheasier.com/?p=863370"
    },
    {
      id: "n-retraso-nov", date: "2025-11-06", cat: "Lanzamiento", img: "scene-grassrivers",
      title: "Rockstar fija el 19 de noviembre de 2026 como nueva fecha",
      summary: "El estudio comunicó un nuevo retraso desde el 26 de mayo de 2026 y pidió disculpas por la espera, alegando que necesitaba más tiempo para terminar el juego con el nivel de calidad habitual.",
      source: "Rockstar Newswire", url: "https://www.rockstargames.com/newswire/article/ak3ak31a49a221/grand-theft-auto-vi-is-now-set-to-launch-november-19-2026"
    },
    {
      id: "n-regiones", date: "2025-05-06", cat: "Mundo", img: "scene-keys",
      title: "Rockstar presenta las seis grandes zonas de Leonida",
      summary: "Vice City, los Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia y el Parque Nacional Mount Kalaga componen el estado ficticio donde transcurre la historia.",
      source: "Game Informer", url: "https://gameinformer.com/2025/05/06/rockstar-shows-off-six-major-areas-of-vice-city-in-grand-theft-auto-vi"
    },
    {
      id: "n-trailer2", date: "2025-05-06", cat: "Tráilers", img: "scene-vice-city",
      title: "Tráiler 2 y presentación del reparto",
      summary: "El segundo tráiler se centró en Jason y Lucia, y Rockstar detalló a varios personajes del reparto, entre ellos Cal Hampton, Boobie Ike, Raul Bautista y Brian Heder.",
      source: "Game Informer", url: "https://gameinformer.com/2025/05/06/rockstar-details-nine-of-grand-theft-auto-vis-presumably-many-many-characters"
    },
    {
      id: "n-retraso-may", date: "2025-05-02", cat: "Lanzamiento", img: "scene-port",
      title: "Primer retraso: del otoño de 2025 al 26 de mayo de 2026",
      summary: "Rockstar anunció que el juego se retrasaba respecto a su ventana inicial de otoño de 2025, disculpándose por llegar más tarde de lo esperado.",
      source: "Rockstar Newswire", url: "https://www.rockstargames.com/newswire/article/258aa538o412ok/grand-theft-auto-vi-is-now-coming-may-26-2026"
    },
    {
      id: "n-trailer1", date: "2023-12-04", cat: "Tráilers", img: "scene-neon",
      title: "Se publica el primer tráiler y se confirma el nombre oficial",
      summary: "El 4 de diciembre de 2023, adelantándose por una filtración, Rockstar estrenó el primer tráiler y confirmó el nombre Grand Theft Auto VI, con lanzamiento previsto entonces para 2025.",
      source: "GTA Wiki (Fandom)", url: "https://gta.fandom.com/wiki/Grand_Theft_Auto_VI"
    }
  ],

  /* ---------------------------- Personajes ---------------------------- */
  /* Reparto oficial listado por Rockstar. Sin retratos: los avatares son monogramas originales. */
  characters: [
    { id: "lucia", name: "Lucia Caminos", role: "Protagonista jugable", tag: "Protagonista", initials: "LC", hue: 330,
      bio: "Una de las dos protagonistas. De ascendencia hispana, creció entre calles duras y su padre la entrenó para pelear desde niña. Luchar por su familia la llevó a prisión; la historia arranca con ella recuperando la libertad y decidida a perseguir la vida que su madre soñaba.",
      traits: ["Curtida y desconfiada", "Entrenada para luchar", "Recién salida de prisión"] },
    { id: "jason", name: "Jason Duval", role: "Protagonista jugable", tag: "Protagonista", initials: "JD", hue: 25,
      bio: "La otra mitad del dúo protagonista. Quiere una vida tranquila, pero todo se complica. Trabaja para traficantes locales y vive sin pagar alquiler en una propiedad de Brian Heder. Conocer a Lucia puede ser lo mejor o lo peor que le pase.",
      traits: ["Pasado en el ejército, según el último tráiler", "Busca una vida mejor", "Leal a sus amigos"] },
    { id: "cal", name: "Cal Hampton", role: "Amigo de Jason · Asociado de Brian", tag: "Secundario", initials: "CH", hue: 190,
      bio: "Amigo de Jason y colega de Brian. Aficionado a las conspiraciones, se siente más seguro en casa escuchando las comunicaciones de la Guardia Costera con unas cervezas. La «paranoia casual», dice Rockstar, ama la compañía.",
      traits: ["Conspiranoico", "Techie de la banda", "Casero y desconfiado"] },
    { id: "brian", name: "Brian Heder", role: "Casero y contrabandista veterano", tag: "Secundario", initials: "BH", hue: 45,
      bio: "Veterano del contrabando en los Keys. Deja que Jason viva en una de sus propiedades sin alquiler a cambio de ayudar con trabajos de presión local y de pasarse de vez en cuando por la sangría de Lori.",
      traits: ["Contrabandista de la vieja escuela", "Casado con Lori", "Dueño de varias propiedades"] },
    { id: "lori", name: "Lori Heder", role: "Esposa de Brian", tag: "Secundario", initials: "LH", hue: 140,
      bio: "Mujer de Brian Heder. Según la prensa especializada, gestiona junto a él el negocio de contrabando. Aparece en el material oficial compartiendo mesa con Jason y Lucia.",
      traits: ["Socia de Brian", "Anfitriona de la casa"] },
    { id: "raul", name: "Raul Bautista", role: "Atracador de bancos veterano", tag: "Secundario", initials: "RB", hue: 270,
      bio: "Atracador de bancos veterano, carismático y astuto, siempre en busca de talento dispuesto a asumir los riesgos que dan las mayores recompensas. Su lema es que un profesional se adapta, pero su imprudencia sube la apuesta con cada golpe.",
      traits: ["Encantador y calculador", "Cada vez más imprudente", "Reclutador de talento"] },
    { id: "boobie", name: "Boobie Ike", role: "Empresario · leyenda de Vice City", tag: "Secundario", initials: "BI", hue: 350,
      bio: "Una leyenda de Vice City que convirtió el dinero de la calle en un imperio legítimo. Su socio en los negocios es Dre'Quan Priest.",
      traits: ["Empresario", "Presencia en la escena musical", "Socio de Dre'Quan"] },
    { id: "dre", name: "Dre'Quan Priest", role: "Magnate de la música", tag: "Secundario", initials: "DP", hue: 210,
      bio: "Magnate musical y socio de Boobie Ike. Ambos aparecen vinculados al mundo de la música de Vice City, donde figura el sello Only Raw Records.",
      traits: ["Industria musical", "Socio de Boobie Ike"] },
    { id: "dimez", name: "Real Dimez", role: "Dúo de rap (Bae-Luxe y Roxy)", tag: "Secundario", initials: "RD", hue: 305,
      bio: "Bae-Luxe y Roxy, amigas desde el instituto, son un dúo de rap muy volcado en las redes sociales. Un éxito con el rapero local DWNPLY las catapultó hace cinco años; ahora, tras muchos problemas, están en Only Raw Records con la esperanza de repetir.",
      traits: ["Fama en redes", "Amigas de instituto", "Firmadas por Only Raw Records"] }
  ],

  /* ---------------------------- Mapa ---------------------------- */
  regions: [
    { id: "vice-city", name: "Vice City", inspired: "Miami", color: "#ff2d95", x: 520, y: 330, scene: "scene-vice-city",
      summary: "El núcleo urbano del juego: playas, clubes nocturnos, rascacielos, canales y un puerto de cruceros. Según Rockstar, ha sido reconstruida por completo y ampliada respecto a su versión clásica.",
      highlights: ["Ocean Beach", "Little Cuba", "Vice City Port", "Mercadillo Tisha-Wocka", "Aeropuerto con conexión de tranvía"] },
    { id: "keys", name: "Leonida Keys", inspired: "Florida Keys", color: "#19e3c8", x: 430, y: 548, scene: "scene-keys",
      summary: "Islas tropicales unidas por puentes, al sur de la ciudad. Es el punto de partida de Jason y Lucia, con carreteras sobre el agua, barcos y refugios frente al mar.",
      highlights: ["Piso inicial de los protagonistas", "Carreteras-puente entre islas", "Contrabando y escondites costeros"] },
    { id: "grassrivers", name: "Grassrivers", inspired: "Everglades", color: "#7bd96b", x: 330, y: 400, scene: "scene-grassrivers",
      summary: "Humedales, manglares y ríos de la zona suroeste. Naturaleza salvaje, caimanes y peligros rurales; la prensa apunta a los airboats como vehículos propios de esta región.",
      highlights: ["Manglares y marismas", "Fauna salvaje", "Rutas por canales y aguas poco profundas"] },
    { id: "port-gellhorn", name: "Port Gellhorn", inspired: "Panama City Beach (Florida)", color: "#ff8a3d", x: 240, y: 230, scene: "scene-port",
      summary: "La «costa olvidada» de Leonida: un antiguo destino vacacional en decadencia, con moteles baratos, atracciones cerradas y centros comerciales vacíos junto a un puerto en activo.",
      highlights: ["Moteles baratos", "Atracciones cerradas", "Puerto en activo"] },
    { id: "ambrosia", name: "Ambrosia", inspired: "", color: "#ffd35a", x: 420, y: 220, scene: "scene-ambrosia",
      summary: "El corazón industrial junto al lago Leonida. Rockstar sitúa aquí «la batalla por la salud y la riqueza» del estado; una gran refinería de azúcar domina el horizonte.",
      highlights: ["Lago Leonida", "Refinería de azúcar", "Territorio de bandas moteras"] },
    { id: "kalaga", name: "Mount Kalaga National Park", inspired: "", color: "#a77bff", x: 400, y: 90, scene: "scene-kalaga",
      summary: "Espacio natural al norte con bosques y montañas: más aire libre, vida salvaje y un tono distinto al del resto del mapa.",
      highlights: ["Bosques y montaña", "Vida salvaje", "Escenario natural"] }
  ],

  /* ---------------------------- Vehículos ---------------------------- */
  /* Rockstar NO ha publicado un catálogo oficial. Las listas de fans mezclan filtraciones,
     por eso aquí solo hay categorías vistas en material oficial o recogidas por prensa. */
  vehicles: [
    { id: "coches", name: "Coches", icon: "car", level: "oficial",
      text: "Los tráilers muestran coches de todo tipo por las calles de Vice City y Leonida: persecuciones, atracos y conducción de ciudad bajo el sol." },
    { id: "motos", name: "Motos", icon: "bike", level: "oficial",
      text: "Las motos aparecen de forma destacada en el material oficial, incluidas escenas con Jason sobre dos ruedas." },
    { id: "barcos", name: "Lanchas y barcos", icon: "boat", level: "oficial",
      text: "En los Keys, Rockstar enseña carreteras sobre el agua, barcos, contrabandistas y escondites en la costa. El puerto de Vice City recibe cruceros." },
    { id: "airboats", name: "Airboats", icon: "airboat", level: "prensa",
      text: "La prensa especializada señala los airboats como vehículo pensado para los humedales de Grassrivers, con fondo plano para aguas someras." },
    { id: "kayak", name: "Kayak", icon: "kayak", level: "oficial",
      text: "El material oficial deja ver que se podrá hacer kayak, una forma tranquila de recorrer la costa y los canales." },
    { id: "tranvia", name: "Tranvía", icon: "tram", level: "prensa",
      text: "Según la prensa, un tranvía conecta el aeropuerto de Vice City, y las regiones se enlazan por autopistas, vías de agua y puentes." }
  ],

  /* ---------------------------- Tráilers ---------------------------- */
  trailers: [
    { id: "t1", date: "2023-12-04", title: "Tráiler 1", scene: "scene-neon",
      text: "El primer vistazo: confirmó el nombre oficial del juego y su regreso a Vice City, con el tono soleado y salvaje de Leonida." ,
      url: "https://www.rockstargames.com/VI" , label: "Ver en la web oficial" },
    { id: "t2", date: "2025-05-06", title: "Tráiler 2", scene: "scene-vice-city",
      text: "Presenta a Jason y Lucia en acción y nuevas zonas de Leonida, junto con la presentación del reparto y de las seis regiones.",
      url: "https://www.rockstargames.com/VI", label: "Ver en la web oficial" },
    { id: "t3", date: "2026-08-27", title: "An Extended Look", scene: "scene-ambrosia",
      text: "Una mirada ampliada al juego, estrenada primero en Netflix y después en YouTube.",
      url: "https://www.rockstargames.com/VI", label: "Ver en la web oficial" }
  ],
  videoLinks: [
    { title: "Rockstar Games · Newswire", text: "Todos los comunicados y tráilers oficiales, de primera mano.", url: "https://www.rockstargames.com/newswire" },
    { title: "Sitio oficial de Grand Theft Auto VI", text: "Personajes, zonas, capturas y vídeos publicados por Rockstar.", url: "https://www.rockstargames.com/VI" },
    { title: "Canal de Rockstar Games en YouTube", text: "Donde se estrenan los tráilers y los avances.", url: "https://www.youtube.com/@RockstarGames" }
  ],

  /* ---------------------------- Galería (arte original) ---------------------------- */
  gallery: [
    { src: "scene-vice-city", title: "Vice City al atardecer", cap: "Skyline de neón y sol retro." },
    { src: "scene-keys", title: "Las islas", cap: "Puentes y palmeras sobre el mar." },
    { src: "scene-grassrivers", title: "Humedales de noche", cap: "Manglares y luciérnagas." },
    { src: "scene-port", title: "El puerto", cap: "Grúas y contenedores de colores." },
    { src: "scene-ambrosia", title: "Refinería junto al lago", cap: "Chimeneas bajo la luna." },
    { src: "scene-kalaga", title: "Montañas y pinar", cap: "Aire libre y silencio." },
    { src: "scene-neon", title: "Avenida de neón", cap: "Estelas de luz sobre el asfalto." },
    { src: "scene-beach", title: "Amanecer en la playa", cap: "Una calma que no durará." }
  ],

  /* ---------------------------- Guías ---------------------------- */
  guideTabs: [
    { id: "curiosidades", label: "Curiosidades" },
    { id: "universo", label: "Universo GTA" },
    { id: "rapidas", label: "Guías rápidas" },
    { id: "rockstar", label: "Rockstar Games" }
  ],
  guides: {
    curiosidades: [
      { h: "Vice City tiene 24 años de historia", p: "La ciudad nació como una versión ficticia de Miami en Grand Theft Auto: Vice City (2002). Ahora vuelve ambientada en la actualidad y dentro del estado ficticio de Leonida." },
      { h: "Una protagonista sin opción alternativa", p: "La prensa destaca a Lucia Caminos como la primera protagonista femenina no opcional de la saga principal, junto a Jason Duval." },
      { h: "Tres fechas de salida en dos años", p: "El juego pasó de la ventana de otoño de 2025 al 26 de mayo de 2026 y, finalmente, al 19 de noviembre de 2026, fecha en que salió." },
      { h: "Un lanzamiento que no es simultáneo", p: "Rockstar eligió la medianoche local de cada región, así que cada país empezó a jugar en su propio momento." },
      { h: "La mayor salida de entretenimiento, según Take-Two", p: "La compañía habla de 3.790 millones de dólares en el primer día y 32,5 millones de copias vendidas antes del estreno. Son cifras de la propia editora." },
      { h: "Una nota casi perfecta", p: "El juego debutó con un 99 en Metacritic, igualando el máximo histórico de la plataforma." }
    ],
    universo: [
      { h: "Vice City", p: "Primera visita en 2002. Su estética de neones, palmeras y los años 80 marcó el tono de la saga y sigue siendo su ciudad más querida." },
      { h: "Liberty City", p: "La ciudad inspirada en Nueva York aparece en el pasado de Lucia, que creció en sus calles, lo que conecta esta entrega con el resto del universo." },
      { h: "Los números de la saga", p: "Take-Two cifra la serie en casi 480 millones de unidades vendidas, de las que Grand Theft Auto V acumula cerca de 235 millones desde 2013." },
      { h: "Trece años de espera", p: "Es la primera entrega numerada desde Grand Theft Auto V (2013). Rockstar confirmó oficialmente el desarrollo del siguiente juego en febrero de 2022." }
    ],
    rapidas: [
      { h: "Dónde y cuándo jugar", p: "Disponible desde el 19 de noviembre de 2026 en PlayStation 5 y Xbox Series X|S. No hay fecha oficial para PC." },
      { h: "Cómo está organizado el mapa", p: "Seis zonas: Vice City (urbana), Leonida Keys (islas), Grassrivers (humedales), Port Gellhorn (costa decadente), Ambrosia (industrial) y Mount Kalaga (naturaleza)." },
      { h: "Quién es quién en 30 segundos", p: "Jason y Lucia son los protagonistas. Brian y Lori Heder son su entorno en los Keys; Cal es el amigo conspiranoico; Raul, el atracador; y Boobie Ike, Dre'Quan y Real Dimez forman la escena musical y empresarial." },
      { h: "Antes de comprar", p: "Comprueba siempre la edición, el precio y el espacio en disco (la precarga llegó a pedir hasta 212 GB) en tu tienda: PlayStation Store, Microsoft Store o Rockstar Games Store." },
      { h: "Cómo distinguir lo oficial de lo filtrado", p: "Fíate de Rockstar Newswire y de la nota de Take-Two. Las listas de coches o mapas «completos» de terceros suelen mezclar filtraciones y especulación." }
    ],
    rockstar: [
      { h: "Origen", p: "Rockstar Games se formó en diciembre de 1998 cuando Take-Two Interactive adquirió los activos de la editora británica BMG Interactive. DMA Design, el estudio original de Grand Theft Auto, estaba en esa operación." },
      { h: "Rockstar North", p: "El estudio escocés que desarrolló Grand Theft Auto III, el juego que puso a la compañía en el mapa, y que lidera la saga desde entonces." },
      { h: "Más allá de GTA", p: "En su catálogo figuran Red Dead Redemption, Max Payne 3, Bully, Manhunt, The Warriors o Midnight Club." },
      { h: "Dónde seguirles", p: "El Newswire de Rockstar es la fuente de referencia para cualquier anuncio oficial de Grand Theft Auto VI." }
    ]
  },

  /* ---------------------------- Fuentes citadas en la web ---------------------------- */
  sources: [
    { n: "Rockstar Games · Newswire", u: "https://www.rockstargames.com/newswire" },
    { n: "Rockstar Games · GTA VI", u: "https://www.rockstargames.com/VI" },
    { n: "Take-Two (cifras de lanzamiento vía AP)", u: "https://www.bostonglobe.com/2026/11/20/business/grand-theft-auto-first-day-sales/" },
    { n: "Reuters vía GV Wire", u: "https://gvwire.com/2026/11/20/take-two-shatters-sales-record-as-gta-vi-launches-to-massive-fanfare/" },
    { n: "Forbes · fecha, hora y precarga", u: "https://www.forbes.com/sites/erikkain/2026/11/16/gta-6-release-date-time-ps5-xbox-series-x-download-size-day-one-update/" },
    { n: "Game Informer · reparto y regiones", u: "https://gameinformer.com/2025/05/06/rockstar-details-nine-of-grand-theft-auto-vis-presumably-many-many-characters" }
  ]
};
