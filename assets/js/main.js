/* ==========================================================================
   FJFORGE STUDIOS — LÓGICA DE LA WEB
   Sin dependencias. Todo el contenido editable está en config.js.
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const state = { lang: "es", arena: 0, skin: 0 };

/* ---- Textos ---- */
const t = (path) => path.split(".").reduce((o, k) => o?.[k], CONFIG.strings[state.lang]) ?? path;
const L = (value) => (typeof value === "object" && value ? value[state.lang] ?? value.es : value ?? "");
const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const PLAY_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>`;

function applyTexts() {
  document.documentElement.lang = state.lang;
  document.title = t("meta.title");
  $('meta[name="description"]').content = t("meta.description");
  $$("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n).replace("{year}", new Date().getFullYear())));
  $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
  $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-i18n-placeholder]").forEach((el) => (el.placeholder = t(el.dataset.i18nPlaceholder)));
  $$("[data-lang]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.lang === state.lang)));
  $("#hero-status").textContent = t(CONFIG.links.play ? "hero.live" : "hero.soon");
  syncMenuLabel();
  syncPauseButton();
}

function setLanguage(lang) {
  state.lang = lang;
  try { localStorage.setItem("fjforge-lang", lang); } catch { /* almacenamiento bloqueado */ }
  applyTexts();
  renderAll();
}

/* ---- Enlaces: los que están vacíos en config.js no se muestran ---- */
const SOCIALS = [
  ["instagram", "Instagram"], ["group", "Roblox"], ["discord", "Discord"], ["youtube", "YouTube"], ["tiktok", "TikTok"], ["x", "X"],
];

function initLinks() {
  $$("[data-link]").forEach((el) => {
    const href = CONFIG.links[el.dataset.link];
    el.hidden = !href;
    if (href) el.href = href;
  });
  if (CONFIG.links.play) $("#hero-trailer").classList.add("btn--line");
  $("#hero-explore").hidden = Boolean(CONFIG.links.play || CONFIG.links.discord);

  const links = SOCIALS.filter(([id]) => CONFIG.links[id])
    .map(([id, name]) => `<a href="${esc(CONFIG.links[id])}" target="_blank" rel="noopener">${name}</a>`).join("");
  $$("[data-socials]").forEach((el) => { el.innerHTML = links; el.hidden = !links; });
  const hasForm = Boolean(CONFIG.links.formEndpoint);
  $("#join-form").hidden = !hasForm;
  $("#comunidad").classList.toggle("community--links", !hasForm);
}

/* ---- Arenas ---- */
function renderArenas() {
  $("#arena-list").innerHTML = CONFIG.arenas.map((arena, i) => `
    <button type="button" role="tab" id="arena-tab-${i}" aria-controls="arena-panel" data-arena="${i}">
      <img src="${arena.poster}" alt="" width="1280" height="720" loading="lazy">
      <span><strong>${esc(L(arena.name))}</strong><span class="arena__text">${esc(L(arena.text))}</span></span>
    </button>`).join("");
  $("#rules").innerHTML = t("arenas.rules").map((r) => `<div><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p></div>`).join("");
  selectArena(state.arena);
}

function selectArena(index) {
  state.arena = index;
  const arena = CONFIG.arenas[index];
  const video = $("#arena-video");
  $$("[data-arena]").forEach((tab, i) => {
    tab.setAttribute("aria-selected", String(i === index));
    tab.tabIndex = i === index ? 0 : -1;
  });
  $("#arena-panel").setAttribute("aria-labelledby", `arena-tab-${index}`);
  if (video.dataset.id === arena.id) return;
  video.dataset.id = arena.id;
  video.poster = arena.poster;
  video.src = arena.video;
  if (video.dataset.visible === "true") playQuietly(video);
}

function initArenas() {
  const list = $("#arena-list");
  list.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-arena]");
    if (tab) selectArena(Number(tab.dataset.arena));
  });
  list.addEventListener("keydown", (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    selectArena((state.arena + step + CONFIG.arenas.length) % CONFIG.arenas.length);
    $(`#arena-tab-${state.arena}`).focus();
  });
}

/* ---- Globos ---- */
function renderSkins() {
  $("#skin-list").innerHTML = CONFIG.skins.map((skin, i) => `
    <button type="button" data-skin="${i}" aria-label="${esc(L(skin.name))}" style="--rarity:${CONFIG.rarities[skin.rarity].color}">
      <img src="assets/img/skins/${skin.id}-mini.jpg" alt="" width="200" height="200" loading="lazy">
    </button>`).join("");
  selectSkin(state.skin);
}

