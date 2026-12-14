# FJForge Studios — Sitio web

Sitio oficial de **FJForge Studios** construido en HTML, CSS y JavaScript puro.
Sin frameworks, sin build step, sin dependencias externas: abre `index.html` y funciona.

```
(raíz del repo)
├── index.html              Estructura y contenido semántico
├── 404.html                Página de error propia
├── robots.txt / sitemap.xml  SEO
├── vercel.json             Sitio estático + caché + cabeceras de seguridad (CSP, HSTS…)
├── assets/
│   ├── css/styles.css      Todo el diseño y las animaciones
│   ├── js/config.js        ⭐ ÚNICO archivo que necesitas editar
│   ├── js/main.js          Lógica del sitio (i18n, modales, filtros…)
│   ├── fonts/              Anton y Manrope en .woff2 (servidas en local)
│   └── img/                Logo, favicons, portadas (WebP) y arte provisional
└── README.md               Este archivo
```

---

## 1. Ver la web en local

**Opción A — doble clic**

Abre `index.html` directamente en el navegador.

**Opción B — servidor local (recomendado)**

Desde la raíz del repo:

```powershell
node --version                # Node 18+ debe estar instalado
npx serve .                   # o: npx http-server .
```

Luego abre la URL que imprima la consola (normalmente `http://localhost:3000`).

> El proyecto no necesita `npm install` ni compilación. `npx serve` solo se usa
> para levantar un servidor estático de prueba.

---

## 2. Editar el contenido

**Todo el contenido editable vive en `assets/js/config.js`.**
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

> **Estado actual:** Balloon Royale está **publicado** (13-12-2026): aparece como
> «Disponible ahora» y su botón principal es «Jugar en Roblox». Falta poner en
> `primaryHref` la URL real del juego en Roblox.

### 2.4 Devlogs, pilares y pipeline

- `devlogs`: artículos del modal. `cover` acepta una ruta de imagen **o** una de
  las variantes CSS `"roll"`, `"art"`, `"community"`. `highlights` (opcional) añade
  viñetas extra solo en la tarjeta destacada.
- `pillars`: los 4 pilares de «La Forja» (`icon` + título + texto).
- `strings.es.about.steps` / `strings.en.about.steps`: pasos del pipeline.

### 2.5 Textos ES / EN

Todo el texto de la interfaz está en `CONFIG.strings.es` y `CONFIG.strings.en`.
Ambos objetos deben tener **las mismas claves**. El botón ES/EN del navbar
cambia de idioma al instante y recuerda la elección en `localStorage`.

---

## 3. Datos que faltan por sustituir

Busca `REEMPLAZAR` en `assets/js/config.js` (o usa `Ctrl + F`) y completa:

| Dónde | Qué falta |
| --- | --- |
| `brand.email` | Correo real del estudio. |
| `links.robloxGroup` | URL del grupo de Roblox (ID de grupo). |
| `links.robloxProfile` | URL del perfil/usuario del estudio. |
| `links.discord` | Invitación de Discord. |
| `games[0].secondaryHref` | URL del grupo de Roblox. |
| `games[1].primaryHref` / `secondaryHref` | Discord para **Roll a Mutant**. |
| `socials[*].href` | Roblox Group y Discord cuando existan. |

Ya configurados: juego de Balloon Royale en Roblox, YouTube e Instagram.

Si cambias de dominio, actualiza la URL `https://fjforgestudios.vercel.app` en
`index.html` (canonical, Open Graph, JSON-LD), `robots.txt` y `sitemap.xml`.

---

## 4. Logo y favicons

Los archivos ya están listos en `assets/img/`:

| Archivo | Uso |
| --- | --- |
| `brand-mark.webp` | Isotipo (navbar y footer). |
| `brand-wordmark.webp` | Logotipo textual. |
| `brand-lockup.png` | Lockup completo (hero y redes). |
| `brand-icon.png` | Icono cuadrado. |
| `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` | Favicons. |

Todos derivan del logo original `Exports/Miniaturas/logo_fjforge_negro.png`
(fondo transparente). Si algún día cambia el logo, regenera estos archivos
manteniendo los mismos nombres y medidas; no hace falta tocar el código.

---

## 5. Paleta y tipografía

Definidas como variables CSS al inicio de `assets/css/styles.css`:

```css
--primary: #f2622b;   /* naranja magma  */
--secondary: #f0a63c; /* ámbar forja    */
--accent: #ff2d95;    /* magenta juegos */
--bg-dark: #060709;   /* carbón profundo*/
--surface: #121419;   /* superficies    */
--text: #f4f1ea;      /* crema          */
```

Tipografías: **Anton** (títulos) y **Manrope** (cuerpo), servidas en local desde
`assets/fonts/` con `@font-face` (licencia SIL OFL incluida). No hay peticiones a
Google Fonts: más rápido, sin cookies de terceros y compatible con la CSP.

---

## 6. Desplegar

Está desplegado en **Vercel** desde la rama `main` de GitHub: cada push publica
automáticamente. `vercel.json` declara el proyecto como sitio estático
(`framework: null`, sin build), así que no necesita `package.json`.

> 🔁 Si cambias CSS o JS, sube el número `?v=` de `styles.css`, `config.js` y
> `main.js` en `index.html` para que nadie vea una versión mezclada.

> ⚠️ No añadas un `main.js`, `index.js` o `server.js` en la raíz: Vercel podría
> volver a tratar el proyecto como servidor de Node.

---

## 7. Accesibilidad y rendimiento

- Skip link, navegación por teclado, `aria-*` en menús, filtros y modales.
- Modales nativos `<dialog>` con cierre por `Esc` y clic en el fondo.
- `prefers-reduced-motion` desactiva chispas, parallax, contadores y reveals.
- Imágenes WebP con `width`/`height`, `loading="lazy"`, `srcset` y la portada
  precargada con `fetchpriority="high"`.
- Fuentes locales precargadas; scripts con `defer`.
- Contraste de texto WCAG AA (≥ 4,5:1) en todas las superficies.
- SEO: canonical, `hreflang`, Open Graph y Twitter con URLs absolutas, JSON-LD
  (`Organization`, `WebSite`, `VideoGame`), `robots.txt`, `sitemap.xml` y 404 propio.
- Seguridad: CSP estricta (`script-src 'self'`), HSTS, `X-Frame-Options`,
  `nosniff`, `Referrer-Policy` y `Permissions-Policy`.
- Sin librerías: un solo CSS y dos JS pequeños. Listo para Lighthouse.

---

## 8. Créditos y aviso

Sitio y arte de **FJForge Studios**. Roblox es una marca de Roblox Corporation.
FJForge Studios es un estudio independiente y no está afiliado, patrocinado ni
respaldado por Roblox Corporation.
