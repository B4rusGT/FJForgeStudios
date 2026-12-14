/* ==========================================================================
   FJFORGE STUDIOS — LÓGICA DEL SITIO
   --------------------------------------------------------------------------
   Sin dependencias. Todo el contenido editable vive en assets/js/config.js.
   Secciones:
     01. Iconos SVG
     02. Estado y utilidades
     03. i18n (ES/EN)
     04. Render del contenido
     05. Modales
     06. Navegación, scroll y animaciones
     07. Partículas, contadores y parallax
     08. Formulario de contacto
     09. Arranque
   ========================================================================== */

/* ==========================================================================
   01. ICONOS SVG
   ========================================================================== */
const strokeIcon = (paths, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${paths}</svg>`;

const solidIcon = (paths, extra = "") =>
  `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" ${extra}>${paths}</svg>`;

const ICONS = {
  spark: solidIcon(
    `<path d="M12 1.8c.7 5.6 2.1 7.3 7.6 8.1-5.5.8-6.9 2.5-7.6 8.1-.7-5.6-2.1-7.3-7.6-8.1 5.5-.8 6.9-2.5 7.6-8.1Z"/><circle cx="19.4" cy="4.4" r="1.4"/><circle cx="4.3" cy="18.9" r="1"/>`
  ),
  play: solidIcon(
    `<path d="M8 5.2c0-.8.9-1.3 1.6-.9l9.2 6.8c.6.4.6 1.4 0 1.8l-9.2 6.8c-.7.4-1.6-.1-1.6-.9V5.2Z"/>`
  ),
  check: strokeIcon(`<path d="m4.5 12.5 4.5 4.5L19.5 6.5"/>`),
  arrowUpRight: strokeIcon(`<path d="M7 17 17 7M8 7h9v9"/>`),
  arrowRight: strokeIcon(`<path d="M4 12h16M14 6l6 6-6 6"/>`),
  arrowDown: strokeIcon(`<path d="M12 4v16M6 14l6 6 6-6"/>`),
  arrowUp: strokeIcon(`<path d="M12 20V4M6 10l6-6 6 6"/>`),
  close: strokeIcon(`<path d="M5 5l14 14M19 5 5 19"/>`),
  users: strokeIcon(
    `<path d="M16 20v-1.5a4.5 4.5 0 0 0-4.5-4.5h-3A4.5 4.5 0 0 0 4 18.5V20"/><circle cx="10" cy="7.5" r="3.5"/><path d="M17 4.3a3.5 3.5 0 0 1 0 6.8M20 20v-1.5a4.5 4.5 0 0 0-3-4.2"/>`
  ),
  palette: strokeIcon(
    `<path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.6-3.9 2.3 2.3 0 0 1 1.6-3.9H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3Z"/><circle cx="7.5" cy="10" r=".8" fill="currentColor"/><circle cx="10" cy="6.8" r=".8" fill="currentColor"/><circle cx="14.5" cy="6.5" r=".8" fill="currentColor"/><circle cx="17.6" cy="9.5" r=".8" fill="currentColor"/>`
  ),
  refresh: strokeIcon(`<path d="M20 11a8 8 0 1 0 .2 3.2M20 4v7h-7"/>`),
  eye: strokeIcon(
    `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>`
  ),
  gamepad: strokeIcon(
    `<path d="M7 8h10a5 5 0 0 1 4.9 6l-.6 2.6a2.5 2.5 0 0 1-4.3 1.1L15 15H9l-2 2.7a2.5 2.5 0 0 1-4.3-1.1L2.1 14A5 5 0 0 1 7 8Z"/><path d="M8 11v3M6.5 12.5h3M16 11.5h.01M18 13.5h.01"/>`
  ),
  bolt: strokeIcon(`<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>`),
  shield: strokeIcon(
    `<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.7 7.5 9.5 4.4-1.8 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>`
  ),
  anvil: strokeIcon(`<path d="M4 5h13l2 2-2 3h-4v3h2v3H8v-3h2v-3H5L4 5Z"/><path d="M6 19h9"/>`),
  calendar: strokeIcon(
    `<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>`
  ),
  clock: strokeIcon(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`),
  tag: strokeIcon(`<path d="M20 13 13 20l-9-9V3h8l8 8Z"/><circle cx="7.5" cy="7.5" r="1.3"/>`),
  mail: strokeIcon(`<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`),
  plus: strokeIcon(`<path d="M12 5v14M5 12h14"/>`),
  globe: strokeIcon(
    `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>`
  ),

  /* Marcas sociales */
  roblox: solidIcon(
    `<path fill-rule="evenodd" d="M6.2 1.8 22.2 6.2 17.8 22.2 1.8 17.8 6.2 1.8Zm3.6 5.8-1.1 5.6 5.6 1.1 1.1-5.6-5.6-1.1Z"/>`
  ),
  discord: solidIcon(
    `<path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.6 1.2a18 18 0 0 0-5.6 0L8.6 3a19.8 19.8 0 0 0-4.9 1.5C.6 9.1-.1 13.7.4 18.2a19.9 19.9 0 0 0 6 3l1.3-2.1a12 12 0 0 1-2-1l.5-.4a14 14 0 0 0 11.6 0l.5.4a12 12 0 0 1-2 1l1.3 2.2a19.9 19.9 0 0 0 6-3c.5-5.2-.7-9.8-3.3-13.9ZM8 15.3c-1.1 0-2.1-1.1-2.1-2.5S6.8 10.3 8 10.3s2.1 1.1 2.1 2.5-1 2.5-2.1 2.5Zm8 0c-1.1 0-2.1-1.1-2.1-2.5s1-2.5 2.1-2.5 2.1 1.1 2.1 2.5-1 2.5-2.1 2.5Z"/>`
  ),
  youtube: solidIcon(
    `<path fill-rule="evenodd" d="M23 12s0-3.8-.5-5.6a2.9 2.9 0 0 0-2-2C18.6 4 12 4 12 4s-6.6 0-8.5.4a2.9 2.9 0 0 0-2 2C1 8.2 1 12 1 12s0 3.8.5 5.6a2.9 2.9 0 0 0 2 2C5.4 20 12 20 12 20s6.6 0 8.5-.4a2.9 2.9 0 0 0 2-2C23 15.8 23 12 23 12ZM9.8 8.2v7.6l6.6-3.8-6.6-3.8Z"/>`
  ),
  x: solidIcon(
    `<path d="M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2l7.3-8.3L2 3h6.4l4.4 5.9L17.7 3Zm-1.1 16.1h1.7L8 4.8H6.2l10.4 14.3Z"/>`
  ),
  instagram: solidIcon(
    `<path fill-rule="evenodd" d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"/>`
  ),
  tiktok: solidIcon(
    `<path d="M16.3 2c.3 2.6 1.8 4.2 4.4 4.4v3c-1.6 0-3.1-.5-4.4-1.4v6.7c0 4.2-2.7 7.3-6.7 7.3A6.4 6.4 0 0 1 3.2 15.6c0-3.8 2.9-6.6 6.8-6.6.4 0 .8 0 1.2.1v3.2a3.2 3.2 0 1 0 2.1 3V2h3Z"/>`
  ),
};

const state = {
  lang: "es",
  filter: "all",
  selectedRole: "",
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const PLACEHOLDER_RE = /(00000000|0000000000|XXXXXXXX|example\.com)/i;
const YEAR = new Date().getFullYear();
let toastTimer = null;
let statsAnimated = false;

/* ==========================================================================
   02. UTILIDADES
   ========================================================================== */
function t(path) {
  const value = path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), CONFIG.strings[state.lang]);
  return value !== undefined ? value : path;
}