function selectSkin(index) {
  state.skin = index;
  const skin = CONFIG.skins[index];
  const rarity = CONFIG.rarities[skin.rarity];
  const ability = CONFIG.abilities[skin.ability];
  $$("[data-skin]").forEach((el, i) => el.setAttribute("aria-pressed", String(i === index)));
  const image = $("#skin-image");
  image.src = `assets/img/skins/${skin.id}.jpg`;
  image.alt = L(skin.name);
  $("#skin-info").style.setProperty("--rarity", rarity.color);
  $("#skin-info").innerHTML = `
    <h3>${esc(L(skin.name))}</h3>
    <p class="stage__rarity">${esc(L(rarity.name))}</p>
    <p class="stage__ability"><strong>${esc(L(ability.name))}.</strong> ${esc(L(ability.text))}</p>
    <p class="stage__recharge">${esc(t("skins.recharge").replace("{n}", ability.cooldown))}</p>`;
}

function initSkins() {
  const list = $("#skin-list");
  const preload = (e) => {
    const el = e.target.closest("[data-skin]");
    if (el) new Image().src = `assets/img/skins/${CONFIG.skins[el.dataset.skin].id}.jpg`;
  };
  list.addEventListener("pointerover", preload);
  list.addEventListener("focusin", preload);
  list.addEventListener("click", (e) => {
    const el = e.target.closest("[data-skin]");
    if (el) selectSkin(Number(el.dataset.skin));
  });
}

/* ---- Vídeos ---- */
function renderVideos() {
  $("#reel").innerHTML = CONFIG.videos.map((v) => `
    <button class="clip${v.vertical ? " clip--tall" : ""}" type="button" data-video="${v.id}">
      <span class="clip__frame">
        <img src="${v.poster}" alt="" width="${v.vertical ? 540 : 1280}" height="${v.vertical ? 960 : 720}" loading="lazy">
        <span class="clip__play">${PLAY_ICON}</span>
      </span>
      <span class="clip__title"><span class="sr-only">${esc(t("a11y.play"))}: </span>${esc(L(v.title))} <span class="clip__time">${v.length}</span></span>
    </button>`).join("");
}

function openVideo(id) {
  const item = CONFIG.videos.find((v) => v.id === id);
  if (!item) return;
  const video = $("#player-video");
  $("#player").classList.toggle("player--tall", Boolean(item.vertical));
  $("#player-title").textContent = L(item.title);
  video.poster = item.poster;
  video.src = item.src;
  $("#player").showModal();
  video.play().catch(() => { /* el visitante puede darle a reproducir */ });
}

/* ---- Estudio y novedades ---- */
function renderStudio() {
  $("#process").innerHTML = t("studio.steps").map((s) => `<li><strong>${esc(s.title)}</strong><span>${esc(s.text)}</span></li>`).join("");
  $("#projects").innerHTML = CONFIG.projects.map((p) => `
    <article class="project">
      ${p.image ? `<img src="${p.image}" alt="" width="1280" height="720" loading="lazy">` : ""}
      <div><h4>${esc(L(p.name))}</h4><p class="project__status">${esc(L(p.status))}</p><p>${esc(L(p.text))}</p></div>
    </article>`).join("");
}

function renderNews() {
  $("#news-list").innerHTML = CONFIG.devlogs.map((d) => `
    <article class="post">
      <img src="${d.cover}" alt="" width="1280" height="720" loading="lazy">
      <div>
        <p class="post__meta">${esc(L(d.date))}</p>
        <h3><button type="button" data-post="${d.id}">${esc(L(d.title))}</button></h3>
        <p>${esc(L(d.excerpt))}</p>
      </div>
    </article>`).join("");
}

function openSheet(html) {
  $("#sheet-content").innerHTML = html;
  $("#sheet").showModal();
  $("#sheet").scrollTop = 0;
}

function openPost(id) {
  const d = CONFIG.devlogs.find((item) => item.id === id);
  if (!d) return;
  openSheet(`<img src="${d.cover}" alt="" width="1280" height="720">
    <div class="sheet__body"><p class="post__meta">${esc(L(d.date))}</p><h2 id="sheet-title">${esc(L(d.title))}</h2>
    ${L(d.body).map((p) => `<p>${esc(p)}</p>`).join("")}</div>`);
}

function openLegal(type) {
  openSheet(`<div class="sheet__body"><h2 id="sheet-title">${esc(t(`${type}.title`))}</h2>
    ${t(`${type}.paragraphs`).map((p) => `<p>${esc(p)}</p>`).join("")}</div>`);
}

function initDialogs() {
  $$("dialog").forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    });
  });
  $("#player").addEventListener("close", () => {
    if ($("#player").open) return; /* ya se ha abierto otro vídeo */
    const video = $("#player-video");
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-video], [data-post], [data-legal]");
    if (!el) return;
    if (el.dataset.video) openVideo(el.dataset.video);
    else if (el.dataset.post) openPost(el.dataset.post);
    else openLegal(el.dataset.legal);
  });
}

