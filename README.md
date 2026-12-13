# FJForge Studios — Sitio web

Sitio oficial de **FJForge Studios** construido en HTML, CSS y JavaScript puro.
Sin frameworks, sin build step, sin dependencias externas: abre `index.html` y funciona.

```
web/
├── index.html              Estructura y contenido semántico
├── assets/
│   ├── css/styles.css      Todo el diseño y las animaciones
│   ├── js/config.js        ⭐ ÚNICO archivo que necesitas editar
│   ├── js/main.js          Lógica del sitio (i18n, modales, formulario…)
│   └── img/                Logo, favicons, portadas y arte provisional
└── README.md               Este archivo
```

---

## 1. Ver la web en local

**Opción A — doble clic**

Abre `web/index.html` directamente en el navegador. Todo funciona igual salvo los
`fetch` del formulario (que necesitan un servidor).

**Opción B — servidor local (recomendado)**

Desde la raíz del repo:

```powershell
node --version                # Node 18+ debe estar instalado
npx serve web                 # o: npx http-server web
```

Luego abre la URL que imprima la consola (normalmente `http://localhost:3000`).

> El proyecto no necesita `npm install` ni compilación. `npx serve` solo se usa
> para levantar un servidor estático de prueba.

---

## 2. Editar el contenido

**Todo el contenido editable vive en `web/assets/js/config.js`.**
No necesitas tocar el HTML ni el CSS para cambiar textos, juegos o enlaces.

### 2.1 Marca y enlaces

```js
brand: {
  name: "FJForge Studios",
  email: "hola@fjforge.com",   // ← REEMPLAZAR si usas otro correo
},

links: {
  robloxGroup:   "...",        // ← REEMPLAZAR
  robloxProfile: "...",        // ← REEMPLAZAR
  discord:       "...",        // ← REEMPLAZAR
  youtube:       "...",        // ← REEMPLAZAR
  x:             "...",        // ← REEMPLAZAR
  tiktok:        "...",        // ← REEMPLAZAR
  formEndpoint:  "",           // ← REEMPLAZAR (opcional, ver §3)
},
```

Cualquier enlace que siga conteniendo `00000000`, `XXXXXXXX` o `example.com`
se considera **placeholder**: al pulsarlo no se abre ninguna URL falsa, sino un
aviso emergente («Este enlace es de ejemplo…»). Así puedes publicar la web sin
miedo a mandar visitantes a un 404.

### 2.2 Métricas del hero

```js
stats: [
  { id: "games", value: 2, format: "plain", suffix: "", icon: "gamepad", label: { es: "Juegos en la forja", en: "Games in the forge" } },
  ...
]
```

- `value`: número final del contador animado.
- `format`: `"compact"` → `1.2M`, `"plain"` → `3`, `"decimal"` → `4.8`.
- `icon`: `gamepad` · `globe` · `users` · `bolt` · `eye` · `palette` · `shield`.

Los valores actuales describen el contenido terminado de Balloon Royale
(2 juegos en desarrollo, 3 arenas, 15 habilidades y 6 jugadores por partida).
Actualízalos cuando cambie el estado real del estudio.

### 2.3 Juegos

Cada objeto de `games` genera automáticamente su tarjeta y su modal de detalle.

| Campo | Qué hace |
| --- | --- |
| `id` | Identificador interno (sin espacios). |
| `name` | Nombre visible. |
| `status` | `available` · `development` · `upcoming`. Controla el badge y el filtro. |
| `featured` | `true` para ocupar la tarjeta grande de la parrilla. |
| `order` | Orden en la parrilla (menor primero). |
| `cover` / `coverSmall` | Portada 1280px y 640px. `null` si usas arte CSS. |
| `placeholderArt` | `"roll"` (arte SVG) o `"open"` (tarjeta «próximamente»). |
| `genre`, `tagline`, `description`, `longDescription` | Textos bilingües `{ es, en }`. |
| `metrics` | Hasta 3 métricas (`value` + `label`). |
| `features` | Lista de viñetas del modal. |
| `gallery` | Array de `{ src, alt }` para la galería del modal. |
| `primaryHref` | **Enlace real de Roblox / Discord.** ← REEMPLAZAR |
| `primaryCta` | Texto del botón principal. |

Para **añadir un juego**: copia un objeto completo, cambia el `id`, el `order` y
los textos. La parrilla se recoloca sola. Los filtros cuyo estado no tenga
ningún juego se ocultan automáticamente.

> **Estado actual:** Balloon Royale está terminado pero todavía **no publicado**,
> así que aparece como «Muy pronto» y su CTA lleva a Discord. Cuando se publique,
> cambia `status` a `"available"`, el `release` a «Disponible ahora» y
> `primaryHref` a la URL real de Roblox.

### 2.4 Devlogs, pilares, pipeline y roles

- `devlogs`: artículos del modal. `cover` acepta una ruta de imagen **o** una de
  las variantes CSS `"roll"`, `"art"`, `"community"`. `highlights` (opcional) añade
  viñetas extra solo en la tarjeta destacada.