/** Devuelve el texto en el idioma actual de un objeto { es, en }. */
function L(value) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[state.lang] ?? value.es ?? "";
}

function isPlaceholderHref(href) {
  return !href || PLACEHOLDER_RE.test(href);
}

function formatStat(value, format = "plain", lang = state.lang) {
  const decimal = lang === "es" ? "," : ".";
  const trim = (number, digits) =>
    number.toFixed(digits).replace(/\.0+$/, "").replace(".", decimal);

  if (format === "compact") {
    if (value >= 1000000) return `${trim(value / 1000000, 1)}M`;
    if (value >= 1000) return `${trim(value / 1000, 1)}K`;
    return String(Math.round(value));
  }
  if (format === "decimal") return trim(value, 1);
  return new Intl.NumberFormat(lang).format(Math.round(value));
}

function hydrateIcons(root = document) {
  $$("[data-icon]", root).forEach((el) => {
    const name = el.dataset.icon;
    if (ICONS[name]) el.innerHTML = ICONS[name];
  });
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  const openDialog = $("dialog[open]");
  const parent = openDialog || document.body;
  if (toast.parentElement !== parent) parent.appendChild(toast);
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 4200);
}

/** Enlaza los CTA marcados con data-link a los enlaces de config.js. */
function syncConfigLinks() {
  const map = {
    group: CONFIG.links.robloxGroup,
    roblox: CONFIG.links.robloxProfile,
    discord: CONFIG.links.discord,
    youtube: CONFIG.links.youtube,
    x: CONFIG.links.x,
    tiktok: CONFIG.links.tiktok,
    instagram: CONFIG.links.instagram,
    balloon: CONFIG.games.find((game) => game.id === "balloon-royale")?.primaryHref,
  };

  $$("[data-link]").forEach((link) => {
    const href = map[link.dataset.link];
    if (!href) return;
    link.setAttribute("href", href);
    if (/^https?:/i.test(href)) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });
}

/* ==========================================================================
   03. i18n (ES / EN)
   ========================================================================== */