/* ---- Vídeos de ambiente: solo se mueven si se ven y si el visitante quiere ---- */
let ambientPaused = reducedMotion.matches;

function playQuietly(video) {
  if (!ambientPaused) video.play().catch(() => { /* queda el póster */ });
}

function syncPauseButton() {
  const button = $("#hero-pause");
  button.classList.toggle("is-paused", ambientPaused);
  button.setAttribute("aria-label", t(ambientPaused ? "a11y.resume" : "a11y.pause"));
}

function initAmbient() {
  const videos = [$("#hero-video"), $("#arena-video")];
  const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    target.dataset.visible = String(isIntersecting);
    if (isIntersecting) playQuietly(target);
    else target.pause();
  }), { threshold: 0.15 });
  videos.forEach((v) => observer.observe(v));

  $("#hero-pause").addEventListener("click", () => {
    ambientPaused = !ambientPaused;
    videos.forEach((v) => {
      if (ambientPaused) v.pause();
      else if (v.dataset.visible === "true") playQuietly(v);
    });
    syncPauseButton();
  });
}

/* ---- Menú ---- */
const menuOpen = () => document.body.classList.contains("menu-open");

function syncMenuLabel() {
  $("#menu-btn").setAttribute("aria-label", t(menuOpen() ? "a11y.menuClose" : "a11y.menuOpen"));
}

function toggleMenu(open) {
  document.body.classList.toggle("menu-open", open);
  $("#menu-btn").setAttribute("aria-expanded", String(open));
  syncMenuLabel();
}

function initMenu() {
  $("#menu-btn").addEventListener("click", () => toggleMenu(!menuOpen()));
  $("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen()) { toggleMenu(false); $("#menu-btn").focus(); }
  });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => { if (e.matches) toggleMenu(false); });

  const links = $$("#nav a");
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    const link = links.find((a) => a.hash === `#${entry.target.id}`);
    if (entry.isIntersecting) link?.setAttribute("aria-current", "true");
    else link?.removeAttribute("aria-current");
  }), { rootMargin: "-45% 0px -54% 0px" });
  $$("main > section").forEach((s) => observer.observe(s));
}

/* ---- Formulario ---- */
function renderRoles() {
  const select = $("#f-role");
  const current = select.value;
  select.innerHTML = `<option value="">${esc(t("community.formRolePlaceholder"))}</option>`
    + CONFIG.roles.map((r, i) => `<option value="${i}">${esc(L(r))}</option>`).join("");
  select.value = current;
}

function initForm() {
  const form = $("#join-form");
  const status = $("#form-status");
  const submit = $("#join-submit");
  const setError = (name, message = "") => {
    $(`#e-${name}`).textContent = message;
    if (message) form.elements[name].setAttribute("aria-invalid", "true");
    else form.elements[name].removeAttribute("aria-invalid");
  };

  form.addEventListener("input", (e) => { if (e.target.name) setError(e.target.name); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const contactOk = data.contact.includes("@") ? /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.contact) : data.contact.length >= 2;
    const errors = {
      name: data.name.length < 2 ? t("community.errorName") : "",
      contact: contactOk ? "" : t("community.errorContact"),
      role: data.role === "" ? t("community.errorRole") : "",
      message: data.message.length < 10 ? t("community.errorMessage") : "",
    };
    Object.entries(errors).forEach(([name, message]) => setError(name, message));
    status.textContent = "";
    const first = Object.keys(errors).find((name) => errors[name]);
    if (first) {
      form.elements[first].focus();
      return;
    }

    const role = L(CONFIG.roles[Number(data.role)]);

    submit.disabled = true;
    submit.textContent = t("community.formSending");
    try {
      const response = await fetch(CONFIG.links.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, role, lang: state.lang, source: "fjforge-studios-web" }),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      status.textContent = t("community.formSent");
    } catch {
      status.textContent = t("community.formError");
    } finally {
      submit.disabled = false;
      submit.textContent = t("community.formSubmit");
    }
  });
}

/* ---- Arranque ---- */
function renderAll() {
  renderArenas();
  renderSkins();
  renderVideos();
  renderStudio();
  renderNews();
  renderRoles();
}

function savedLanguage() {
  const valid = (lang) => (Object.hasOwn(CONFIG.strings, lang ?? "") ? lang : null);
  let stored = null;
  try { stored = localStorage.getItem("fjforge-lang"); } catch { /* almacenamiento bloqueado */ }
  return valid(new URLSearchParams(location.search).get("lang")) ?? valid(stored) ?? "es";
}

state.lang = savedLanguage();
initLinks();
applyTexts();
renderAll();
$$("[data-lang]").forEach((el) => el.addEventListener("click", () => setLanguage(el.dataset.lang)));
initArenas();
initSkins();
initDialogs();
initAmbient();
initMenu();
initForm();
