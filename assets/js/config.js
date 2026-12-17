/* ==========================================================================
   FJFORGE STUDIOS — CONTENIDO DE LA WEB
   --------------------------------------------------------------------------
   Este es el único archivo que necesitas editar: enlaces, arenas, globos,
   vídeos, proyectos, devlogs y todos los textos en español e inglés.

   Busca REEMPLAZAR para ver los enlaces que faltan. Mientras un enlace siga
   vacío, la web no lo enseña: el visitante nunca ve un botón que no funciona.
   ========================================================================== */

const CONFIG = {

  /* 1. MARCA --------------------------------------------------------------- */
  brand: {
    name: "FJForge Studios",
  },

  /* 2. ENLACES --------------------------------------------------------------
     Pega la URL completa entre las comillas. Vacío = no se muestra.          */
  links: {
    play: "https://www.roblox.com/es/games/137413547380657/Balloon-Royale",
    group: "",   // REEMPLAZAR: grupo de Roblox
    discord: "", // REEMPLAZAR
    instagram: "https://www.instagram.com/fjforge_studios/",
    youtube: "https://www.youtube.com/@FJForgeStudios",
    tiktok: "",  // REEMPLAZAR
    x: "",       // REEMPLAZAR

    // Formspree, Getform, Basin… Vacío = el formulario de candidaturas no se muestra.
    formEndpoint: "",
  },

  /* 3. ARENAS --------------------------------------------------------------- */
  arenas: [
    {
      id: "templo",
      video: "assets/video/arena-templo.mp4",
      poster: "assets/img/arena-templo.jpg",
      name: { es: "Templo en ruinas", en: "Ruined temple" },
      text: {
        es: "Una pirámide de tres pisos. Los bloques avisan en amarillo y se derrumban piso a piso, hasta la muerte súbita bajo el sol de oro.",
        en: "A three-tier pyramid. Blocks flash yellow, then crumble tier by tier until sudden death under the golden sun.",
      },
    },
    {
      id: "caramelo",
      video: "assets/video/arena-caramelo.mp4",
      poster: "assets/img/arena-caramelo.jpg",
      name: { es: "Archipiélago de caramelo", en: "Candy archipelago" },
      text: {
        es: "Una isla central y cuatro islitas unidas por puentes de barquillo. Las islitas tiemblan y caen con puente incluido.",
        en: "A central island and four islets joined by wafer bridges. The islets shake and drop, bridge and all.",
      },
    },
    {
      id: "isla",
      video: "assets/video/arena-isla.mp4",
      poster: "assets/img/arena-isla.jpg",
      name: { es: "Isla clásica", en: "Classic island" },
      text: {
        es: "Césped, bombillas y ningún sitio donde esconderse. El anillo amarillo marca hasta dónde va a encoger.",
        en: "Grass, light bulbs and nowhere to hide. The yellow ring shows how far it is about to shrink.",
      },
    },
  ],

  /* 4. GLOBOS ----------------------------------------------------------------
     Datos tomados de src/shared/BalloonCatalog.luau. Las imágenes están en
     assets/img/skins/<id>.jpg y <id>-mini.jpg.                               */
  rarities: {
    comun:      { color: "#c6cdd8", name: { es: "Común", en: "Common" } },
    pococomun:  { color: "#6fe08a", name: { es: "Poco común", en: "Uncommon" } },
    raro:       { color: "#7cc0ff", name: { es: "Raro", en: "Rare" } },
    epico:      { color: "#d3a6ff", name: { es: "Épico", en: "Epic" } },
    legendario: { color: "#ffc83a", name: { es: "Legendario", en: "Legendary" } },
    dorado:     { color: "#ffdf6b", name: { es: "Dorado", en: "Golden" } },
  },
  abilities: {
    impulso:    { cooldown: 10, name: { es: "Impulso", en: "Boost" }, text: { es: "Corres un 45 % más rápido durante 2 segundos.", en: "Run 45% faster for 2 seconds." } },
    salto:      { cooldown: 10, name: { es: "Salto Nube", en: "Cloud Jump" }, text: { es: "Un gran salto vertical para esquivar golpes.", en: "A huge vertical jump to dodge hits." } },
    escudo:     { cooldown: 14, name: { es: "Escudo Burbuja", en: "Bubble Shield" }, text: { es: "Durante 1,5 segundos los empujones te afectan un 80 % menos.", en: "For 1.5 seconds, pushes affect you 80% less." } },
    pegajoso:   { cooldown: 12, name: { es: "Pegajoso", en: "Sticky" }, text: { es: "Tu próximo golpe ralentiza al rival un 40 % durante 2 segundos.", en: "Your next hit slows your rival by 40% for 2 seconds." } },
    helada:     { cooldown: 15, name: { es: "Aura Helada", en: "Frost Aura" }, text: { es: "Los rivales cercanos se mueven a la mitad de velocidad durante 1,5 segundos.", en: "Nearby rivals move at half speed for 1.5 seconds." } },
    iman:       { cooldown: 14, name: { es: "Imán", en: "Magnet" }, text: { es: "Atrae con fuerza hacia ti al rival más cercano.", en: "Yanks the closest rival towards you." } },
    agujero:    { cooldown: 18, name: { es: "Agujero Negro", en: "Black Hole" }, text: { es: "Atrae hacia ti a todos los rivales cercanos.", en: "Pulls every nearby rival towards you." } },
    destello:   { cooldown: 14, name: { es: "Destello", en: "Flash" }, text: { es: "Te teletransportas hacia delante. Cuidado con el borde.", en: "Teleport forward. Mind the edge." } },
    espejo:     { cooldown: 18, name: { es: "Espejo", en: "Mirror" }, text: { es: "Durante 1,2 segundos, quien te golpee sale despedido en tu lugar.", en: "For 1.2 seconds, whoever hits you gets launched instead." } },
    rayo:       { cooldown: 18, name: { es: "Rayo", en: "Lightning" }, text: { es: "Marcas un punto delante de ti y cae un rayo que lanza por los aires.", en: "Mark a spot ahead and call down a bolt that sends rivals flying." } },
    onda:       { cooldown: 20, name: { es: "Onda Real", en: "Royal Wave" }, text: { es: "Una onda empuja a todos los rivales que tengas alrededor.", en: "A wave pushes back every rival around you." } },
    supernova:  { cooldown: 22, name: { es: "Supernova", en: "Supernova" }, text: { es: "Cargas durante 1 segundo y explotas con un empujón enorme.", en: "Charge for 1 second, then explode with a massive push." } },
  },
  skins: [
    { id: "fenix", rarity: "legendario", ability: "supernova", name: { es: "Fénix", en: "Phoenix" } },
    { id: "sol", rarity: "legendario", ability: "supernova", name: { es: "Sol Radiante", en: "Radiant Sun" } },
    { id: "planeta", rarity: "legendario", ability: "agujero", name: { es: "Planeta", en: "Planet" } },
    { id: "arcoiris", rarity: "legendario", ability: "destello", name: { es: "Arcoíris", en: "Rainbow" } },
    { id: "corona", rarity: "legendario", ability: "onda", name: { es: "Corona Dorada", en: "Golden Crown" } },
    { id: "cielo_oro", rarity: "dorado", ability: "salto", name: { es: "Cielo Dorado", en: "Golden Sky" } },
    { id: "chicle_oro", rarity: "dorado", ability: "pegajoso", name: { es: "Chicle Dorado", en: "Golden Bubblegum" } },
    { id: "tormenta", rarity: "epico", ability: "rayo", name: { es: "Tormenta", en: "Storm" } },
    { id: "galaxia", rarity: "epico", ability: "agujero", name: { es: "Galaxia", en: "Galaxy" } },
    { id: "disco", rarity: "epico", ability: "espejo", name: { es: "Bola Disco", en: "Disco Ball" } },
    { id: "iman", rarity: "raro", ability: "iman", name: { es: "Imán", en: "Magnet" } },
    { id: "escarcha", rarity: "raro", ability: "helada", name: { es: "Escarcha", en: "Frost" } },
    { id: "sandia", rarity: "pococomun", ability: "pegajoso", name: { es: "Sandía", en: "Watermelon" } },
    { id: "menta", rarity: "pococomun", ability: "escudo", name: { es: "Menta Rayada", en: "Striped Mint" } },
    { id: "cielo", rarity: "comun", ability: "salto", name: { es: "Cielo", en: "Sky" } },
    { id: "clasico", rarity: "comun", ability: "impulso", name: { es: "Clásico", en: "Classic" } },
  ],

  /* 5. VÍDEOS ---------------------------------------------------------------- */
  videos: [
    { id: "trailer", src: "assets/video/trailer.mp4", poster: "assets/img/trailer.jpg", length: "0:48", title: { es: "Tráiler oficial", en: "Official trailer" } },
    { id: "short-1", vertical: true, src: "assets/video/short-1.mp4", poster: "assets/img/short-1.jpg", length: "0:18", title: { es: "¿Cuántas veces vuela este bot?", en: "How many times does this bot fly?" } },
    { id: "short-2", vertical: true, src: "assets/video/short-2.mp4", poster: "assets/img/short-2.jpg", length: "0:22", title: { es: "¿Con cuál te quedas?", en: "Which one do you keep?" } },
    { id: "short-3", vertical: true, src: "assets/video/short-3.mp4", poster: "assets/img/short-3.jpg", length: "0:16", title: { es: "¿Qué poder eliges?", en: "Which power do you choose?" } },
  ],

  /* 6. OTROS PROYECTOS ------------------------------------------------------- */
  projects: [
    {
      name: { es: "Roll a Mutant", en: "Roll a Mutant" },
      status: { es: "En desarrollo", en: "In development" },
      image: "assets/img/roll-a-mutant-art.svg",
      text: {
        es: "Tira, muta y colecciona. Un simulador con rarezas, eventos y mutaciones absurdas.",
        en: "Roll, mutate and collect. A simulator with rarities, events and absurd mutations.",
      },
    },
    {
      name: { es: "Proyecto 03", en: "Project 03" },
      status: { es: "En concepto", en: "In concept" },
      text: {
        es: "Todavía sin nombre. Exploramos cooperación asimétrica y físicas exageradas.",
        en: "No name yet. We're exploring asymmetric co-op and exaggerated physics.",
      },
    },
  ],

  /* 7. NOVEDADES -------------------------------------------------------------
     Salen en este orden. body: párrafos en ES y EN.                          */
  devlogs: [
    {
      id: "balloon-royale-launch",
      date: { es: "13 dic 2026", en: "Dec 13, 2026" },
      tag: { es: "Lanzamiento", en: "Launch" },
      title: {
        es: "¡Balloon Royale ya está disponible en Roblox!",
        en: "Balloon Royale is out now on Roblox!",
      },
      excerpt: {
        es: "Tres arenas, quince habilidades y un solo globo en pie. Nuestro primer juego ya se puede jugar gratis en Roblox.",
        en: "Three arenas, fifteen abilities, and only one balloon left standing. Our first game is now free to play on Roblox.",
      },
      cover: "assets/img/arena-isla.jpg",
      body: {
        es: [
          "Después de meses en la forja, Balloon Royale ya está publicado en Roblox. Entra, elige tu globo y empuja a todos al vacío antes de que la plataforma desaparezca bajo tus pies.",
          "El lanzamiento incluye las tres arenas (isla clásica, archipiélago de caramelo y templo en ruinas), los tres tipos de globo, las 15 habilidades, el tutorial, el lobby con cápsulas y taquilla, misiones, racha diaria y pase de temporada.",
          "Estos primeros días son clave: estamos leyendo cada comentario y preparando la primera actualización con correcciones y novedades. Si encuentras un bug o tienes una idea, escríbenos por Instagram.",
        ],
        en: [
          "After months in the forge, Balloon Royale is now live on Roblox. Jump in, pick your balloon, and push everyone into the void before the platform disappears beneath your feet.",
          "Launch includes all three arenas (classic island, candy archipelago, and ruined temple), the three balloon types, 15 abilities, the tutorial, the lobby with capsules and a locker, quests, daily streaks, and a seasonal pass.",
          "These first days matter most: we're reading every comment and preparing the first update with fixes and new content. If you find a bug or have an idea, message us on Instagram.",
        ],
      },
    },
    {
      id: "roll-a-mutant-prototype",
      date: { es: "12 nov 2026", en: "Nov 12, 2026" },
      tag: { es: "En desarrollo", en: "In development" },
      title: {
        es: "El primer prototipo de Roll a Mutant ya rueda",
        en: "The first Roll a Mutant prototype is already rolling",
      },
      excerpt: {
        es: "Tiradas, rarezas y una curva de pity que respeta tu tiempo. Así está tomando forma nuestro próximo simulador.",
        en: "Rolls, rarities, and a pity curve that respects your time. Here's how our next simulator is taking shape.",
      },
      cover: "assets/img/roll-a-mutant-art.svg",
      body: {
        es: [
          "El primer prototipo jugable de Roll a Mutant ya está en marcha. Durante las últimas semanas hemos probado el núcleo: una tirada, una mutación y una decisión. Si esa decisión no es divertida en los primeros diez segundos, no merece pasar al siguiente prototipo.",
          "El sistema de rarezas usa una curva con pity suave: nunca vas a estar más de 40 tiradas sin una mutación épica. No es caridad, es ritmo. Queremos que cada sesión termine con algo nuevo, aunque solo hayas jugado veinte minutos.",
          "Lo siguiente es el arte: estamos explorando un look de laboratorio abandonado con dados gigantes y mutaciones que se salen del frasco. Si quieres probarlo antes que nadie, síguenos en Instagram.",
        ],
        en: [
          "The first playable Roll a Mutant prototype is underway. Over the past few weeks we've been testing the core: one roll, one mutation, one decision. If that decision isn't fun in the first ten seconds, it doesn't deserve the next prototype.",
          "The rarity system uses a soft pity curve: you'll never go more than 40 rolls without an epic mutation. It isn't charity, it's pacing. We want every session to end with something new, even if you only played for twenty minutes.",
          "Next up is art: we're exploring an abandoned-lab look with giant dice and mutations spilling out of the jar. If you want to test it before anyone else, follow us on Instagram.",
        ],
      },
    },
    {
      id: "balloon-v14",
      date: { es: "30 oct 2026", en: "Oct 30, 2026" },
      tag: { es: "Desarrollo", en: "Devlog" },
      title: {
        es: "Las tres arenas de Balloon Royale ya están terminadas",
        en: "All three Balloon Royale arenas are finished",
      },
      excerpt: {
        es: "Isla clásica, archipiélago de caramelo y templo en ruinas. Las tres rotan en cada ronda y ya se pueden jugar de principio a fin.",
        en: "Classic island, candy archipelago, and ruined temple. All three rotate every round and can now be played end to end.",
      },
      cover: "assets/img/arena-templo.jpg",
      body: {
        es: [
          "Las tres arenas de Balloon Royale están terminadas y ya rotan automáticamente en cada ronda: la isla clásica que se encoge en círculo, el archipiélago de caramelo donde los puentes van cayendo y el templo en ruinas con sus tres pisos que se derrumban por fases.",
          "El templo es la más ambiciosa: estatuas guardianas, cascadas y un sol de oro que se enciende durante la muerte súbita. También están listos los tres tipos de globo, las 15 habilidades y los bots que completan las partidas cuando faltan jugadores.",
          "Queda la recta final: guardado de datos, compras y pruebas con jugadores reales antes de publicar. Los avances y las fechas de los playtests se anuncian primero en Instagram.",
        ],
        en: [
          "All three Balloon Royale arenas are finished and now rotate automatically every round: the classic island that shrinks in a circle, the candy archipelago where bridges collapse, and the ruined temple with three floors that crumble in phases.",
          "The temple is the most ambitious one: guardian statues, waterfalls, and a golden sun that lights up during sudden death. The three balloon types, 15 abilities, and the bots that fill matches are also ready.",
          "Now comes the final stretch: data saving, purchases, and tests with real players before launch. Progress and playtest dates are announced first on Instagram.",
        ],
      },
    },
    {
      id: "blender-balloons",
      date: { es: "14 oct 2026", en: "Oct 14, 2026" },
      tag: { es: "Arte", en: "Art" },
      title: {
        es: "Cómo modelamos los globos en Blender",
        en: "How we model balloons in Blender",
      },
      excerpt: {
        es: "Del blocking al GLB: el proceso detrás de los globos que dan personalidad a Balloon Royale.",
        en: "From blocking to GLB: the process behind the balloons that give Balloon Royale its personality.",
      },
      cover: "assets/img/coleccion.jpg",
      body: {
        es: [
          "Cada globo empieza como una idea en una servilleta y termina como un modelo optimizado para Roblox. En Blender construimos cuerpo, contorno, brillo, costuras y nudo por separado para poder recolorearlos por rareza sin reexportar el modelo entero.",
          "El truco está en los materiales: usamos una malla base y varias texturas para que un mismo globo pase de normal a dorado sin perder personalidad. El resultado son menos assets, más variedad y tiempos de carga más cortos.",
          "En el próximo devlog enseñaremos el proceso completo, desde el blocking hasta la exportación a GLB.",
        ],
        en: [
          "Every balloon starts as a napkin idea and ends as a model optimized for Roblox. In Blender we build the body, outline, highlight, seams, and knot separately so we can recolor them by rarity without re-exporting the whole model.",
          "The trick is in the materials: we use one base mesh and several textures so the same balloon can go from normal to golden without losing its personality. The result is fewer assets, more variety, and shorter load times.",
          "In the next devlog we'll show the full process, from blocking to GLB export.",
        ],
      },
    },
  ],

  /* 8. ROLES DEL FORMULARIO -------------------------------------------------- */
  roles: [
    { es: "Builder", en: "Builder" },
    { es: "Scripter (Luau)", en: "Scripter (Luau)" },
    { es: "Artista 3D (Blender)", en: "3D Artist (Blender)" },
    { es: "Animador", en: "Animator" },
    { es: "Diseño UI/UX", en: "UI/UX Design" },
    { es: "Creador de contenido", en: "Content creator" },
    { es: "Tester / QA", en: "Tester / QA" },
    { es: "Otro", en: "Other" },
  ],

  /* 9. TEXTOS ----------------------------------------------------------------
     Los dos idiomas deben tener las mismas claves.                           */
  strings: {
    es: {
      meta: {
        title: "Balloon Royale y más juegos de Roblox | FJForge Studios",
        description: "FJForge Studios crea Balloon Royale: lleva un globo, tira a los demás de la isla y sé el último en pie. Gratis en Roblox.",
      },
      a11y: {
        skip: "Saltar al contenido",
        logo: "FJForge Studios, ir al inicio",
        menuOpen: "Abrir menú",
        menuClose: "Cerrar menú",
        mainNav: "Navegación principal",
        lang: "Idioma",
        close: "Cerrar",
        pause: "Pausar vídeo de fondo",
        resume: "Reanudar vídeo de fondo",
        arenas: "Elegir arena",
        skins: "Elegir globo",
        play: "Reproducir",
      },
      nav: { arenas: "Arenas", skins: "Globos", videos: "Vídeos", studio: "Estudio", news: "Novedades", community: "Comunidad", play: "Jugar" },
      hero: {
        title: "El suelo se cae.<br>Tú no.",
        text: "Lleva un globo, empuja a los demás al vacío y aguanta mientras la isla se rompe bajo tus pies. Solo queda uno.",
        trailer: "Ver el tráiler",
        play: "Jugar en Roblox",
        follow: "Seguir en Discord",
        explore: "Ver las arenas",
        soon: "Muy pronto en Roblox, gratis.",
        live: "Ya disponible en Roblox, gratis.",
      },
      arenas: {
        title: "Tres arenas, tres maneras de caer",
        text: "Cambian en cada ronda y ninguna aguanta entera hasta el final.",
        rules: [
          { title: "Un botón para golpear", text: "Se aprende en una ronda. El tutorial dura cuatro pasos." },
          { title: "Otro para tu habilidad", text: "Cada globo trae la suya. Elegir bien el momento lo es todo." },
          { title: "Siempre hay partida", text: "Si falta gente, los bots completan la ronda hasta seis." },
        ],
      },
      skins: {
        title: "26 globos y 15 poderes",
        text: "El globo que llevas decide cómo juegas. Toca uno para ver qué hace.",
        recharge: "Recarga: {n} segundos",
        note: "Aquí ves 16 de los 26. El resto te espera en el juego.",
      },
      videos: { title: "Míralo en movimiento", text: "Gameplay grabado dentro del juego." },
      studio: {
        title: "Hecho a mano en la forja",
        p1: "FJForge Studios nació con una idea sencilla: hacer juegos de Roblox que se sientan hechos a mano. Sin atajos, sin copiar tendencias y sin publicar algo de lo que no estemos orgullosos.",
        p2: "Modelamos en Blender, escribimos Luau y medimos cada decisión con una sola pregunta: ¿esto hace que la siguiente ronda sea mejor?",
        processTitle: "Del yunque al servidor",
        steps: [
          { title: "Idea", text: "Una mecánica que se entienda en diez segundos." },
          { title: "Prototipo", text: "Jugable en días, no en meses." },
          { title: "Pruebas", text: "La comunidad rompe lo que haga falta." },
          { title: "Pulido", text: "Arte, sonido y mil detalles." },
          { title: "Lanzamiento", text: "Y entonces empieza lo bueno." },
        ],
        projectsTitle: "También en el yunque",
      },
      news: { title: "Novedades", read: "Leer" },
      community: {
        title: "Forja con nosotros",
        text: "Buscamos builders, scripters, artistas 3D, animadores, diseñadores de interfaz, creadores de contenido y testers. Si te importa el detalle, queremos conocerte.",
        contact: "Escríbenos por nuestras redes y cuéntanos qué has hecho.",
        formName: "Nombre o alias",
        formNamePlaceholder: "Tu nombre en Roblox",
        formContact: "Email o Discord",
        formContactPlaceholder: "tu@email.com o tu usuario",
        formRole: "¿Qué rol te interesa?",
        formRolePlaceholder: "Selecciona un rol",
        formMessage: "Cuéntanos qué has hecho",
        formMessagePlaceholder: "Portfolio, experiencia, un proyecto que te enorgullezca…",
        formSubmit: "Enviar candidatura",
        formSending: "Enviando…",
        formSent: "Candidatura enviada. Te responderemos al contacto que nos has dejado.",
        formError: "No se pudo enviar. Inténtalo de nuevo o escríbenos por nuestras redes.",
        formPrivacy: "Solo usamos tus datos para responder a tu candidatura. Nada de spam.",
        errorName: "Escribe tu nombre o alias.",
        errorContact: "Escribe un email o Discord válido.",
        errorRole: "Selecciona un rol.",
        errorMessage: "Cuéntanos un poco más (mínimo 10 caracteres).",
      },
      footer: {
        tagline: "Estudio independiente de juegos de Roblox.",
        legalNotice: "Aviso legal",
        privacy: "Privacidad y cookies",
        disclaimer: "FJForge Studios no está afiliado, patrocinado ni respaldado por Roblox Corporation. Roblox es una marca registrada de Roblox Corporation.",
        copyright: "© {year} FJForge Studios. Todos los derechos reservados.",
      },
      legal: {
        title: "Aviso legal",
        paragraphs: [
          "FJForge Studios es un estudio independiente dedicado al desarrollo de videojuegos en la plataforma Roblox. Este sitio web es informativo y no constituye una oferta comercial vinculante.",
          "Roblox y el logotipo de Roblox son marcas registradas de Roblox Corporation. FJForge Studios no está afiliado, patrocinado ni respaldado oficialmente por Roblox Corporation.",
          "Todo el arte, los nombres de juegos, logotipos y textos de este sitio pertenecen a FJForge Studios salvo que se indique lo contrario. No está permitida su reproducción sin autorización.",
          "Para consultas legales, escríbenos por nuestras redes.",
        ],
      },
      privacy: {
        title: "Privacidad",
        paragraphs: [
          "Esta web no te pide datos personales ni tiene formularios activos. Si nos escribes por Instagram o YouTube, se aplica la política de privacidad de esa plataforma.",
          "No vendemos ni compartimos con terceros lo que nos cuentes por mensaje. Puedes pedirnos que lo borremos por la misma vía.",
          "Este sitio no usa cookies de seguimiento ni analítica de terceros por defecto. Si en el futuro añadimos analítica, actualizaremos esta página.",
        ],
      },
    },

    en: {
      meta: {
        title: "Balloon Royale and more Roblox games | FJForge Studios",
        description: "FJForge Studios makes Balloon Royale: carry a balloon, knock everyone off the island and be the last one standing. Free on Roblox.",
      },
      a11y: {
        skip: "Skip to content",
        logo: "FJForge Studios, go to top",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        mainNav: "Main navigation",
        lang: "Language",
        close: "Close",
        pause: "Pause background video",
        resume: "Resume background video",
        arenas: "Choose an arena",
        skins: "Choose a balloon",
        play: "Play",
      },
      nav: { arenas: "Arenas", skins: "Balloons", videos: "Videos", studio: "Studio", news: "News", community: "Community", play: "Play" },
      hero: {
        title: "The floor falls.<br>You don't.",
        text: "Carry a balloon, push everyone else into the void and hold on while the island breaks apart beneath you. Only one is left.",
        trailer: "Watch the trailer",
        play: "Play on Roblox",
        follow: "Follow on Discord",
        explore: "See the arenas",
        soon: "Coming soon to Roblox, free to play.",
        live: "Out now on Roblox, free to play.",
      },
      arenas: {
        title: "Three arenas, three ways to fall",
        text: "They rotate every round, and none of them makes it to the end in one piece.",
        rules: [
          { title: "One button to hit", text: "You'll get it in one round. The tutorial is four steps long." },
          { title: "One for your ability", text: "Every balloon brings its own. Timing is everything." },
          { title: "There's always a match", text: "When players are missing, bots fill the round up to six." },
        ],
      },
      skins: {
        title: "26 balloons and 15 powers",
        text: "The balloon you carry decides how you play. Tap one to see what it does.",
        recharge: "Recharge: {n} seconds",
        note: "These are 16 of the 26. The rest are waiting in the game.",
      },
      videos: { title: "See it in motion", text: "Gameplay recorded inside the game. Videos are in Spanish." },
      studio: {
        title: "Handmade in the forge",
        p1: "FJForge Studios started with a simple idea: make Roblox games that feel handmade. No shortcuts, no chasing trends, and never shipping something we're not proud of.",
        p2: "We model in Blender, write Luau, and measure every decision with one question: does this make the next round better?",
        processTitle: "From anvil to server",
        steps: [
          { title: "Idea", text: "A mechanic you understand in ten seconds." },
          { title: "Prototype", text: "Playable in days, not months." },
          { title: "Playtest", text: "The community breaks whatever it can." },
          { title: "Polish", text: "Art, sound, and a thousand details." },
          { title: "Launch", text: "And then the fun really starts." },
        ],
        projectsTitle: "Also on the anvil",
      },
      news: { title: "News", read: "Read" },
      community: {
        title: "Forge with us",
        text: "We're looking for builders, scripters, 3D artists, animators, UI designers, content creators and testers. If you care about the details, we want to meet you.",
        contact: "Message us on social media and tell us what you've made.",
        formName: "Name or alias",
        formNamePlaceholder: "Your Roblox name",
        formContact: "Email or Discord",
        formContactPlaceholder: "you@email.com or your username",
        formRole: "Which role interests you?",
        formRolePlaceholder: "Select a role",
        formMessage: "Tell us what you've built",
        formMessagePlaceholder: "Portfolio, experience, a project you're proud of…",
        formSubmit: "Send application",
        formSending: "Sending…",
        formSent: "Application sent. We will reply to the contact you left us.",
        formError: "Couldn't send. Try again or message us on social media.",
        formPrivacy: "We only use your data to reply to your application. No spam.",
        errorName: "Enter your name or alias.",
        errorContact: "Enter a valid email or Discord.",
        errorRole: "Select a role.",
        errorMessage: "Tell us a bit more (at least 10 characters).",
      },
      footer: {
        tagline: "Independent Roblox game studio.",
        legalNotice: "Legal notice",
        privacy: "Privacy and cookies",
        disclaimer: "FJForge Studios is not affiliated with, sponsored, or endorsed by Roblox Corporation. Roblox is a trademark of Roblox Corporation.",
        copyright: "© {year} FJForge Studios. All rights reserved.",
      },
      legal: {
        title: "Legal notice",
        paragraphs: [
          "FJForge Studios is an independent studio dedicated to game development on the Roblox platform. This website is informational and does not constitute a binding commercial offer.",
          "Roblox and the Roblox logo are trademarks of Roblox Corporation. FJForge Studios is not affiliated with, sponsored, or endorsed by Roblox Corporation.",
          "All art, game names, logos, and copy on this site belong to FJForge Studios unless stated otherwise. Reproduction without permission is not allowed.",
          "For legal inquiries, message us on social media.",
        ],
      },
      privacy: {
        title: "Privacy",
        paragraphs: [
          "This site doesn't ask for personal data and has no active forms. If you message us on Instagram or YouTube, that platform's privacy policy applies.",
          "We don't sell or share what you tell us in messages. You can ask us to delete it the same way.",
          "This site does not use tracking cookies or third-party analytics by default. If we add analytics in the future, we'll update this page.",
        ],
      },
    },
  },
};