function applyTranslations() {
  $$("[data-i18n]").forEach((el) => {
    let value = t(el.dataset.i18n);
    if (typeof value !== "string") return;
    if (value.includes("{year}")) value = value.replace("{year}", YEAR);
    el.textContent = value;
  });

  $$("[data-i18n-html]").forEach((el) => {
    const value = t(el.dataset.i18nHtml);
    if (typeof value === "string") el.innerHTML = value;
  });

  $$("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
  });

  $$("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  $$("[data-close-modal]").forEach((btn) => {
    btn.setAttribute("aria-label", t("a11y.close"));
  });

  const meta = t("meta");
  document.title = meta.title;
  const description = $('meta[name="description"]');
  if (description) description.setAttribute("content", meta.description);
  const ogTitle = $('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", meta.title);
  const ogDescription = $('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", meta.description);
  const twTitle = $('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute("content", meta.title);
  const twDescription = $('meta[name="twitter:description"]');
  if (twDescription) twDescription.setAttribute("content", meta.description);

  $$("[data-lang]").forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  updateNavToggleLabel();
}

function setLanguage(lang, persist = true) {
  if (!["es", "en"].includes(lang) || lang === state.lang) {
    if (lang === state.lang) {
      applyTranslations();
      renderAll();
    }
    return;
  }

  state.lang = lang;
  document.documentElement.lang = lang;
  if (persist) {
    try {
      localStorage.setItem("fjforge-lang", lang);
    } catch {
      /* almacenamiento no disponible */
    }
  }

  applyTranslations();
  renderAll();
}

function updateNavToggleLabel() {
  const toggle = $("#nav-toggle");
  if (!toggle) return;
  const open = document.documentElement.classList.contains("nav-open");
  toggle.setAttribute("aria-label", t(open ? "a11y.menuClose" : "a11y.menuOpen"));
}

/* ==========================================================================
   04. RENDER DEL CONTENIDO
   ========================================================================== */
function renderAll() {
  if (!$("#stats")?.children.length) renderStats();
  else refreshStatLabels();

  renderGames();
  renderPillars();
  renderPipeline();
  renderDevlogs();
  renderRoles();
  renderSocials();
  updateFilterCounts();
  observeReveals();
}

/* ---- Métricas ---- */
function renderStats() {
  const container = $("#stats");
  if (!container) return;

  statsAnimated = false;
  container.innerHTML = CONFIG.stats
    .map(
      (stat, index) => `
      <div class="stat reveal" style="--delay:${index * 70}ms">
        <span class="stat__icon">${ICONS[stat.icon] || ""}</span>
        <div class="stat__body">
          <span class="stat__value" data-target="${stat.value}" data-format="${stat.format}" data-suffix="${stat.suffix}">0${stat.suffix}</span>
          <span class="stat__label">${L(stat.label)}</span>
        </div>
      </div>`
    )
    .join("");

  initCounters();
  observeReveals();
}

function refreshStatLabels() {
  $$("#stats .stat").forEach((statEl, index) => {
    const config = CONFIG.stats[index];
    if (!config) return;
    const label = statEl.querySelector(".stat__label");
    if (label) label.textContent = L(config.label);
    const value = statEl.querySelector(".stat__value");
    if (value && value.dataset.done === "1") {
      value.textContent = `${formatStat(config.value, config.format)}${config.suffix}`;
    }
  });
}

function initCounters() {
  const values = $$("#stats .stat__value");
  if (!values.length) return;

  if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
    values.forEach((el) => {
      el.dataset.done = "1";
      el.textContent = `${formatStat(Number(el.dataset.target), el.dataset.format)}${el.dataset.suffix || ""}`;
    });
    statsAnimated = true;
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  values.forEach((el) => observer.observe(el));
}

function animateCounter(el) {
  if (el.dataset.done === "1") return;
  const target = Number(el.dataset.target) || 0;
  const format = el.dataset.format;
  const suffix = el.dataset.suffix || "";
  const duration = 1500;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = `${formatStat(target * eased, format)}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.dataset.done = "1";
      el.textContent = `${formatStat(target, format)}${suffix}`;
      statsAnimated = true;
    }
  };
  requestAnimationFrame(tick);
}

/* ---- Juegos ---- */
function statusTagClass(status) {
  return `tag--${status}`;
}

function statusLabel(status) {
  const cap = `${status.charAt(0).toUpperCase()}${status.slice(1)}`;
  const value = t(`games.status${cap}`);
  return value === `games.status${cap}` ? t(`games.filter${cap}`) : value;
}

function gameMedia(game) {
  const badges = [
    `<span class="tag ${statusTagClass(game.status)}">${statusLabel(game.status)}</span>`,
    ...(game.badges || []).map((badge) => `<span class="tag tag--new">${L(badge)}</span>`),
  ].join("");

  if (game.cover) {
    const srcset = game.coverSmall
      ? `srcset="${game.coverSmall} 640w, ${game.cover} 1280w" sizes="(min-width: 900px) 55vw, 100vw"`
      : "";
    return `
      <div class="game-card__media">
        <img src="${game.cover}" ${srcset} alt="${L(game.coverAlt) || game.name}" width="1280" height="720" loading="lazy">
        <div class="game-card__badges">${badges}</div>
      </div>`;
  }

  if (game.placeholderArt === "roll") {
    return `
      <div class="game-card__media game-card__media--art">
        <img src="assets/img/roll-a-mutant-art.svg" alt="${game.name}" width="1280" height="720" loading="lazy">
        <div class="game-card__badges">${badges}</div>
      </div>`;
  }

  return `
    <div class="open-art">
      <span class="open-art__number">03</span>
      <span class="open-art__spark">${ICONS.spark}</span>
      <span class="open-art__label">FJFORGE / 2027</span>
      <div class="game-card__badges">${badges}</div>
    </div>`;
}

function renderGames() {
  const grid = $("#games-grid");
  if (!grid) return;

  grid.innerHTML = [...CONFIG.games]
    .sort((a, b) => a.order - b.order)
    .map((game, index) => {
      const featured = game.featured === true || (game.status === "available" && index === 0);
      const layoutClass = game.placeholderArt === "open" ? "game-card--open" : featured ? "" : "game-card--vertical";
      const classes = ["game-card", featured ? "game-card--featured" : "", layoutClass, "reveal"]
        .filter(Boolean)
        .join(" ");

      const external = /^https?:/i.test(game.primaryHref);
      const linkAttrs = external ? 'target="_blank" rel="noopener noreferrer"' : "";
      const icon =
        game.status === "available" ? "play" : game.status === "development" ? "discord" : "arrowRight";

      const metrics = game.metrics
        .map(
          (metric) => `
          <div class="metric">
            <span class="metric__value">${metric.value}</span>
            <span class="metric__label">${L(metric.label)}</span>
          </div>`
        )
        .join("");

      const features =
        featured && game.features
          ? `<ul class="check-list game-card__features">${L(game.features)
              .slice(0, 3)
              .map((feature) => `<li><span class="icon">${ICONS.check}</span>${feature}</li>`)
              .join("")}</ul>`
          : "";

      return `
        <article class="${classes}" data-status="${game.status}" data-game-id="${game.id}" style="--delay:${Math.min(index * 70, 140)}ms">
          ${gameMedia(game)}
          <div class="game-card__body">
            <p class="game-card__genre">${L(game.genre)}</p>
            <h3 class="game-card__title">${game.name}</h3>
            <p class="game-card__desc">${L(game.description)}</p>
            ${features}
            <div class="game-card__metrics">${metrics}</div>
            <div class="game-card__actions">
              <a class="btn btn--primary btn--sm" href="${game.primaryHref}" ${linkAttrs}>
                <span class="icon">${ICONS[icon]}</span>${L(game.primaryCta)}
              </a>
              <button class="btn btn--ghost btn--sm" type="button" data-open-game="${game.id}">
                ${t("games.details")}<span class="icon">${ICONS.arrowRight}</span>
              </button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  applyFilter();
  observeReveals();
}

function updateFilterCounts() {
  $$("[data-filter-count]").forEach((el) => {
    const filter = el.dataset.filterCount;
    const count =
      filter === "all" ? CONFIG.games.length : CONFIG.games.filter((game) => game.status === filter).length;
    el.textContent = count;
    const button = el.closest("[data-filter]");
    if (button) button.hidden = count === 0 && filter !== "all";
  });
}

function applyFilter() {
  const cards = $$("#games-grid .game-card");
  let visible = 0;
  cards.forEach((card) => {
    const show = state.filter === "all" || card.dataset.status === state.filter;
    card.classList.toggle("is-hidden", !show);
    if (show) visible += 1;
  });
  const empty = $("#games-empty");
  if (empty) empty.hidden = visible > 0;
}

/* ---- Pilares y pipeline ---- */
function renderPillars() {
  const container = $("#pillars");
  if (!container) return;

  container.innerHTML = CONFIG.pillars
    .map(
      (pillar, index) => `
      <article class="pillar reveal" style="--delay:${index * 60}ms">
        <span class="pillar__index">0${index + 1}</span>
        <span class="pillar__icon">${ICONS[pillar.icon] || ICONS.spark}</span>
        <h3 class="pillar__title">${L(pillar.title)}</h3>
        <p class="pillar__text">${L(pillar.text)}</p>
      </article>`
    )
    .join("");
}

function renderPipeline() {
  const container = $("#pipeline");
  if (!container) return;
  const steps = t("about.steps");
  if (!Array.isArray(steps)) return;

  container.innerHTML = steps
    .map(
      (step, index) => `
      <li class="pipeline__step">
        <span class="pipeline__num">0${index + 1}</span>
        <h4>${step.title}</h4>
        <p>${step.text}</p>
      </li>`
    )
    .join("");
}

/* ---- Devlogs ---- */
function renderDevlogs() {
  const container = $("#devlogs-grid");
  if (!container) return;

  container.innerHTML = CONFIG.devlogs
    .map((devlog, index) => {
      const hasImage = devlog.cover.includes("/");
      const variant = hasImage ? "" : `cover--${devlog.cover}`;
      const iconName = devlog.cover === "art" ? "palette" : devlog.cover === "community" ? "users" : "spark";
      const cover = hasImage
        ? `<img src="${devlog.cover}" alt="" width="1280" height="720" loading="lazy">`
        : `<span class="cover__icon">${ICONS[iconName]}</span><span class="cover__number">0${index + 1}</span>`;

      return `
        <article class="devlog-card ${devlog.featured ? "devlog-card--featured" : ""} reveal" style="--delay:${Math.min(index * 70, 180)}ms">
          <div class="devlog-card__cover ${variant}">
            ${cover}
            <span class="tag cover__tag">${L(devlog.tag)}</span>
            ${devlog.featured ? `<span class="devlog-card__latest">${t("devlogs.latest")}</span>` : ""}
          </div>
          <div class="devlog-card__body">
            <div class="devlog-card__meta">
              <span>${L(devlog.date)}</span>
              <span class="dot" aria-hidden="true"></span>
              <span>${L(devlog.readTime)}</span>
            </div>
            <h3 class="devlog-card__title">${L(devlog.title)}</h3>
            <p class="devlog-card__excerpt">${L(devlog.excerpt)}</p>
            ${
              devlog.highlights
                ? `<ul class="check-list devlog-card__highlights">${L(devlog.highlights)
                    .map((item) => `<li><span class="icon">${ICONS.check}</span>${item}</li>`)
                    .join("")}</ul>`
                : ""
            }
            <button class="devlog-card__more" type="button" data-open-devlog="${devlog.id}">
              ${t("devlogs.read")}<span class="icon">${ICONS.arrowUpRight}</span>
            </button>
          </div>
        </article>`;
    })
    .join("");
}

/* ---- Roles, redes y footer ---- */
function renderRoles() {
  const chips = $("#role-chips");
  const select = $("#field-role");
  if (!chips || !select) return;

  const selected = state.selectedRole;

  chips.innerHTML = CONFIG.roles
    .map(
      (role, index) => `
      <button class="role-chip ${String(index) === selected ? "is-active" : ""}" type="button"
              data-role="${index}" aria-pressed="${String(index) === selected}">
        ${L(role)}
      </button>`
    )
    .join("");

  select.innerHTML =
    `<option value="">${t("community.formRolePlaceholder")}</option>` +
    CONFIG.roles
      .map((role, index) => `<option value="${index}" ${String(index) === selected ? "selected" : ""}>${L(role)}</option>`)
      .join("");
}

function renderSocials() {
  const list = $("#social-list");
  const footer = $("#footer-socials");
  const mobile = $("#mobile-socials");

  if (list) {
    list.innerHTML = CONFIG.socials
      .map(
        (social) => `
        <a class="social-btn ${social.primary ? "social-btn--primary" : ""}" href="${social.href}"
           target="_blank" rel="noopener noreferrer" aria-label="${social.label}">
          <span class="social-btn__icon"><span class="icon">${ICONS[social.icon] || ICONS.globe}</span></span>
          <span class="social-btn__text">
            <strong>${social.label}</strong>
            <small>${social.handle}</small>
          </span>
          <span class="social-btn__arrow"><span class="icon">${ICONS.arrowUpRight}</span></span>
        </a>`
      )
      .join("");
  }

  if (footer) {
    footer.innerHTML = CONFIG.socials
      .map(
        (social) => `
        <a class="footer-social" href="${social.href}" target="_blank" rel="noopener noreferrer"
           aria-label="${social.label}" title="${social.label}">
          <span class="icon">${ICONS[social.icon] || ICONS.globe}</span>
        </a>`
      )
      .join("");
  }

  if (mobile) {
    mobile.innerHTML = CONFIG.socials
      .map(
        (social) => `
        <a class="mobile-social" href="${social.href}" target="_blank" rel="noopener noreferrer"
           aria-label="${social.label}" title="${social.label}">
          <span class="icon">${ICONS[social.icon] || ICONS.globe}</span>
        </a>`
      )
      .join("");
  }
}

/* ==========================================================================
   05. MODALES
   ========================================================================== */
function openDialog(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  document.documentElement.classList.add("modal-open");
  hydrateIcons(dialog);
}

function initDialogs() {
  $$("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => btn.closest("dialog")?.close());
  });

  $$("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      if (!$("dialog[open]")) {
        document.documentElement.classList.remove("modal-open");
        const toast = $("#toast");
        if (toast && toast.parentElement !== document.body) document.body.appendChild(toast);
      }
    });
  });

  $("#game-modal-content")?.addEventListener("click", (event) => {
    const thumb = event.target.closest("[data-gallery-src]");
    if (!thumb || !$("#game-modal")) return;
    const main = $("#game-modal-image");
    if (!main) return;
    main.src = thumb.dataset.gallerySrc;
    main.alt = thumb.dataset.galleryAlt || "";
    $$(".gallery-thumb", $("#game-modal-content")).forEach((el) => el.classList.remove("is-active"));
    thumb.classList.add("is-active");
  });
}

