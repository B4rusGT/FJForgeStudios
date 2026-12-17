# FJForge Studios: sitio web

Web del estudio, centrada en **Balloon Royale**. HTML, CSS y JavaScript puros: sin
frameworks, sin compilación y sin `npm install`.

```
web/
├── index.html               Estructura de la página
├── 404.html                Página de error
├── vercel.json             Caché y cabeceras de seguridad
├── robots.txt, sitemap.xml
├── README.md
└── assets/
    ├── js/config.js         Todo el contenido: es el único archivo que hay que editar
    ├── js/main.js           Lógica
    ├── css/styles.css       Diseño
    ├── fonts/               Gabarito, servida desde la propia web
    ├── img/                 Logos, miniaturas, fotogramas y globos (img/skins/)
    └── video/               Vídeos comprimidos para web
```

## Verla en local

Haz doble clic en `index.html`, o levanta un servidor desde la raíz del proyecto:

```powershell
npx serve web
```

## Enlaces que faltan

Busca `REEMPLAZAR` en `assets/js/config.js`:

| Campo | Qué poner |
| --- | --- |
| `links.group` | Grupo de Roblox. |
| `links.discord`, `tiktok`, `x` | Redes que faltan. YouTube e Instagram ya están puestos. |
| `links.formEndpoint` | Opcional: Formspree, Getform o similar. Vacío, el formulario de candidaturas no se muestra. Si lo activas, actualiza el texto de `privacy`: ahora dice que no hay formularios. |

**Un enlace vacío no se muestra.** El del juego está en `links.play`.

Si cambias de dominio, sustituye `fjforgestudios.vercel.app` en `index.html`, `robots.txt` y
`sitemap.xml`.

## Cambiar el contenido

Todo está en `config.js`, en español (`es`) e inglés (`en`):

- `arenas`: nombre, texto, vídeo e imagen.
- `skins`, `abilities`, `rarities`: datos copiados de `src/shared/BalloonCatalog.luau`.
  Si cambias el equilibrio del juego, actualízalos aquí. Cada globo usa
  `img/skins/<id>.jpg` (752×920) y `<id>-mini.jpg` (200×200).
- `videos`: tráiler y Shorts. `vertical: true` para los de 9:16.
- `devlogs`: novedades, en el orden en que salen.
- `projects`, `roles` y `strings`: otros proyectos, formulario y textos.

## De dónde sale el material

| En la web | Original |
| --- | --- |
| `video/hero.mp4` | `arena_caramelo`, `accion_templo_general` y `accion_isla_general`, recortados bajo el horizonte |
| `video/arena-*.mp4` | `Exports/Video/accion_*_general.mp4` |
| `video/trailer.mp4` | `Trailer_BalloonRoyale_YouTube.mp4`, a 720p |
| `video/short-*.mp4` | `Exports/Video/Shorts/` |
| `img/skins/` | `Exports/Video/Shorts/Tomas/v_skins.mp4` |
| `img/trailer.jpg`, `short-*.jpg`, `coleccion.jpg`, `og-image.jpg` | `Exports/Miniaturas/` |

No uses aquí `Video_Roblox_BalloonRoyale.mp4`: su música APM solo tiene licencia
dentro de Roblox.

## Diseño

La página «cae» como un jugador: empieza en el cielo del juego, pasa por el violeta de
las miniaturas y termina en el negro y naranja de la forja. Los colores están al inicio
de `styles.css`; `--sky` es el azul del vídeo de portada, para que no se note el borde.
Tipografía: **Gabarito** (licencia OFL).

## Publicarla

La web publicada sale del repositorio `B4rusGT/FJForgeStudios`: su raíz es esta carpeta, y
Vercel publica cada cambio que llega a `main`. Ese repositorio es público, así que ahí solo
va la web, nunca el código del juego.

Al cambiar `styles.css`, `config.js` o `main.js`, sube también el `?v=` de sus enlaces en
`index.html` y `404.html`. `vercel.json` solo permite recursos propios: para usar un servicio
externo (por ejemplo, un formulario) hay que añadirlo a `connect-src`.
