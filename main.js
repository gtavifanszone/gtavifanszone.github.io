/* ==========================================================================
   LEONIDA FILES · Lógica de la web (JavaScript sin dependencias)
   Índice: utilidades · tema · cabecera · reveal · noticias · personajes ·
   mapa · vehículos · tráilers · galería · guías · contacto · diálogos · init
   ========================================================================== */
(function () {
  "use strict";

  var CFG = window.GTA_CONFIG || {};
  var DATA = window.GTA_DATA;
  if (!DATA) { console.error("GTA_DATA no está definido"); return; }

  /* ---------- Utilidades ---------- */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtDate(iso) {
    var d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  }
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function img(name) { return name + ".svg"; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function delay(i) { return "style=\"--d:" + Math.min(i, 8) * 0.06 + "s\""; }

  /* ---------- Tema claro/oscuro ---------- */
  var root = document.documentElement;
  var themeBtn = $("#themeToggle");
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    if (themeBtn) themeBtn.setAttribute("aria-pressed", String(t === "dark"));
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0a0612" : "#fff6ee");
  }
  applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next); store("theme", next);
  });

  /* ---------- Cabecera, menú, scroll, parallax ---------- */
  var header = $(".site-header");
  var progress = $("#scrollProgress");
  var nav = $("#mainNav");
  var burger = $("#burger");
  var heroSky = $(".hero-sky"), heroCity = $(".hero-city"), heroGlow = $(".hero-glow");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = "scaleX(" + (h > 0 ? Math.min(y / h, 1) : 0) + ")";
    if (!reduceMotion && y < window.innerHeight * 1.2) {
      if (heroSky) heroSky.style.transform = "translate3d(0," + (y * 0.22).toFixed(1) + "px,0)";
      if (heroCity) heroCity.style.transform = "translate3d(0," + (y * 0.07).toFixed(1) + "px,0)";
      if (heroGlow) heroGlow.style.marginTop = (y * 0.12).toFixed(1) + "px";
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }
  burger.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("is-open") && !nav.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });

  // Enlace activo según la sección visible
  var navLinks = {};
  $$("[data-nav]").forEach(function (a) { navLinks[a.getAttribute("data-nav")] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id === "novedades" ? "inicio" : en.target.id;
        Object.keys(navLinks).forEach(function (k) {
          navLinks[k].classList.toggle("is-active", k === id);
          if (k === id) navLinks[k].setAttribute("aria-current", "true"); else navLinks[k].removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Animaciones de entrada (reveal) ---------- */
  var revealIO = ("IntersectionObserver" in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }) : null;
  function observeReveals(scope) {
    $$(".reveal:not(.is-in)", scope).forEach(function (el) {
      if (revealIO) revealIO.observe(el); else el.classList.add("is-in");
    });
  }

  /* ---------- Noticias ---------- */
  var newsSorted = DATA.news.slice().sort(function (a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; });

  function highlight(text, q) {
    var safe = esc(text);
    if (!q) return safe;
    var re = new RegExp("(" + esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return safe.replace(re, "<mark>$1</mark>");
  }
  function newsCard(n, i, q, big) {
    return '<article class="news-card reveal" ' + delay(i) + ' data-id="' + esc(n.id) + '">' +
      '<div class="news-media"><span class="badge" data-cat="' + esc(n.cat) + '">' + esc(n.cat) + '</span>' +
      '<img src="' + img(n.img) + '" alt="" loading="lazy" decoding="async" width="1200" height="750"></div>' +
      '<div class="news-body"><div class="news-meta"><time datetime="' + esc(n.date) + '">' + fmtDate(n.date) + '</time><span aria-hidden="true">·</span><span>' + esc(n.source) + '</span></div>' +
      '<h3>' + highlight(n.title, q) + '</h3><p>' + highlight(n.summary, q) + '</p>' +
      '<a class="news-link" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">Leer la fuente<span aria-hidden="true">→</span><span class="sr-only"> (se abre en otra pestaña)</span></a></div></article>';
  }

  var latestGrid = $("#latestGrid");
  var homeNews = newsSorted.filter(function (n) { return n.home; }).slice(0, 3);
  if (homeNews.length < 3) homeNews = newsSorted.slice(0, 3);
  latestGrid.innerHTML = homeNews.map(function (n, i) { return newsCard(n, i, "", i === 0); }).join("");

  var state = { q: "", cat: "all" };
  var newsGrid = $("#newsGrid"), newsCount = $("#newsCount"), newsEmpty = $("#newsEmpty");
  var filtersBox = $("#newsFilters");

  function renderFilters() {
    var cats = ["all"].concat(DATA.categories);
    filtersBox.innerHTML = cats.map(function (c) {
      var count = c === "all" ? DATA.news.length : DATA.news.filter(function (n) { return n.cat === c; }).length;
      return '<button type="button" class="chip' + (state.cat === c ? " is-active" : "") + '" data-cat="' + esc(c) + '" aria-pressed="' + (state.cat === c) + '">' +
        (c === "all" ? "Todas" : esc(c)) + ' <small>(' + count + ")</small></button>";
    }).join("");
  }
  function renderNews() {
    var q = norm(state.q.trim());
    var list = newsSorted.filter(function (n) {
      if (state.cat !== "all" && n.cat !== state.cat) return false;
      if (!q) return true;
      return norm(n.title + " " + n.summary + " " + n.cat + " " + n.source).indexOf(q) !== -1;
    });
    newsGrid.innerHTML = list.map(function (n, i) { return newsCard(n, i, state.q.trim()); }).join("");
    newsEmpty.hidden = list.length > 0;
    newsCount.textContent = list.length === 0 ? "Sin resultados"
      : list.length + (list.length === 1 ? " noticia" : " noticias") + (state.q.trim() || state.cat !== "all" ? " encontradas" : " en total");
    observeReveals(newsGrid);
  }
  filtersBox.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-cat]"); if (!b) return;
    state.cat = b.getAttribute("data-cat"); renderFilters(); renderNews();
  });
  var searchTimer;
  $("#newsSearch").addEventListener("input", function (e) {
    clearTimeout(searchTimer);
    var v = e.target.value;
    searchTimer = setTimeout(function () { state.q = v; renderNews(); }, 120);
  });
  $("#newsReset").addEventListener("click", function () {
    state.q = ""; state.cat = "all"; $("#newsSearch").value = ""; renderFilters(); renderNews();
  });
  // Brillo que sigue al ratón en las tarjetas
  document.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".news-card"); if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  renderFilters(); renderNews();

  /* ---------- Diálogos (utilidad común) ---------- */
  function openDialog(d) {
    if (!d) return;
    if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeDialog(d) {
    if (d.close) d.close(); else d.removeAttribute("open");
    document.body.style.overflow = "";
  }
  $$("dialog").forEach(function (d) {
    d.addEventListener("close", function () { document.body.style.overflow = ""; });
    d.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) { closeDialog(d); return; }
      var r = d.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) closeDialog(d);
    });
  });
  $$("[data-dialog]").forEach(function (b) {
    b.addEventListener("click", function () { openDialog(document.getElementById(b.getAttribute("data-dialog"))); });
  });

  /* ---------- Personajes ---------- */
  var charGrid = $("#charGrid");
  var chars = DATA.characters;
  charGrid.innerHTML = chars.map(function (c, i) {
    var lead = c.tag === "Protagonista";
    return '<button type="button" class="char-card reveal' + (lead ? " is-lead" : "") + '" data-id="' + esc(c.id) + '" data-tag="' + esc(c.tag) + '" style="--h:' + c.hue + ';--d:' + Math.min(i, 8) * 0.06 + 's" aria-haspopup="dialog">' +
      '<span class="avatar" aria-hidden="true">' + esc(c.initials) + '</span>' +
      '<span class="char-tag">' + esc(c.tag) + '</span>' +
      '<h3>' + esc(c.name) + '</h3><p class="char-role">' + esc(c.role) + '</p>' +
      '<span class="char-more">Ver ficha <span aria-hidden="true">→</span></span></button>';
  }).join("");

  $("#charFilters").addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    $$("#charFilters .chip").forEach(function (c) { c.classList.toggle("is-active", c === b); });
    var f = b.getAttribute("data-filter");
    $$(".char-card", charGrid).forEach(function (card) {
      card.hidden = !(f === "all" || card.getAttribute("data-tag") === f);
    });
  });
  charGrid.addEventListener("click", function (e) {
    var card = e.target.closest(".char-card"); if (!card) return;
    var c = chars.filter(function (x) { return x.id === card.getAttribute("data-id"); })[0]; if (!c) return;
    $("#dlgCharBody").innerHTML =
      '<div style="--h:' + c.hue + '"><span class="avatar" aria-hidden="true">' + esc(c.initials) + '</span>' +
      '<p class="char-tag" style="--h:' + c.hue + '">' + esc(c.tag) + " · " + esc(c.role) + '</p>' +
      '<h2 id="dlgCharTitle">' + esc(c.name) + '</h2><p>' + esc(c.bio) + '</p>' +
      '<ul class="trait-list">' + c.traits.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + '</ul>' +
      '<p class="small" style="margin-top:20px">Resumen propio a partir de las descripciones oficiales de Rockstar Games y prensa especializada. Consulta la <a href="https://www.rockstargames.com/VI" target="_blank" rel="noopener noreferrer" style="color:var(--pink)">web oficial</a> para el texto original.</p></div>';
    openDialog($("#dlgChar"));
  });

  /* ---------- Mapa ---------- */
  var markers = $("#mapMarkers"), panel = $("#regionPanel"), chipsBox = $("#regionChips");
  var regions = DATA.regions;
  var currentRegion = null;

  function labelOf(r) { return r.name.replace(" National Park", ""); }
  markers.innerHTML = regions.map(function (r) {
    return '<g class="marker" role="button" tabindex="0" data-id="' + esc(r.id) + '" style="--c:' + r.color + '" transform="translate(' + r.x + ',' + r.y + ')" aria-label="' + esc(r.name) + '">' +
      '<circle class="halo" r="26"/><circle class="dot" r="11"/><text x="19" y="6">' + esc(labelOf(r)) + '</text></g>';
  }).join("");
  chipsBox.innerHTML = regions.map(function (r) {
    return '<button type="button" class="chip" data-id="' + esc(r.id) + '" style="--c:' + r.color + '"><i aria-hidden="true"></i>' + esc(labelOf(r)) + "</button>";
  }).join("");

  function selectRegion(id, focus) {
    var r = regions.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    currentRegion = id;
    panel.style.setProperty("--c", r.color);
    panel.innerHTML =
      '<div class="rp-media"><img src="' + img(r.scene) + '" alt="Ilustración original inspirada en ' + esc(r.name) + '" width="1200" height="750"></div>' +
      '<div class="rp-body"><h3>' + esc(r.name) + '</h3>' +
      (r.inspired ? '<p class="rp-insp">Inspirada en: ' + esc(r.inspired) + "</p>" : "") +
      '<p>' + esc(r.summary) + '</p><ul class="rp-list">' + r.highlights.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul></div>";
    $$(".marker", markers).forEach(function (m) { m.classList.toggle("is-active", m.getAttribute("data-id") === id); });
    $$(".chip", chipsBox).forEach(function (c) { c.classList.toggle("is-active", c.getAttribute("data-id") === id); });
  }
  markers.addEventListener("click", function (e) { var m = e.target.closest(".marker"); if (m) selectRegion(m.getAttribute("data-id")); });
  markers.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var m = e.target.closest(".marker"); if (!m) return;
    e.preventDefault(); selectRegion(m.getAttribute("data-id"));
  });
  chipsBox.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (c) selectRegion(c.getAttribute("data-id")); });
  selectRegion(regions[0].id);

  /* ---------- Vehículos ---------- */
  var ICONS = {
    car: '<path d="M6 42v-8l6-9c1-2 3-3 5-3h24c2 0 4 1 5 3l7 9v8z"/><path d="M14 34h38M28 22v12"/><circle cx="18" cy="43" r="5.5"/><circle cx="46" cy="43" r="5.5"/>',
    bike: '<circle cx="15" cy="44" r="9"/><circle cx="49" cy="44" r="9"/><path d="M15 44l12-17h11l11 17M27 27l7 17H15M38 27l-3-8h8"/>',
    boat: '<path d="M6 38h52l-8 13H14z"/><path d="M20 38v-9h19l8 9M30 29V14l11 15"/><path d="M6 58q5-4 10 0t10 0t10 0t10 0t10 0" />',
    airboat: '<path d="M8 48h40l7-8H15z"/><path d="M22 40v-9h15v9"/><circle cx="52" cy="26" r="10"/><path d="M52 16v20M42 26h20"/><path d="M52 36v4"/>',
    kayak: '<path d="M4 40q28-16 56 0q-28 16-56 0z"/><path d="M14 12l36 40"/><ellipse cx="13" cy="11" rx="7" ry="3.5" transform="rotate(48 13 11)"/><ellipse cx="51" cy="53" rx="7" ry="3.5" transform="rotate(48 51 53)"/>',
    tram: '<rect x="10" y="14" width="44" height="34" rx="6"/><path d="M16 20h13v11H16zM35 20h13v11H35zM10 38h44M32 14V7M23 7h18"/><circle cx="21" cy="52" r="3"/><circle cx="43" cy="52" r="3"/><path d="M6 59h52"/>'
  };
  function icon(name) {
    return '<svg class="veh-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  $("#vehGrid").innerHTML = DATA.vehicles.map(function (v, i) {
    var label = v.level === "oficial" ? "Visto en material oficial" : "Según la prensa";
    return '<article class="veh-card reveal" ' + delay(i) + ">" + icon(v.icon) + "<h3>" + esc(v.name) + "</h3><p>" + esc(v.text) +
      '</p><span class="level ' + esc(v.level) + '">' + label + "</span></article>";
  }).join("");

  /* ---------- Galería + lightbox ---------- */
  var gal = DATA.gallery;
  var vehGalIdx = [1, 2, 3, 6];
  function galItem(g, idx, i) {
    return '<button type="button" class="gal-item reveal" ' + delay(i) + ' data-idx="' + idx + '" aria-label="Ampliar: ' + esc(g.title) + '">' +
      '<img src="' + img(g.src) + '" alt="' + esc(g.title) + ". " + esc(g.cap) + '" loading="lazy" decoding="async" width="1200" height="750"><span>' + esc(g.title) + "</span></button>";
  }
  $("#gallery").innerHTML = gal.map(function (g, i) { return galItem(g, i, i); }).join("");
  $("#vehGallery").innerHTML = vehGalIdx.map(function (idx, i) { return galItem(gal[idx], idx, i); }).join("");

  var lb = { list: [], i: 0 };
  function showLb() {
    var g = gal[lb.list[lb.i]];
    $("#lbImg").src = img(g.src);
    $("#lbImg").alt = g.title + ". " + g.cap;
    $("#lbCap").textContent = g.title + " — " + g.cap + "  (" + (lb.i + 1) + "/" + lb.list.length + ")";
  }
  function openLb(list, idx) {
    lb.list = list; lb.i = Math.max(0, list.indexOf(idx)); showLb(); openDialog($("#dlgLight"));
  }
  function stepLb(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; showLb(); }
  $("#gallery").addEventListener("click", function (e) {
    var b = e.target.closest(".gal-item"); if (b) openLb(gal.map(function (_, i) { return i; }), +b.getAttribute("data-idx"));
  });
  $("#vehGallery").addEventListener("click", function (e) {
    var b = e.target.closest(".gal-item"); if (b) openLb(vehGalIdx, +b.getAttribute("data-idx"));
  });
  $("#lbPrev").addEventListener("click", function () { stepLb(-1); });
  $("#lbNext").addEventListener("click", function () { stepLb(1); });
  $("#dlgLight").addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") stepLb(-1); else if (e.key === "ArrowRight") stepLb(1);
  });

  /* ---------- Tráilers ---------- */
  $("#trailerGrid").innerHTML = DATA.trailers.map(function (t, i) {
    return '<article class="trailer-card reveal" ' + delay(i) + '><div class="tr-media"><img src="' + img(t.scene) + '" alt="" loading="lazy" decoding="async" width="1200" height="750">' +
      '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg></span></div>' +
      '<div class="tr-body"><time datetime="' + esc(t.date) + '">' + fmtDate(t.date) + "</time><h3>" + esc(t.title) + "</h3><p>" + esc(t.text) + "</p>" +
      '<a class="btn btn-ghost btn-sm" href="' + esc(t.url) + '" target="_blank" rel="noopener noreferrer">' + esc(t.label) + '<span class="sr-only"> (se abre en otra pestaña)</span></a></div></article>';
  }).join("");
  $("#videoLinks").innerHTML = DATA.videoLinks.map(function (l) {
    return '<li class="reveal"><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(l.title) + "</strong><span>" + esc(l.text) + "</span></a></li>";
  }).join("");

  /* ---------- Guías (pestañas accesibles) ---------- */
  var tabsBox = $("#guideTabs"), gPanel = $("#guidePanel");
  var tabs = DATA.guideTabs, activeTab = tabs[0].id;
  tabsBox.innerHTML = tabs.map(function (t) {
    return '<button type="button" class="tab" role="tab" id="tab-' + esc(t.id) + '" aria-controls="guidePanel" aria-selected="false" tabindex="-1" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>";
  }).join("");
  function selectTab(id, focus) {
    activeTab = id;
    $$(".tab", tabsBox).forEach(function (b) {
      var on = b.getAttribute("data-id") === id;
      b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    gPanel.setAttribute("aria-labelledby", "tab-" + id);
    gPanel.innerHTML = (DATA.guides[id] || []).map(function (g, i) {
      return '<article class="guide-card" style="animation-delay:' + i * 0.05 + 's"><span class="num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span><h3>" + esc(g.h) + "</h3><p>" + esc(g.p) + "</p></article>";
    }).join("");
  }
  tabsBox.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) selectTab(b.getAttribute("data-id")); });
  tabsBox.addEventListener("keydown", function (e) {
    var idx = tabs.map(function (t) { return t.id; }).indexOf(activeTab), n = tabs.length, next = null;
    if (e.key === "ArrowRight") next = (idx + 1) % n;
    else if (e.key === "ArrowLeft") next = (idx - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next !== null) { e.preventDefault(); selectTab(tabs[next].id, true); }
  });
  selectTab(activeTab);

  /* ---------- Fuentes, legal y contacto ---------- */
  $("#sourceList").innerHTML = DATA.sources.map(function (s) {
    return '<li><a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">' + esc(s.n) + "</a></li>";
  }).join("");
  if (CFG.lastReview) { var lr = $("#lastReview"); lr.setAttribute("datetime", CFG.lastReview); lr.textContent = fmtDate(CFG.lastReview); }
  if (CFG.ownerName) $("#legalOwner").textContent = CFG.ownerName;
  if (CFG.contactEmail) $("#legalContact").textContent = CFG.contactEmail;
  if (CFG.gaId) $("#privAnalytics").textContent = "Si lo aceptas en el aviso de cookies, se usa Google Analytics para medir visitas de forma agregada. Si lo rechazas, no se carga ningún script de análisis.";

  var form = $("#contactForm"), status = $("#formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ["name", "email", "message"].forEach(function (k) { f[k].classList.remove("is-invalid"); });
    if (!f.name.value.trim()) { f.name.classList.add("is-invalid"); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim())) { f.email.classList.add("is-invalid"); ok = false; }
    if (f.message.value.trim().length < 10) { f.message.classList.add("is-invalid"); ok = false; }
    status.className = "form-status";
    if (!ok) { status.classList.add("err"); status.textContent = "Revisa los campos marcados: nombre, un email válido y un mensaje de al menos 10 caracteres."; return; }
    if (!CFG.contactEmail) { status.classList.add("err"); status.textContent = "El formulario aún no está activo. Vuelve a intentarlo en unos días."; return; }
    var body = f.message.value.trim() + "\n\n— " + f.name.value.trim() + " (" + f.email.value.trim() + ")";
    window.location.href = "mailto:" + encodeURIComponent(CFG.contactEmail) + "?subject=" + encodeURIComponent("Contacto desde " + (CFG.siteName || "la web")) + "&body=" + encodeURIComponent(body);
    status.classList.add("ok"); status.textContent = "Se abrirá tu programa de correo para enviar el mensaje. ¡Gracias!";
    form.reset();
  });

  /* ---------- Inicio ---------- */
  observeReveals(document);
})();