function modalTags(game) {
  const tags = [
    `<span class="tag ${statusTagClass(game.status)}">${statusLabel(game.status)}</span>`,
    ...(game.badges || []).map((badge) => `<span class="tag tag--new">${L(badge)}</span>`),
  ];
  return tags.join("");
}

function openGameModal(gameId) {
  const game = CONFIG.games.find((item) => item.id === gameId);
  const dialog = $("#game-modal");
  const content = $("#game-modal-content");
  if (!game || !dialog || !content) return;

  const gallery = game.gallery || [];
  const first = gallery[0];
  const external = /^https?:/i.test(game.primaryHref);
  const linkAttrs = external ? 'target="_blank" rel="noopener noreferrer"' : "";
  const icon = game.status === "available" ? "play" : game.status === "development" ? "discord" : "arrowRight";

  const galleryMarkup = first
    ? `
      <div class="game-modal__gallery">
        <div class="game-modal__main">
          <img id="game-modal-image" src="${first.src}" alt="${L(first.alt) || game.name}" width="1280" height="720">
        </div>
        ${
          gallery.length > 1
            ? `<div class="game-modal__thumbs" role="group" aria-label="${t("a11y.gallery")}">
                ${gallery
                  .map(
                    (image, index) => `
                    <button class="gallery-thumb ${index === 0 ? "is-active" : ""}" type="button"
                            data-gallery-src="${image.src}" data-gallery-alt="${L(image.alt)}"
                            aria-label="${t("a11y.thumbnail")} ${index + 1}">
                      <img src="${image.src}" alt="" width="1280" height="720" loading="lazy">
                    </button>`
                  )
                  .join("")}
              </div>`
            : ""
        }
      </div>`
    : `
      <div class="open-art" style="min-height:280px;border-radius:12px">
        <span class="open-art__number">03</span>
        <span class="open-art__spark">${ICONS.spark}</span>
        <span class="open-art__label">FJFORGE / 2027</span>
      </div>`;

  content.innerHTML = `
    <div class="game-modal__grid">
      ${galleryMarkup}
      <div class="game-modal__info">
        <div class="game-modal__tags">${modalTags(game)}</div>
        <h2 class="game-modal__title" id="game-modal-title">${game.name}</h2>
        <p class="game-modal__tagline">${L(game.tagline)}</p>
        <p class="game-modal__desc">${L(game.longDescription)}</p>
        <div class="game-modal__stats">
          ${game.metrics
            .map(
              (metric) => `
              <div class="metric">
                <span class="metric__value">${metric.value}</span>
                <span class="metric__label">${L(metric.label)}</span>
              </div>`
            )
            .join("")}
          <div class="metric">
            <span class="metric__value">${L(game.release)}</span>
            <span class="metric__label">${t("modal.release")}</span>
          </div>
        </div>
        <h3 class="game-modal__features-title">${t("modal.features")}</h3>
        <ul class="check-list">
          ${L(game.features)
            .map((feature) => `<li><span class="icon">${ICONS.check}</span>${feature}</li>`)
            .join("")}
        </ul>
        <div class="game-modal__actions">
          <a class="btn btn--primary btn--sm" href="${game.primaryHref}" ${linkAttrs}>
            <span class="icon">${ICONS[icon]}</span>${L(game.primaryCta)}
          </a>
          <button class="btn btn--ghost btn--sm" type="button" data-close-modal>
            ${t("modal.close")}
          </button>
        </div>
      </div>
    </div>`;

  hydrateIcons(content);
  const closeBtn = content.querySelector("[data-close-modal]");
  if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

  openDialog(dialog);
}

