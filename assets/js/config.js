/* ==========================================================================
   FJFORGE STUDIOS — CONFIGURACIÓN CENTRAL DEL SITIO
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que necesitas editar para personalizar la web.
   Aquí viven: enlaces oficiales, métricas, juegos, devlogs, pilares, roles
   de reclutamiento y todos los textos en español e inglés.

   ⚠️  LOS VALORES MARCADOS CON «REEMPLAZAR» SON PLACEHOLDERS DE EJEMPLO.
       Busca la palabra REEMPLAZAR en este archivo y sustituye cada enlace.
   ========================================================================== */

const CONFIG = {

  /* ------------------------------------------------------------------------
     1. MARCA
     ------------------------------------------------------------------------ */
  brand: {
    name: "FJForge Studios",
    shortName: "fjforge",
    founded: 2024,
    email: "hola@fjforge.com", // REEMPLAZAR si usas otro correo
    // Los archivos del logo están en assets/img/. No necesitas cambiarlos.
  },

  /* ------------------------------------------------------------------------
     2. ENLACES OFICIALES
     ------------------------------------------------------------------------
     Sustituye cada URL por la real. Los enlaces que sigan conteniendo
     "00000000" o "XXXX" mostrarán un aviso al visitante en lugar de abrirse.
     ------------------------------------------------------------------------ */
  links: {
    robloxGroup: "https://www.roblox.com/groups/00000000/FJForge-Studios", // REEMPLAZAR
    robloxProfile: "https://www.roblox.com/users/000000000/profile", // REEMPLAZAR
    discord: "https://discord.gg/XXXXXXXX", // REEMPLAZAR
    youtube: "https://www.youtube.com/@XXXXXXXX", // REEMPLAZAR
    x: "https://x.com/XXXXXXXX", // REEMPLAZAR
    tiktok: "https://www.tiktok.com/@XXXXXXXX", // REEMPLAZAR

    // Si usas Formspree, Getform, Basin… pega aquí el endpoint del formulario.
    // Déjalo vacío para enviar la candidatura por correo (mailto).
    formEndpoint: "", // REEMPLAZAR (opcional)
  },

  /* ------------------------------------------------------------------------
     3. MÉTRICAS DESTACADAS
     ------------------------------------------------------------------------
     value: número final del contador.
     format: "compact" (1.2M) | "plain" (3) | "decimal" (4.8)
     suffix: texto que aparece después del número.
     icon: eye | gamepad | users | bolt
     ------------------------------------------------------------------------ */
  stats: [
    { id: "games", value: 1, format: "plain", suffix: "", icon: "gamepad", label: { es: "Juego publicado", en: "Game released" } },
    { id: "arenas", value: 3, format: "plain", suffix: "", icon: "globe", label: { es: "Arenas terminadas", en: "Finished arenas" } },
    { id: "abilities", value: 15, format: "plain", suffix: "", icon: "bolt", label: { es: "Habilidades jugables", en: "Playable abilities" } },
    { id: "players", value: 6, format: "plain", suffix: "", icon: "users", label: { es: "Jugadores por partida", en: "Players per match" } },
  ],

  /* ------------------------------------------------------------------------
     4. JUEGOS
     ------------------------------------------------------------------------
     status: available | development | upcoming
     cover: ruta de la imagen principal (o null si usas arte CSS).
     placeholderArt: "roll" | "open" para las tarjetas sin portada.
     ------------------------------------------------------------------------ */
  games: [
    {
      id: "balloon-royale",
      name: "Balloon Royale",
      status: "available",
      featured: true,
      order: 1,
      accent: "#FF2D95",
      cover: "assets/img/br-cover-1280.jpg",
      coverSmall: "assets/img/br-cover-640.jpg",
      coverAlt: {
        es: "Portada de Balloon Royale: personajes empujándose con globos sobre una plataforma flotante",
        en: "Balloon Royale key art: characters pushing each other with balloons on a floating arena",
      },
      genre: { es: "Battle Royale de fiesta", en: "Party battle royale" },
      tagline: { es: "Last balloon standing", en: "Last balloon standing" },
      description: {
        es: "Empuja, esquiva y no caigas. La plataforma se encoge ronda tras ronda y solo queda un globo en pie.",
        en: "Push, dodge, and don't fall. The platform shrinks round after round and only one balloon is left standing.",
      },
      longDescription: {
        es: "Balloon Royale es un battle royale de fiesta para 6 jugadores sobre islas flotantes. Elige tu globo, empuja a los demás al vacío y sobrevive mientras la arena se encoge o se derrumba. Tres escenarios se alternan en cada ronda —isla clásica, archipiélago de caramelo y templo en ruinas—, hay tres tipos de globo, 15 habilidades ligadas a las skins y bots para completar las partidas. Incluye tutorial, lobby con cápsulas y taquilla, misiones, racha diaria, Burbujas y pase de temporada. Todo el arte 3D está modelado en Blender.",
        en: "Balloon Royale is a 6-player party battle royale set on floating islands. Pick your balloon, knock everyone else into the void, and survive as the arena shrinks or collapses. Three stages rotate every round — classic island, candy archipelago, and ruined temple — with three balloon types, 15 skin-linked abilities, and bots to fill matches. It includes a tutorial, a lobby with capsules and a locker, quests, daily streaks, Bubbles, and a seasonal pass. All 3D art is modeled in Blender.",
      },
      badges: [{ es: "Nuevo", en: "New" }],
      metrics: [
        { value: "3", label: { es: "Arenas", en: "Arenas" } },
        { value: "15", label: { es: "Habilidades", en: "Abilities" } },
        { value: "6", label: { es: "Jugadores", en: "Players" } },
      ],
      features: {
        es: [
          "3 arenas que se alternan: isla clásica, archipiélago de caramelo y templo en ruinas.",
          "3 tipos de globo (Normal, Fuerte y Rebote) y 15 habilidades ligadas a las skins.",
          "Bots que completan partidas y un tutorial guiado de 4 pasos.",
          "Lobby con taquilla, máquina de cápsulas, cofre VIP y arena de práctica.",
          "Misiones, racha diaria, Burbujas, niveles y pase de temporada.",
          "30 emblemas por desbloquear y arte 3D propio modelado en Blender.",
        ],
        en: [
          "3 rotating arenas: classic island, candy archipelago, and ruined temple.",
          "3 balloon types (Normal, Strong, and Bounce) plus 15 skin-linked abilities.",
          "Bots that fill matches and a guided 4-step tutorial.",
          "A lobby with a locker, capsule machine, VIP chest, and practice arena.",
          "Quests, daily streaks, Bubbles, levels, and a seasonal pass.",
          "30 badges to unlock and custom 3D art modeled in Blender.",
        ],
      },
      gallery: [
        { src: "assets/img/br-cover-1280.jpg", alt: { es: "Portada oficial de Balloon Royale", en: "Official Balloon Royale cover" } },
        { src: "assets/img/br-gallery-1-1280.jpg", alt: { es: "Personajes luchando con globos de colores", en: "Characters fighting with colorful balloons" } },
        { src: "assets/img/br-gallery-2-1280.jpg", alt: { es: "Arena flotante con globos de agua", en: "Floating arena with water balloons" } },
        { src: "assets/img/br-gallery-3-1280.jpg", alt: { es: "Balloon Royale: Last Balloon Standing", en: "Balloon Royale: Last Balloon Standing" } },
      ],
      release: { es: "Disponible ahora", en: "Out now" },
      primaryCta: { es: "Jugar en Roblox", en: "Play on Roblox" },
      primaryHref: "https://www.roblox.com/games/0000000000/Balloon-Royale", // REEMPLAZAR por la URL real del juego
      secondaryHref: "https://www.roblox.com/groups/00000000/FJForge-Studios", // REEMPLAZAR
    },
    {
      id: "roll-a-mutant",
      name: "Roll a Mutant",
      status: "development",
      order: 2,
      accent: "#9CFF57",
      cover: null,
      placeholderArt: "roll",
      genre: { es: "Simulador / Roller", en: "Simulator / Roller" },
      tagline: { es: "Tira. Muta. Repite.", en: "Roll. Mutate. Repeat." },
      description: {
        es: "Tira, muta y colecciona. Un simulador de progresión infinita con rarezas, eventos y mutaciones absurdas.",
        en: "Roll, mutate, and collect. An endless-progression simulator with rarities, events, and absurd mutations.",
      },
      longDescription: {
        es: "Roll a Mutant es nuestro próximo simulador de colección: tiras dados, descubres mutaciones y combinas rarezas para romper tus propios récords. Estamos construyendo el prototipo en abierto, con la comunidad decidiendo qué mutaciones entran en la siguiente ronda.",
        en: "Roll a Mutant is our next collection simulator: roll dice, discover mutations, and combine rarities to break your own records. We're building the prototype in public, with the community deciding which mutations make it into the next round.",
      },
      badges: [{ es: "Alpha", en: "Alpha" }],
      metrics: [
        { value: "Q1 2027", label: { es: "Lanzamiento", en: "Release" } },
        { value: "18", label: { es: "Mutaciones", en: "Mutations" } },
        { value: "4", label: { es: "Devlogs", en: "Devlogs" } },
      ],
      features: {
        es: [
          "Sistema de tiradas con rarezas y pity suave.",
          "Mutaciones que cambian stats y aspecto.",
          "Economía pensada para jugar, no para pagar.",
          "Eventos semanales y tablas de líderes.",
          "Look de laboratorio abandonado con dados gigantes.",
        ],
        en: [
          "Roll system with rarities and soft pity.",
          "Mutations that change stats and appearance.",
          "An economy designed for play, not payment.",
          "Weekly events and leaderboards.",
          "An abandoned-lab look with giant dice.",
        ],
      },
      gallery: [
        { src: "assets/img/roll-a-mutant-art.svg", alt: { es: "Arte provisional de Roll a Mutant", en: "Roll a Mutant placeholder art" } },
      ],
      release: { es: "Alpha cerrada · Q1 2027", en: "Closed alpha · Q1 2027" },
      primaryCta: { es: "Seguir el desarrollo", en: "Follow development" },
      primaryHref: "https://discord.gg/XXXXXXXX", // REEMPLAZAR
      secondaryHref: "https://discord.gg/XXXXXXXX", // REEMPLAZAR
    },
    {
      id: "project-03",
      name: "Proyecto 03",
      status: "upcoming",
      order: 3,
      accent: "#F0A63C",
      cover: null,
      placeholderArt: "open",
      genre: { es: "Mundo en la forja", en: "World in the forge" },
      tagline: { es: "Nuevo mundo en camino", en: "A new world is coming" },
      description: {
        es: "Nuestro próximo mundo todavía está en la mesa de dibujo. Si tienes una idea que merezca un yunque, queremos leerla.",
        en: "Our next world is still on the drawing board. If you have an idea worth an anvil, we want to read it.",
      },
      longDescription: {
        es: "Todavía no hay nombre, pero sí una obsesión: crear algo que no se haya jugado antes en Roblox. Estamos explorando conceptos de cooperación asimétrica y físicas exageradas. La comunidad entrará en el playtest desde el primer prototipo.",
        en: "There's no name yet, but there is an obsession: making something that hasn't been played on Roblox before. We're exploring asymmetric co-op and exaggerated physics. The community joins the playtest from the very first prototype.",
      },
      badges: [],
      metrics: [
        { value: "03", label: { es: "Proyecto", en: "Project" } },
        { value: "2027", label: { es: "Objetivo", en: "Target" } },
        { value: "???", label: { es: "Sorpresa", en: "Surprise" } },
      ],
      features: {
        es: [
          "Concepto original, no una copia de tendencias.",
          "Cooperación asimétrica y físicas exageradas.",
          "Playtest abierto desde el primer prototipo.",
          "Arte y sonido propios del estudio.",
        ],
        en: [
          "An original concept, not a trend copy.",
          "Asymmetric co-op and exaggerated physics.",
          "Open playtest from the first prototype.",
          "In-house art and sound.",
        ],
      },
      gallery: [],
      release: { es: "En concepto", en: "In concept" },
      primaryCta: { es: "Proponer una idea", en: "Suggest an idea" },
      primaryHref: "#comunidad",
      secondaryHref: "#comunidad",
    },
  ],

  /* ------------------------------------------------------------------------
     5. PILARES DEL ESTUDIO
     ------------------------------------------------------------------------ */
  pillars: [
    {
      icon: "spark",
      title: { es: "Innovación jugable", en: "Playful innovation" },
      text: {
        es: "Mecánicas fáciles de entender y difíciles de dominar. Si una idea no cambia cómo juegas, no entra en el juego.",
        en: "Mechanics that are easy to understand and hard to master. If an idea doesn't change how you play, it doesn't ship.",
      },
    },
    {
      icon: "palette",
      title: { es: "Arte y detalle", en: "Art & detail" },
      text: {
        es: "Cada globo, arena y efecto pasa por Blender y por mil revisiones. La personalidad visual no es opcional.",
        en: "Every balloon, arena, and effect goes through Blender and a thousand reviews. Visual personality is not optional.",
      },
    },
    {
      icon: "users",
      title: { es: "Comunidad primero", en: "Community first" },
      text: {
        es: "La comunidad no es una métrica: es el playtest más honesto que existe. Escuchamos, anotamos y respondemos.",
        en: "The community isn't a metric: it's the most honest playtest there is. We listen, take notes, and reply.",
      },
    },
    {
      icon: "refresh",
      title: { es: "Actualizaciones constantes", en: "Constant updates" },
      text: {
        es: "Parches, eventos y contenido nuevo cada temporada. Un juego vivo se nota en los detalles pequeños.",
        en: "Patches, events, and new content every season. A living game shows in the small details.",
      },
    },
  ],

  /* ------------------------------------------------------------------------
     6. DEVLOGS / NOVEDADES
     ------------------------------------------------------------------------
     cover: "roll" | "art" | "community" | ruta de imagen.
     body: array de párrafos (ES/EN).
     ------------------------------------------------------------------------ */
  devlogs: [
    {
      id: "balloon-royale-launch",
      date: { es: "13 DIC 2026", en: "DEC 13, 2026" },
      tag: { es: "Lanzamiento", en: "Launch" },
      readTime: { es: "2 min de lectura", en: "2 min read" },
      title: {
        es: "¡Balloon Royale ya está disponible en Roblox!",
        en: "Balloon Royale is out now on Roblox!",
      },
      excerpt: {
        es: "Tres arenas, quince habilidades y un solo globo en pie. Nuestro primer juego ya se puede jugar gratis en Roblox.",
        en: "Three arenas, fifteen abilities, and only one balloon left standing. Our first game is now free to play on Roblox.",
      },
      cover: "assets/img/br-gallery-4-1280.jpg",
      featured: true,
      highlights: {
        es: [
          "Gratis para jugar en PC, móvil, tablet y consola.",
          "3 arenas que rotan, 3 tipos de globo y 15 habilidades.",
          "Primera actualización en camino: cuéntanos qué quieres ver.",
        ],
        en: [
          "Free to play on PC, mobile, tablet, and console.",
          "3 rotating arenas, 3 balloon types, and 15 abilities.",
          "First update on the way: tell us what you want to see.",
        ],
      },
      body: {
        es: [
          "Después de meses en la forja, Balloon Royale ya está publicado en Roblox. Entra, elige tu globo y empuja a todos al vacío antes de que la plataforma desaparezca bajo tus pies.",
          "El lanzamiento incluye las tres arenas (isla clásica, archipiélago de caramelo y templo en ruinas), los tres tipos de globo, las 15 habilidades, el tutorial, el lobby con cápsulas y taquilla, misiones, racha diaria y pase de temporada.",
          "Estos primeros días son clave: estamos leyendo cada comentario y preparando la primera actualización con correcciones y novedades. Si encuentras un bug o tienes una idea, únete al grupo de Roblox o a nuestro Discord.",
        ],
        en: [
          "After months in the forge, Balloon Royale is now live on Roblox. Jump in, pick your balloon, and push everyone into the void before the platform disappears beneath your feet.",
          "Launch includes all three arenas (classic island, candy archipelago, and ruined temple), the three balloon types, 15 abilities, the tutorial, the lobby with capsules and a locker, quests, daily streaks, and a seasonal pass.",
          "These first days matter most: we're reading every comment and preparing the first update with fixes and new content. If you find a bug or have an idea, join the Roblox group or our Discord.",
        ],
      },
    },
    {
      id: "roll-a-mutant-prototype",
      date: { es: "12 NOV 2026", en: "NOV 12, 2026" },
      tag: { es: "En desarrollo", en: "In development" },
      readTime: { es: "4 min de lectura", en: "4 min read" },
      title: {
        es: "El primer prototipo de Roll a Mutant ya rueda",
        en: "The first Roll a Mutant prototype is already rolling",
      },
      excerpt: {
        es: "Tiradas, rarezas y una curva de pity que respeta tu tiempo. Así está tomando forma nuestro próximo simulador.",
        en: "Rolls, rarities, and a pity curve that respects your time. Here's how our next simulator is taking shape.",
      },
      cover: "roll",
      featured: false,
      highlights: {
        es: [
          "Una tirada, una mutación y una decisión: el núcleo ya se juega.",
          "Pity suave: nunca más de 40 tiradas sin una mutación épica.",
          "Arte de laboratorio abandonado con dados gigantes.",
        ],
        en: [
          "One roll, one mutation, one decision: the core loop is playable.",
          "Soft pity: never more than 40 rolls without an epic mutation.",
          "An abandoned-lab art direction with giant dice.",
        ],
      },
      body: {
        es: [
          "El primer prototipo jugable de Roll a Mutant ya está en marcha. Durante las últimas semanas hemos probado el núcleo: una tirada, una mutación y una decisión. Si esa decisión no es divertida en los primeros diez segundos, no merece pasar al siguiente prototipo.",
          "El sistema de rarezas usa una curva con pity suave: nunca vas a estar más de 40 tiradas sin una mutación épica. No es caridad, es ritmo. Queremos que cada sesión termine con algo nuevo, aunque solo hayas jugado veinte minutos.",
          "Lo siguiente es el arte: estamos explorando un look de laboratorio abandonado con dados gigantes y mutaciones que se salen del frasco. Si quieres probarlo antes que nadie, pásate por Discord.",
        ],
        en: [
          "The first playable Roll a Mutant prototype is underway. Over the past few weeks we've been testing the core: one roll, one mutation, one decision. If that decision isn't fun in the first ten seconds, it doesn't deserve the next prototype.",
          "The rarity system uses a soft pity curve: you'll never go more than 40 rolls without an epic mutation. It isn't charity, it's pacing. We want every session to end with something new, even if you only played for twenty minutes.",
          "Next up is art: we're exploring an abandoned-lab look with giant dice and mutations spilling out of the jar. If you want to test it before anyone else, join us on Discord.",
        ],
      },
    },
    {
      id: "balloon-v14",
      date: { es: "30 OCT 2026", en: "OCT 30, 2026" },
      tag: { es: "Desarrollo", en: "Devlog" },
      readTime: { es: "3 min de lectura", en: "3 min read" },
      title: {
        es: "Las tres arenas de Balloon Royale ya están terminadas",
        en: "All three Balloon Royale arenas are finished",
      },
      excerpt: {
        es: "Isla clásica, archipiélago de caramelo y templo en ruinas. Las tres rotan en cada ronda y ya se pueden jugar de principio a fin.",
        en: "Classic island, candy archipelago, and ruined temple. All three rotate every round and can now be played end to end.",
      },
      cover: "assets/img/br-gallery-1-1280.jpg",
      featured: false,
      body: {
        es: [
          "Las tres arenas de Balloon Royale están terminadas y ya rotan automáticamente en cada ronda: la isla clásica que se encoge en círculo, el archipiélago de caramelo donde los puentes van cayendo y el templo en ruinas con sus tres pisos que se derrumban por fases.",
          "El templo es la más ambiciosa: estatuas guardianas, cascadas y un sol de oro que se enciende durante la muerte súbita. También están listos los tres tipos de globo, las 15 habilidades y los bots que completan las partidas cuando faltan jugadores.",
          "Queda la recta final: guardado de datos, compras y pruebas con jugadores reales antes de publicar. Los avances y las fechas de los playtests se anuncian primero en Discord.",
        ],
        en: [
          "All three Balloon Royale arenas are finished and now rotate automatically every round: the classic island that shrinks in a circle, the candy archipelago where bridges collapse, and the ruined temple with three floors that crumble in phases.",
          "The temple is the most ambitious one: guardian statues, waterfalls, and a golden sun that lights up during sudden death. The three balloon types, 15 abilities, and the bots that fill matches are also ready.",
          "Now comes the final stretch: data saving, purchases, and tests with real players before launch. Progress and playtest dates are announced first on Discord.",
        ],
      },
    },
    {
      id: "blender-balloons",
      date: { es: "14 OCT 2026", en: "OCT 14, 2026" },
      tag: { es: "Arte", en: "Art" },
      readTime: { es: "5 min de lectura", en: "5 min read" },
      title: {
        es: "Cómo modelamos los globos en Blender",
        en: "How we model balloons in Blender",
      },
      excerpt: {
        es: "Del blocking al GLB: el proceso detrás de los globos que dan personalidad a Balloon Royale.",
        en: "From blocking to GLB: the process behind the balloons that give Balloon Royale its personality.",
      },
      cover: "art",
      featured: false,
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

  /* ------------------------------------------------------------------------
     7. REDES Y RECLUTAMIENTO
     ------------------------------------------------------------------------ */
  socials: [
    { id: "roblox", icon: "roblox", label: "Roblox Group", handle: "FJForge Studios", href: "https://www.roblox.com/groups/00000000/FJForge-Studios", primary: true }, // REEMPLAZAR
    { id: "discord", icon: "discord", label: "Discord", handle: "Comunidad FJForge", href: "https://discord.gg/XXXXXXXX" }, // REEMPLAZAR
    { id: "youtube", icon: "youtube", label: "YouTube", handle: "@fjforge", href: "https://www.youtube.com/@XXXXXXXX" }, // REEMPLAZAR
    { id: "x", icon: "x", label: "X / Twitter", handle: "@fjforge", href: "https://x.com/XXXXXXXX" }, // REEMPLAZAR
    { id: "tiktok", icon: "tiktok", label: "TikTok", handle: "@fjforge", href: "https://www.tiktok.com/@XXXXXXXX" }, // REEMPLAZAR
  ],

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

  /* ------------------------------------------------------------------------
     8. TEXTOS DE INTERFAZ (ES / EN)
     ------------------------------------------------------------------------
     Puedes cambiar cualquier texto de la web desde aquí.
     ------------------------------------------------------------------------ */
  strings: {
    es: {
      meta: {
        title: "FJForge Studios — Forjamos mundos en Roblox",
        description: "Estudio independiente de juegos de Roblox. Creamos experiencias originales, arte propio y comunidades que no paran de jugar.",
      },
      a11y: {
        skip: "Saltar al contenido",
        logo: "FJForge Studios, ir al inicio",
        menuOpen: "Abrir menú de navegación",
        menuClose: "Cerrar menú de navegación",
        mainNav: "Navegación principal",
        mobileNav: "Navegación móvil",
        lang: "Cambiar idioma",
        external: "Se abre en una pestaña nueva",
        close: "Cerrar",
        gallery: "Galería del juego",
        thumbnail: "Ver captura",
        backTop: "Volver arriba",
        balloonCard: "Balloon Royale — ver detalles",
      },
      nav: {
        home: "Inicio",
        games: "Juegos",
        studio: "La Forja",
        devlogs: "Devlogs",
        community: "Comunidad",
        cta: "Unirse al grupo",
      },
      hero: {
        eyebrow: "Estudio independiente de juegos de Roblox",
        title: 'FORJAMOS <br><span class="text-gradient">MUNDOS</span> QUE <br>ENGANCHAN.',
        description: "Somos FJForge Studios. Diseñamos experiencias originales en Roblox donde cada partida se siente distinta: mecánicas simples, arte cuidado y actualizaciones que no paran.",
        primary: "Ver nuestros juegos",
        secondary: "Unirse al grupo de Roblox",
        trust1: "Arte 3D propio en Blender",
        trust2: "Actualizaciones cada temporada",
        trust3: "Comunidad en el centro",
        live: "¡Ya disponible!",
        livePlayers: "Balloon Royale en Roblox",
        update: "Lanzado el 13 DIC",
        updateDetail: "15 habilidades · Bots",
        sideLabel: "EST. 2024 — FORJADO EN ROBLOX",
        cardCta: "Ver detalles",
        cardLive: "EN VIVO",
        cardUrl: "fjforge / balloon-royale",
      },
      stats: {
        eyebrow: "La forja en números",
      },
      games: {
        eyebrow: "Vitrina de la forja",
        title: "JUEGOS QUE SE JUEGAN SIN PARAR.",
        description: "Cada proyecto nace de una idea simple y obsesiva: que quieras una ronda más. Explora lo que ya está vivo y lo que se está forjando ahora mismo.",
        filterAll: "Todos",
        filterAvailable: "Disponibles",
        filterDevelopment: "En desarrollo",
        filterUpcoming: "Próximamente",
        statusAvailable: "Disponible",
        statusDevelopment: "En desarrollo",
        statusUpcoming: "Próximamente",
        filterLabel: "Filtrar juegos por estado",
        play: "Jugar en Roblox",
        details: "Ver detalles",
        follow: "Seguir el desarrollo",
        suggest: "Proponer una idea",
        openTitle: "NUEVO JUEGO EN LA FORJA",
        openText: "Tenemos espacio para el siguiente mundo. Estamos escuchando conceptos, colaboraciones y talento nuevo.",
        openCta: "Entrar a la comunidad",
        empty: "No hay juegos con este filtro todavía.",
      },
      about: {
        eyebrow: "La forja",
        title: "PASIÓN POR EL DETALLE. OBSESIÓN POR LA PARTIDA.",
        p1: "FJForge Studios nació con una idea sencilla: hacer juegos de Roblox que se sientan hechos a mano. Sin atajos, sin copiar tendencias y sin publicar algo de lo que no estemos orgullosos.",
        p2: "Prototipamos rápido, jugamos con la comunidad y pulimos hasta que la mecánica se siente inevitable. Modelamos en Blender, escribimos Luau y medimos cada decisión con una sola pregunta: ¿esto hace que la siguiente ronda sea mejor?",
        signature: "— El equipo de FJForge",
        pipelineLabel: "Del yunque al servidor",
        steps: [
          { title: "Idea", text: "Una mecánica que no exista todavía." },
          { title: "Prototipo", text: "Jugable en días, no en meses." },
          { title: "Playtest", text: "La comunidad rompe lo que haga falta." },
          { title: "Pulido", text: "Arte, sonido y mil detalles." },
          { title: "Lanzamiento", text: "Y entonces empieza lo bueno." },
        ],
      },
      devlogs: {
        eyebrow: "Devlogs y novedades",
        title: "LO ÚLTIMO QUE SALE DEL YUNQUE.",
        description: "Parches, experimentos, arte y decisiones de diseño. Sin humo: lo que estamos construyendo y por qué.",
        read: "Leer devlog",
        viewAll: "Ver todo en Discord",
        latest: "Último devlog",
      },
      community: {
        eyebrow: "Comunidad",
        title: "LA FORJA SE ENCIENDE EN EQUIPO.",
        description: "Entra al grupo, pasa por Discord y entérate antes que nadie de pruebas cerradas, eventos y nuevas mecánicas. También publicamos avances y encuestas de diseño.",
        joinGroup: "Unirse al grupo de Roblox",
        joinDiscord: "Entrar a Discord",
        chipGroup: "Comunidad",
        chipGroupLabel: "grupo y Discord",
        chipTests: "Playtests",
        chipTestsLabel: "antes del lanzamiento",
        recruitEyebrow: "Reclutamiento abierto",
        recruitTitle: "¿QUIERES FORJAR CON NOSOTROS?",
        recruitText: "Buscamos builders, scripters, artistas 3D, animadores, diseñadores UI y creadores de contenido. Si te importa el detalle, queremos conocerte.",
        formName: "Nombre o alias",
        formNamePlaceholder: "Tu nombre en Roblox",
        formContact: "Email o Discord",
        formContactPlaceholder: "tu@email.com o usuario#0000",
        formRole: "¿Qué rol te interesa?",
        formRolePlaceholder: "Selecciona un rol",
        formMessage: "Cuéntanos qué has hecho",
        formMessagePlaceholder: "Portfolio, experiencia, un proyecto que te enorgullezca…",
        formSubmit: "Enviar candidatura",
        formSending: "Enviando…",
        formSuccess: "¡Mensaje preparado! Si no se abrió tu correo, escríbenos a {email}.",
        formError: "No se pudo enviar. Escríbenos directamente a {email}.",
        formPrivacy: "Solo usamos tus datos para responder a tu candidatura. Nada de spam.",
        roleHint: "Toca un rol para seleccionarlo",
        errorName: "Escribe tu nombre o alias.",
        errorContact: "Escribe un email o Discord válido.",
        errorRole: "Selecciona un rol.",
        errorMessage: "Cuéntanos un poco más (mínimo 10 caracteres).",
      },
      footer: {
        tagline: "Estudio independiente de juegos de Roblox. Forjamos experiencias que se juegan una ronda más.",
        navTitle: "Estudio",
        communityTitle: "Comunidad",
        legalTitle: "Legal",
        legalNotice: "Aviso legal",
        privacy: "Privacidad",
        cookies: "Cookies",
        disclaimer: "FJForge Studios es un estudio independiente y no está afiliado, patrocinado ni respaldado oficialmente por Roblox Corporation. Roblox y el logotipo de Roblox son marcas registradas de Roblox Corporation.",
        copyright: "© {year} FJForge Studios. Todos los derechos reservados.",
        madeWith: "Hecho con Luau, Blender y demasiado café.",
        backTop: "Volver arriba",
      },
      modal: {
        gallery: "Galería",
        features: "Qué encontrarás",
        release: "Estado",
        close: "Cerrar",
        watch: "Ver en Roblox",
        join: "Ir a la comunidad",
        placeholder: "Este enlace es un placeholder de ejemplo. Edítalo en assets/js/config.js.",
      },
      legal: {
        title: "Aviso legal",
        paragraphs: [
          "FJForge Studios es un estudio independiente dedicado al desarrollo de videojuegos en la plataforma Roblox. Este sitio web es informativo y no constituye una oferta comercial vinculante.",
          "Roblox y el logotipo de Roblox son marcas registradas de Roblox Corporation. FJForge Studios no está afiliado, patrocinado ni respaldado oficialmente por Roblox Corporation.",
          "Todo el arte, los nombres de juegos, logotipos y textos de este sitio pertenecen a FJForge Studios salvo que se indique lo contrario. No está permitida su reproducción sin autorización.",
          "Para consultas legales, escribe a {email}.",
        ],
      },
      privacy: {
        title: "Privacidad",
        paragraphs: [
          "Solo recopilamos los datos que envías voluntariamente en el formulario de contacto: nombre, email/Discord, rol de interés y mensaje. Los usamos exclusivamente para responder a tu candidatura o colaboración.",
          "No vendemos ni compartimos tus datos con terceros. Puedes solicitar su eliminación escribiendo a {email}.",
          "Este sitio no usa cookies de seguimiento ni analítica de terceros por defecto. Si en el futuro añadimos analítica, actualizaremos esta página.",
        ],
      },
      toast: {
        placeholder: "Enlace de ejemplo: edítalo en assets/js/config.js",
        copied: "Copiado al portapapeles",
        sent: "¡Candidatura preparada!",
      },
      misc: {
        scroll: "Desliza para explorar",
        language: "ES",
      },
    },

    en: {
      meta: {
        title: "FJForge Studios — We forge worlds on Roblox",
        description: "Independent Roblox game studio. We build original experiences, handcrafted art, and communities that keep playing.",
      },
      a11y: {
        skip: "Skip to content",
        logo: "FJForge Studios, go to home",
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu",
        mainNav: "Main navigation",
        mobileNav: "Mobile navigation",
        lang: "Change language",
        external: "Opens in a new tab",
        close: "Close",
        gallery: "Game gallery",
        thumbnail: "View screenshot",
        backTop: "Back to top",
        balloonCard: "Balloon Royale — see details",
      },
      nav: {
        home: "Home",
        games: "Games",
        studio: "The Forge",
        devlogs: "Devlogs",
        community: "Community",
        cta: "Join the group",
      },
      hero: {
        eyebrow: "Independent Roblox game studio",
        title: 'WE FORGE <br><span class="text-gradient">WORLDS</span> THAT <br>HOOK YOU.',
        description: "We are FJForge Studios. We design original Roblox experiences where every round feels different: simple mechanics, handcrafted art, and updates that never stop.",
        primary: "See our games",
        secondary: "Join the Roblox group",
        trust1: "In-house 3D art in Blender",
        trust2: "Seasonal updates",
        trust3: "Community at the core",
        live: "Out now!",
        livePlayers: "Balloon Royale on Roblox",
        update: "Launched Dec 13",
        updateDetail: "15 abilities · Bots",
        sideLabel: "EST. 2024 — FORGED ON ROBLOX",
        cardCta: "See details",
        cardLive: "LIVE",
        cardUrl: "fjforge / balloon-royale",
      },
      stats: {
        eyebrow: "The forge in numbers",
      },
      games: {
        eyebrow: "The forge showcase",
        title: "GAMES YOU CAN'T STOP PLAYING.",
        description: "Every project starts with one simple, obsessive idea: make you want one more round. Explore what's already live and what's being forged right now.",
        filterAll: "All",
        filterAvailable: "Available",
        filterDevelopment: "In development",
        filterUpcoming: "Coming soon",
        statusAvailable: "Available",
        statusDevelopment: "In development",
        statusUpcoming: "Coming soon",
        filterLabel: "Filter games by status",
        play: "Play on Roblox",
        details: "View details",
        follow: "Follow development",
        suggest: "Suggest an idea",
        openTitle: "NEW GAME IN THE FORGE",
        openText: "We have room for the next world. We're listening to concepts, collaborations, and new talent.",
        openCta: "Join the community",
        empty: "No games match this filter yet.",
      },
      about: {
        eyebrow: "The forge",
        title: "PASSION FOR DETAIL. OBSESSION WITH THE ROUND.",
        p1: "FJForge Studios started with a simple idea: make Roblox games that feel handmade. No shortcuts, no chasing trends, and never shipping something we're not proud of.",
        p2: "We prototype fast, play with the community, and polish until the mechanic feels inevitable. We model in Blender, write Luau, and measure every decision with one question: does this make the next round better?",
        signature: "— The FJForge team",
        pipelineLabel: "From anvil to server",
        steps: [
          { title: "Idea", text: "A mechanic that doesn't exist yet." },
          { title: "Prototype", text: "Playable in days, not months." },
          { title: "Playtest", text: "The community breaks whatever it can." },
          { title: "Polish", text: "Art, sound, and a thousand details." },
          { title: "Launch", text: "And then the fun really starts." },
        ],
      },
      devlogs: {
        eyebrow: "Devlogs & news",
        title: "THE LATEST FROM THE ANVIL.",
        description: "Patches, experiments, art, and design decisions. No fluff: what we're building and why.",
        read: "Read devlog",
        viewAll: "See everything on Discord",
        latest: "Latest devlog",
      },
      community: {
        eyebrow: "Community",
        title: "THE FORGE BURNS BRIGHTER TOGETHER.",
        description: "Join the group, drop by Discord, and hear about closed tests, events, and new mechanics before anyone else. We also share progress and design polls.",
        joinGroup: "Join the Roblox group",
        joinDiscord: "Join Discord",
        chipGroup: "Community",
        chipGroupLabel: "group and Discord",
        chipTests: "Playtests",
        chipTestsLabel: "before launch",
        recruitEyebrow: "Open recruitment",
        recruitTitle: "WANT TO FORGE WITH US?",
        recruitText: "We're looking for builders, scripters, 3D artists, animators, UI designers, and content creators. If you care about the details, we want to meet you.",
        formName: "Name or alias",
        formNamePlaceholder: "Your Roblox name",
        formContact: "Email or Discord",
        formContactPlaceholder: "you@email.com or user#0000",
        formRole: "Which role interests you?",
        formRolePlaceholder: "Select a role",
        formMessage: "Tell us what you've built",
        formMessagePlaceholder: "Portfolio, experience, a project you're proud of…",
        formSubmit: "Send application",
        formSending: "Sending…",
        formSuccess: "Message ready! If your mail app didn't open, write to {email}.",
        formError: "Couldn't send. Email us directly at {email}.",
        formPrivacy: "We only use your data to reply to your application. No spam.",
        roleHint: "Tap a role to select it",
        errorName: "Enter your name or alias.",
        errorContact: "Enter a valid email or Discord.",
        errorRole: "Select a role.",
        errorMessage: "Tell us a bit more (at least 10 characters).",
      },
      footer: {
        tagline: "Independent Roblox game studio. We forge experiences that deserve one more round.",
        navTitle: "Studio",
        communityTitle: "Community",
        legalTitle: "Legal",
        legalNotice: "Legal notice",
        privacy: "Privacy",
        cookies: "Cookies",
        disclaimer: "FJForge Studios is an independent studio and is not affiliated with, sponsored, or endorsed by Roblox Corporation. Roblox and the Roblox logo are trademarks of Roblox Corporation.",
        copyright: "© {year} FJForge Studios. All rights reserved.",
        madeWith: "Made with Luau, Blender, and too much coffee.",
        backTop: "Back to top",
      },
      modal: {
        gallery: "Gallery",
        features: "What you'll find",
        release: "Status",
        close: "Close",
        watch: "View on Roblox",
        join: "Go to the community",
        placeholder: "This link is an example placeholder. Edit it in assets/js/config.js.",
      },
      legal: {
        title: "Legal notice",
        paragraphs: [
          "FJForge Studios is an independent studio dedicated to game development on the Roblox platform. This website is informational and does not constitute a binding commercial offer.",
          "Roblox and the Roblox logo are trademarks of Roblox Corporation. FJForge Studios is not affiliated with, sponsored, or endorsed by Roblox Corporation.",
          "All art, game names, logos, and copy on this site belong to FJForge Studios unless stated otherwise. Reproduction without permission is not allowed.",
          "For legal inquiries, write to {email}.",
        ],
      },
      privacy: {
        title: "Privacy",
        paragraphs: [
          "We only collect the data you voluntarily submit in the contact form: name, email/Discord, role of interest, and message. We use it exclusively to reply to your application or collaboration.",
          "We don't sell or share your data with third parties. You can request deletion by writing to {email}.",
          "This site does not use tracking cookies or third-party analytics by default. If we add analytics in the future, we'll update this page.",
        ],
      },
      toast: {
        placeholder: "Example link: edit it in assets/js/config.js",
        copied: "Copied to clipboard",
        sent: "Application ready!",
      },
      misc: {
        scroll: "Scroll to explore",
        language: "EN",
      },
    },
  },
};