- `pillars`: los 4 pilares de «La Forja» (`icon` + título + texto).
- `strings.es.about.steps` / `strings.en.about.steps`: pasos del pipeline.
- `roles`: chips y opciones del formulario de reclutamiento.

### 2.5 Textos ES / EN

Todo el texto de la interfaz está en `CONFIG.strings.es` y `CONFIG.strings.en`.
Ambos objetos deben tener **las mismas claves**. El botón ES/EN del navbar
cambia de idioma al instante y recuerda la elección en `localStorage`.

---

## 3. Formulario de reclutamiento

Por defecto el formulario **no envía datos a ningún servidor**: valida los campos
y abre el cliente de correo con la candidatura ya redactada (`mailto:`).

Para recibir las candidaturas en un servicio externo:

1. Crea un formulario en [Formspree](https://formspree.io), [Getform](https://getform.io),
   [Basin](https://usebasin.com) o similar.
2. Pega la URL del endpoint en `CONFIG.links.formEndpoint`.
3. Listo: el sitio hará `POST` en JSON con
   `{ name, contact, role, message, lang, source }`.

Si el endpoint está vacío o sigue siendo un placeholder, se usa `mailto:`.

---

## 4. Datos que faltan por sustituir

Busca `REEMPLAZAR` en `web/assets/js/config.js` (o usa `Ctrl + F`) y completa:

| Dónde | Qué falta |
| --- | --- |
| `brand.email` | Correo real del estudio. |
| `links.robloxGroup` | URL del grupo de Roblox (ID de grupo). |
| `links.robloxProfile` | URL del perfil/usuario del estudio. |
| `links.discord` | Invitación de Discord. |
| `links.youtube` | Canal de YouTube. |
| `links.x` | Cuenta de X. |
| `links.tiktok` | Cuenta de TikTok. |
| `links.formEndpoint` | Endpoint del formulario (opcional). |
| `games[0].primaryHref` | Discord para seguir el desarrollo de **Balloon Royale** (aún no publicado). |
| `games[0].secondaryHref` | URL del grupo de Roblox. |
| `games[1].primaryHref` | Discord para **Roll a Mutant**. |
| `games[1].secondaryHref` | Discord (segundo CTA). |
| `socials[*].href` | Repetir los enlaces sociales reales. |
| `games[*].metrics` | Métricas reales por juego (las actuales salen del estado de Balloon Royale). |

Extra opcional: sustituye `web/assets/img/og-image.jpg` (1200×630) por una
imagen social definitiva y actualiza las URLs absolutas de `og:image` /
`twitter:image` en `index.html` cuando tengas dominio.

---

## 5. Logo y favicons

Los archivos ya están listos en `web/assets/img/`:

| Archivo | Uso |
| --- | --- |
| `brand-mark.png` | Isotipo (navbar y footer). |
| `brand-wordmark.png` | Logotipo textual. |
| `brand-lockup.png` | Lockup completo (hero y redes). |
| `brand-icon.png` | Icono cuadrado. |
| `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` | Favicons. |

Todos derivan del logo original `Exports/Miniaturas/logo_fjforge_negro.png`
(fondo transparente). Si algún día cambia el logo, regenera estos archivos
manteniendo los mismos nombres y medidas; no hace falta tocar el código.

---

## 6. Paleta y tipografía

Definidas como variables CSS al inicio de `assets/css/styles.css`:

```css
--primary: #f2622b;   /* naranja magma  */
--secondary: #f0a63c; /* ámbar forja    */
--accent: #ff2d95;    /* magenta juegos */
--bg-dark: #060709;   /* carbón profundo*/
--surface: #121419;   /* superficies    */
--text: #f4f1ea;      /* crema          */
```

Tipografías: **Anton** (títulos, carga desde Google Fonts) y **Manrope**
(cuerpo, con fallback al sistema). Para funcionar 100 % offline, descarga ambas
y sirve los `.woff2` en local cambiando el `<link>` de `index.html` por un
`@font-face` en el CSS.

---

## 7. Desplegar

Es un sitio estático: sube la carpeta `web/` completa a cualquier hosting.

- **Netlify / Vercel / Cloudflare Pages**: arrastra `web/` o conecta el repo y
  usa `web` como *publish directory*. Sin comando de build.
- **GitHub Pages**: publica la rama con `web/` como raíz, o mueve su contenido a
  `docs/` y activa Pages desde ahí.
- **Roblox/otro hosting**: sirve `index.html` como documento por defecto.

Recuerda actualizar `og:image` y `canonical` en `index.html` con el dominio final.

---

## 8. Accesibilidad y rendimiento

- Skip link, navegación por teclado, `aria-*` en menús, filtros y modales.
- Modales nativos `<dialog>` con cierre por `Esc` y clic en el fondo.
- `prefers-reduced-motion` desactiva chispas, parallax, contadores y reveals.
- Imágenes con `width`/`height`, `loading="lazy"` y `srcset` en la portada.
- Sin librerías: un solo CSS y dos JS pequeños. Listo para Lighthouse.

---

## 9. Créditos y aviso

Sitio y arte de **FJForge Studios**. Roblox es una marca de Roblox Corporation.
FJForge Studios es un estudio independiente y no está afiliado, patrocinado ni
respaldado por Roblox Corporation.