function openDevlogModal(devlogId) {
  const index = CONFIG.devlogs.findIndex((item) => item.id === devlogId);
  const devlog = CONFIG.devlogs[index];
  const dialog = $("#devlog-modal");
  const content = $("#devlog-modal-content");
  if (!devlog || !dialog || !content) return;

  const hasImage = devlog.cover.includes("/");
  const iconName = devlog.cover === "art" ? "palette" : devlog.cover === "community" ? "users" : "spark";
  const cover = hasImage
    ? `<div class="article-cover">
        <img src="${devlog.cover}" alt="" width="1280" height="720">
        <span class="tag article-cover__tag">${L(devlog.tag)}</span>
      </div>`
    : `<div class="article-cover cover--${devlog.cover}" style="min-height:220px">
        <span class="cover__icon">${ICONS[iconName]}</span>
        <span class="cover__number">0${index + 1}</span>
        <span class="tag article-cover__tag">${L(devlog.tag)}</span>
      </div>`;

  content.innerHTML = `
    ${cover}
    <div class="article-meta">
      <span>${L(devlog.date)}</span>
      <span class="dot" aria-hidden="true"></span>
      <span>${L(devlog.readTime)}</span>
    </div>
    <h2 class="article-title" id="devlog-modal-title">${L(devlog.title)}</h2>
    <div class="article-body">
      ${L(devlog.body)
        .map((paragraph) => `<p>${paragraph}</p>`)
        .join("")}
    </div>
    <div class="article-footer">
      <a class="btn btn--primary btn--sm" href="${CONFIG.links.discord}" target="_blank" rel="noopener noreferrer">
        <span class="icon">${ICONS.discord}</span>${t("devlogs.viewAll")}
      </a>
      <button class="btn btn--ghost btn--sm" type="button" data-close-modal>${t("modal.close")}</button>
    </div>`;

  content.querySelector("[data-close-modal]")?.addEventListener("click", () => dialog.close());
  openDialog(dialog);
}

function openLegalModal(type) {
  const section = CONFIG.strings[state.lang][type] || CONFIG.strings[state.lang].legal;
  const dialog = $("#legal-modal");
  const content = $("#legal-modal-content");
  if (!dialog || !content) return;

  const email = CONFIG.brand.email;
  const paragraphs = (section.paragraphs || [])
    .map((paragraph) => {
      const html = paragraph.replace(
        "{email}",
        `<a href="mailto:${email}">${email}</a>`
      );
      return `<p>${html}</p>`;
    })
    .join("");

  content.innerHTML = `
    <h2 class="legal-title" id="legal-modal-title">${section.title}</h2>
    <div class="legal-body">${paragraphs}</div>
    <div class="article-footer">
      <button class="btn btn--ghost btn--sm" type="button" data-close-modal>${t("modal.close")}</button>
    </div>`;

  content.querySelector("[data-close-modal]")?.addEventListener("click", () => dialog.close());
  openDialog(dialog);
}

/* ==========================================================================
   06. NAVEGACIÓN, SCROLL Y ANIMACIONES
   ========================================================================== */
const revealObserver =
  !REDUCED_MOTION && "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
      )
    : null;

function observeReveals(root = document) {
  const elements = $$(".reveal:not(.is-visible):not(.is-observed)", root);
  elements.forEach((el) => {
    el.classList.add("is-observed");
    if (revealObserver) revealObserver.observe(el);
    else el.classList.add("is-visible");
  });
}

function initReveals() {
  $$("[data-reveal]").forEach((el) => {
    el.classList.add("reveal");
    if (el.dataset.revealDelay) el.style.setProperty("--delay", `${el.dataset.revealDelay}ms`);
  });
  observeReveals();
}

function initNav() {
  const toggle = $("#nav-toggle");
  const mobileNav = $("#mobile-nav");
  const main = $("#contenido");
  const footer = $(".footer");
  if (!toggle || !mobileNav) return;

  const closeMenu = () => {
    document.documentElement.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    mobileNav.setAttribute("aria-hidden", "true");
    if (main) main.inert = false;
    if (footer) footer.inert = false;
    updateNavToggleLabel();
  };

  const openMenu = () => {
    document.documentElement.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
    mobileNav.setAttribute("aria-hidden", "false");
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    updateNavToggleLabel();
    window.setTimeout(() => $(".mobile-nav__link")?.focus(), 120);
  };

  toggle.addEventListener("click", () => {
    if (document.documentElement.classList.contains("nav-open")) {
      closeMenu();
      toggle.focus();
    } else {
      openMenu();
    }
  });

  $$("[data-nav-mobile]").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
      toggle.focus();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.documentElement.classList.contains("nav-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 900px)");
  const handleDesktopChange = (event) => {
    if (event.matches && document.documentElement.classList.contains("nav-open")) closeMenu();
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleDesktopChange);
  else if (desktopQuery.addListener) desktopQuery.addListener(handleDesktopChange);}

function initScrollUI() {
  const header = $("#site-header");
  const bar = $("#scroll-progress-bar");
  const toTop = $("#to-top");
  const sections = ["inicio", "juegos", "estudio", "devlogs", "comunidad"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = $$(".nav__link");
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (bar) bar.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
    if (toTop) toTop.classList.toggle("is-visible", y > 560);

    const probe = y + window.innerHeight * 0.3;
    let current = "inicio";
    sections.forEach((section) => {
      if (section.offsetTop <= probe) current = section.id;
    });
    navLinks.forEach((link) => link.classList.toggle("is-active", link.dataset.nav === current));

    ticking = false;
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

function initHeroParallax() {
  const stage = $("#hero-stage");
  const hero = $(".hero");
  if (!stage || !hero || REDUCED_MOTION) return;
  if (!window.matchMedia("(pointer: fine)").matches) return;

  let frame = null;
  let pointer = { x: 0, y: 0 };

  const render = () => {
    stage.style.transform = `perspective(1200px) rotateX(${(-pointer.y * 2.6).toFixed(2)}deg) rotateY(${(pointer.x * 3.4).toFixed(2)}deg)`;
    frame = null;
  };

  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    pointer = {
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    };
    if (!frame) frame = requestAnimationFrame(render);
  });

  hero.addEventListener("pointerleave", () => {
    if (frame) cancelAnimationFrame(frame);
    frame = null;
    stage.style.transform = "";
  });
}

/* ==========================================================================
   07. PARTÍCULAS, CONTADORES Y PARALLAX
   ========================================================================== */
function initSparks() {
  const canvas = $("#sparks");
  if (!canvas || REDUCED_MOTION) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const colors = ["242,98,43", "240,166,60", "255,45,149", "255,122,60"];
  let width = 0;
  let height = 0;
  let particles = [];
  let rafId = null;
  let visible = true;
  let resizeTimer = null;

  const makeParticle = (initial = false) => ({
    x: Math.random() * width,
    y: initial ? Math.random() * height : height + 8 + Math.random() * 40,
    vx: (Math.random() - 0.5) * 0.16,
    vy: -(0.1 + Math.random() * 0.32),
    r: 0.5 + Math.random() * 1.5,
    alpha: 0.12 + Math.random() * 0.42,
    color: colors[Math.floor(Math.random() * colors.length)],
    phase: Math.random() * Math.PI * 2,
  });

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    if (!width || !height) return;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.max(22, Math.min(64, Math.round(width / 20)));
    particles = Array.from({ length: target }, () => makeParticle(true));
  };

  const draw = (now) => {
    if (!visible) {
      rafId = null;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    particles.forEach((particle) => {
      particle.x += particle.vx + Math.sin(now / 2400 + particle.phase) * 0.045;
      particle.y += particle.vy;
      if (particle.y < -12 || particle.x < -12 || particle.x > width + 12) {
        Object.assign(particle, makeParticle(false));
      }
      const twinkle = 0.72 + Math.sin(now / 620 + particle.phase) * 0.28;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${particle.color},${particle.alpha * twinkle})`;
      ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalCompositeOperation = "source-over";
    rafId = requestAnimationFrame(draw);
  };

  const start = () => {
    if (rafId === null) rafId = requestAnimationFrame(draw);
  };
  const stop = () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  };

  resize();
  start();

  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 180);
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.01 }
    ).observe(canvas);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else if (visible) start();
  });
}

/* ==========================================================================
   08. FORMULARIO DE CONTACTO
   ========================================================================== */
function showFieldError(form, name, message) {
  const span = form.querySelector(`[data-error-for="${name}"]`);
  const input = form.elements[name];
  if (span) span.textContent = message;
  if (input) input.setAttribute("aria-invalid", "true");
}

function clearFieldError(form, name) {
  const span = form.querySelector(`[data-error-for="${name}"]`);
  const input = form.elements[name];
  if (span) span.textContent = "";
  if (input) input.removeAttribute("aria-invalid");
}

function initForm() {
  const form = $("#join-form");
  if (!form) return;

  const status = $("#form-status");
  const submit = $("#join-submit");

  const setStatus = (type, message) => {
    if (!status) return;
    status.hidden = false;
    status.classList.toggle("is-error", type === "error");
    status.textContent = message;
  };

  form.addEventListener("input", (event) => {
    if (event.target?.name) clearFieldError(form, event.target.name);
  });

  form.elements.role?.addEventListener("change", () => {
    clearFieldError(form, "role");
    state.selectedRole = form.elements.role.value;
    $$(".role-chip", form).forEach((chip) => {
      const active = chip.dataset.role === state.selectedRole;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
  });

  $("#role-chips")?.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-role]");
    if (!chip) return;
    state.selectedRole = chip.dataset.role;
    form.elements.role.value = state.selectedRole;
    clearFieldError(form, "role");
    $$(".role-chip", form).forEach((item) => {
      const active = item.dataset.role === state.selectedRole;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!status || !submit) return;

    const name = form.elements.name.value.trim();
    const contact = form.elements.contact.value.trim();
    const roleIndex = form.elements.role.value;
    const message = form.elements.message.value.trim();
    const errors = {};

    if (name.length < 2) errors.name = t("community.errorName");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const contactIsValid = contact.includes("@") ? emailPattern.test(contact) : contact.length >= 2;
    if (!contactIsValid) errors.contact = t("community.errorContact");
    if (roleIndex === "") errors.role = t("community.errorRole");
    if (message.length < 10) errors.message = t("community.errorMessage");

    ["name", "contact", "role", "message"].forEach((field) => clearFieldError(form, field));

    if (Object.keys(errors).length) {
      Object.entries(errors).forEach(([field, error]) => showFieldError(form, field, error));
      const first = Object.keys(errors)[0];
      form.elements[first]?.focus();
      status.hidden = true;
      return;
    }

    const role = CONFIG.roles[Number(roleIndex)]?.[state.lang] || CONFIG.roles[Number(roleIndex)]?.es || "";
    const payload = {
      name,
      contact,
      role,
      message,
      lang: state.lang,
      source: "fjforge-studios-web",
    };

    const label = submit.querySelector("span:not(.icon)");
    const originalLabel = label ? label.textContent : "";

    submit.disabled = true;
    if (label) label.textContent = t("community.formSending");
    status.hidden = true;

    try {
      const endpoint = (CONFIG.links.formEndpoint || "").trim();
      const hasEndpoint = endpoint && !isPlaceholderHref(endpoint);

      if (hasEndpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error("Form endpoint error");
      } else {
        const subject = encodeURIComponent(`[Colaboración] ${name} — ${role}`);
        const body = encodeURIComponent(
          `Nombre: ${name}\nContacto: ${contact}\nRol: ${role}\nIdioma: ${state.lang}\n\n${message}`
        );
        window.location.href = `mailto:${CONFIG.brand.email}?subject=${subject}&body=${body}`;
      }

      setStatus("success", t("community.formSuccess").replace("{email}", CONFIG.brand.email));
      showToast(t("toast.sent"));
      if (label) label.textContent = originalLabel;

      if (hasEndpoint) {
        form.reset();
        state.selectedRole = "";
        renderRoles();
      }
    } catch {
      setStatus("error", t("community.formError").replace("{email}", CONFIG.brand.email));
    } finally {
      submit.disabled = false;
      if (label) label.textContent = t("community.formSubmit");
    }
  });
}

/* ==========================================================================
   09. ARRANQUE
   ========================================================================== */
function initClickDelegation() {
  document.addEventListener("click", (event) => {
    /* Enlaces placeholder: aviso claro en vez de abrir una URL falsa */
    const link = event.target.closest("a[href]");
    if (link) {
      const href = link.getAttribute("href");
      if (isPlaceholderHref(href)) {
        event.preventDefault();
        showToast(t("toast.placeholder"));
        return;
      }
    }

    const gameButton = event.target.closest("[data-open-game]");
    if (gameButton) {
      openGameModal(gameButton.dataset.openGame);
      return;
    }

    const devlogButton = event.target.closest("[data-open-devlog]");
    if (devlogButton) {
      openDevlogModal(devlogButton.dataset.openDevlog);
      return;
    }

    const legalButton = event.target.closest("[data-legal]");
    if (legalButton) {
      openLegalModal(legalButton.dataset.legal);
    }
  });

  $("#game-filters")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    $$(".filter").forEach((filter) => {
      const active = filter.dataset.filter === state.filter;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    applyFilter();
  });

  $$("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
}

function init() {
  document.documentElement.classList.remove("no-js");

  hydrateIcons(document);
  syncConfigLinks();
  initClickDelegation();
  initDialogs();
  initNav();
  initForm();

  let initialLang = "es";
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    const stored = localStorage.getItem("fjforge-lang");
    if (fromUrl === "en" || fromUrl === "es") initialLang = fromUrl;
    else if (stored === "en" || stored === "es") initialLang = stored;
  } catch {
    /* sin acceso a URL/localStorage */
  }

  state.lang = initialLang;
  document.documentElement.lang = initialLang;
  applyTranslations();
  renderAll();

  initReveals();
  initScrollUI();
  initSparks();
  initHeroParallax();

  /* Mantener el año del copyright actualizado */
  const copyright = $("#copyright");
  if (copyright) copyright.textContent = t("footer.copyright").replace("{year}", YEAR);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
