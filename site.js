/* Fitur bersama semua halaman: dark mode, tombol WA/back-to-top,
   pencarian project, breadcrumb + prev/next + share di detail,
   statistik hitung naik, link Jasa di nav. Ikon: Font Awesome. */
(function () {
  "use strict";

  var WA_NUMBER = "6281241081143";
  var THEME_KEY = "portfolio-theme";
  var path = location.pathname;
  var inProject = /\/project\/[^/]+\.html$/.test(path);
  var base = inProject ? "../" : "";
  var page = path.split("/").pop() || "index.html";

  function t(key, fallback) {
    if (window.Lang && window.Lang.t) {
      var v = window.Lang.t(key);
      if (v && v !== key) return v;
    }
    return fallback;
  }
  function lang() {
    return document.documentElement.lang === "id" ? "id" : "en";
  }

  /* ---------- Dark mode ---------- */
  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  }
  function setTheme(theme, save) {
    document.documentElement.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#171310" : "#c8a27a");
    if (save) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      var dark = theme === "dark";
      btn.innerHTML = '<i class="fa-solid ' + (dark ? "fa-sun" : "fa-moon") + '" aria-hidden="true"></i>';
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute(
        "aria-label",
        dark ? t("ui.theme.light", "Switch to light mode") : t("ui.theme.dark", "Switch to dark mode")
      );
      btn.title = btn.getAttribute("aria-label");
    });
  }
  // Tema awal sudah diset inline di <head> (localStorage / prefers-color-scheme).
  if (!document.documentElement.getAttribute("data-theme")) {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    setTheme(
      saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
      false
    );
  }

  /* ---------- Nav: link Jasa + tombol tema ---------- */
  document.querySelectorAll(".top-nav").forEach(function (nav) {
    if (page !== "services.html" && !nav.querySelector(".nav-services")) {
      var a = document.createElement("a");
      a.href = base + "services.html";
      a.className = "nav-link nav-services";
      a.innerHTML = '<i class="fa-solid fa-briefcase" aria-hidden="true"></i><span data-i18n="ft.services">Services</span>';
      var resume = nav.querySelector('a[href$="resume.html"]');
      if (resume) nav.insertBefore(a, resume);
      else nav.appendChild(a);
    }
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "theme-toggle";
    btn.addEventListener("click", function () {
      setTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
    nav.appendChild(btn);
  });
  setTheme(currentTheme(), false);

  /* ---------- Tombol melayang: WhatsApp + back to top ---------- */
  function waHref() {
    var msg =
      lang() === "id"
        ? "Halo Nabil, saya mau tanya soal jasa pembuatan website."
        : "Hi Nabil, I'd like to ask about your website services.";
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }
  var dock = document.createElement("div");
  dock.className = "float-dock";
  dock.innerHTML =
    '<button type="button" class="float-btn to-top" hidden><i class="fa-solid fa-arrow-up" aria-hidden="true"></i></button>' +
    '<a class="float-btn wa-float" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>';
  document.body.appendChild(dock);
  var waBtn = dock.querySelector(".wa-float");
  var topBtn = dock.querySelector(".to-top");
  function refreshDock() {
    waBtn.href = waHref();
    waBtn.setAttribute("aria-label", t("ui.wa", "Chat on WhatsApp"));
    waBtn.title = t("ui.wa", "Chat on WhatsApp");
    topBtn.setAttribute("aria-label", t("ui.top", "Back to top"));
    topBtn.title = t("ui.top", "Back to top");
  }
  refreshDock();
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function onScroll() { topBtn.hidden = window.scrollY < 600; }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Pencarian + filter project ---------- */
  var searchInput = document.getElementById("project-search");
  if (searchInput) {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
    var countEl = document.getElementById("project-count");
    var emptyEl = document.getElementById("project-empty");
    var activeFilter = "all";
    function applyProjectFilter() {
      var q = searchInput.value.trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card) {
        var okCat = activeFilter === "all" || card.getAttribute("data-cat") === activeFilter;
        var okText = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
        card.hidden = !(okCat && okText);
        if (!card.hidden) shown++;
      });
      if (countEl) {
        countEl.textContent =
          shown + " / " + cards.length + " " + t("prj.count", "projects shown");
      }
      if (emptyEl) emptyEl.hidden = shown !== 0;
    }
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        activeFilter = btn.getAttribute("data-filter");
        applyProjectFilter();
      });
    });
    searchInput.addEventListener("input", applyProjectFilter);
    document.addEventListener("langchange", applyProjectFilter);
    applyProjectFilter();
  }

  /* ---------- Detail project: breadcrumb, prev/next, share ---------- */
  var PROJECTS = [
    ["muslimapps.html", "Muslim Apps"],
    ["weather.html", "Weather Dashboard"],
    ["bmdiesel.html", "BmDiesel"],
    ["gamepembelajaran.html", "Penjelajah Hijau"],
    ["yayasamufid.html", "Yayasan Mufid"],
    ["aquatrack.html", "AquaTrack"],
    ["timeandtodo.html", "Flowly"],
    ["monopoligame.html", "Game Monopoli"],
    ["robloxgame.html", "Roblox Game"],
    ["hideandseek.html", "Hide and Seek 3D"],
  ];
  if (inProject) {
    var idx = -1;
    PROJECTS.forEach(function (p, i) { if (p[0] === page) idx = i; });
    if (idx !== -1) {
      var prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
      var next = PROJECTS[(idx + 1) % PROJECTS.length];
      var hero = document.querySelector(".hero");
      if (hero) {
        var crumb = document.createElement("nav");
        crumb.className = "breadcrumb";
        crumb.setAttribute("aria-label", "Breadcrumb");
        crumb.innerHTML =
          '<a href="../home.html"><i class="fa-solid fa-house" aria-hidden="true"></i> <span data-i18n="ui.crumb.home">Home</span></a>' +
          '<i class="fa-solid fa-chevron-right crumb-sep" aria-hidden="true"></i>' +
          '<a href="../projects.html" data-i18n="ui.crumb.projects">Projects</a>' +
          '<i class="fa-solid fa-chevron-right crumb-sep" aria-hidden="true"></i>' +
          '<span aria-current="page">' + PROJECTS[idx][1] + "</span>";
        hero.parentNode.insertBefore(crumb, hero);
      }
      var container = document.querySelector(".container");
      if (container) {
        var navBox = document.createElement("div");
        navBox.className = "project-pager";
        navBox.innerHTML =
          '<a class="pager-link pager-prev" href="' + prev[0] + '">' +
          '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>' +
          '<span><small data-i18n="ui.prev">Previous project</small><strong>' + prev[1] + "</strong></span></a>" +
          '<button type="button" class="pager-share"><i class="fa-solid fa-share-nodes" aria-hidden="true"></i>' +
          '<span data-i18n="ui.share">Share</span></button>' +
          '<a class="pager-link pager-next" href="' + next[0] + '">' +
          '<span><small data-i18n="ui.next">Next project</small><strong>' + next[1] + "</strong></span>" +
          '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>';
        container.appendChild(navBox);
        var shareBtn = navBox.querySelector(".pager-share");
        shareBtn.addEventListener("click", function () {
          var data = { title: document.title, url: location.href };
          function copied() {
            var label = shareBtn.querySelector("span");
            var old = label.textContent;
            label.textContent = t("ui.copied", "Link copied");
            setTimeout(function () { label.textContent = old; }, 2000);
          }
          if (navigator.share) {
            navigator.share(data).catch(function () {});
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(location.href).then(copied).catch(function () {});
          }
        });
      }
    }
  }

  /* ---------- Statistik hitung naik (angka yang sudah ada) ---------- */
  var statEls = document.querySelectorAll(".stat-num");
  if (statEls.length && !reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var el = entry.target;
        var m = el.textContent.trim().match(/^(\d+)(.*)$/);
        if (!m) return;
        var target = parseInt(m[1], 10);
        var suffix = m[2] || "";
        var start = null;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 900, 1);
          el.innerHTML = Math.round(target * p) + (suffix ? "<span>" + suffix + "</span>" : "");
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    statEls.forEach(function (el) { io.observe(el); });
  }

  document.addEventListener("langchange", function () {
    refreshDock();
    setTheme(currentTheme(), false);
  });
})();

/* ===== Fitur interaktif tambahan ===== */
(function () {
  "use strict";
  var EMAIL = "shonabil27@gmail.com";
  var WA = "6281241081143";
  var path = location.pathname;
  var inProject = /\/project\/[^/]+\.html$/.test(path);
  var base = inProject ? "../" : "";
  var page = path.split("/").pop() || "index.html";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function t(k, f) {
    if (window.Lang && window.Lang.t) { var v = window.Lang.t(k); if (v && v !== k) return v; }
    return f;
  }
  function lang() { return document.documentElement.lang === "id" ? "id" : "en"; }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html; return d.firstElementChild; }
  function toast(msg) {
    var old = document.querySelector(".mini-toast"); if (old) old.remove();
    var x = el('<div class="mini-toast" role="status"><i class="fa-solid fa-circle-check" aria-hidden="true"></i>' + msg + "</div>");
    document.body.appendChild(x);
    setTimeout(function () { x.remove(); }, 2400);
  }
  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }).catch(function () {});
    }
  }

  /* scroll progress */
  var bar = el('<div class="scroll-progress" aria-hidden="true"></div>');
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
  }
  window.addEventListener("scroll", progress, { passive: true }); progress();

  /* jam live Balikpapan (WITA) */
  function tickClock() {
    var now;
    try {
      now = new Intl.DateTimeFormat(lang() === "id" ? "id-ID" : "en-GB", {
        timeZone: "Asia/Makassar", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      }).format(new Date());
    } catch (e) { now = ""; }
    document.querySelectorAll(".wita-clock").forEach(function (c) {
      c.textContent = "Balikpapan " + now + " WITA";
    });
  }
  if (document.querySelector(".wita-clock")) { tickClock(); setInterval(tickClock, 1000); }

  /* ---------- mini-game tangkap bintang (modal global) ---------- */
  var gameModal = null, gameTimer = null;
  function openGame() {
    if (gameModal) { gameModal.hidden = false; return; }
    gameModal = el(
      '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Mini game">' +
      '<div class="modal-card game-card">' +
      '<button type="button" class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
      '<h2 class="modal-title"><i class="fa-solid fa-star" aria-hidden="true"></i> <span data-i18n="game.title">Catch the Star</span></h2>' +
      '<p class="modal-desc" data-i18n="game.desc">Click the star as many times as you can in 30 seconds.</p>' +
      '<div class="game-hud"><span><i class="fa-solid fa-clock" aria-hidden="true"></i> <strong class="game-time">30</strong>s</span>' +
      '<span><i class="fa-solid fa-trophy" aria-hidden="true"></i> <strong class="game-score">0</strong></span>' +
      '<span class="game-best"></span></div>' +
      '<div class="game-arena"><button type="button" class="game-star" aria-label="Star"><i class="fa-solid fa-star" aria-hidden="true"></i></button></div>' +
      '<button type="button" class="btn btn-primary game-start"><i class="fa-solid fa-play" aria-hidden="true"></i><span data-i18n="game.start">Start</span></button>' +
      "</div></div>");
    document.body.appendChild(gameModal);
    if (window.Lang) window.Lang.set(lang()); // terapkan i18n elemen baru
    var arena = gameModal.querySelector(".game-arena");
    var star = gameModal.querySelector(".game-star");
    var timeEl = gameModal.querySelector(".game-time");
    var scoreEl = gameModal.querySelector(".game-score");
    var bestEl = gameModal.querySelector(".game-best");
    var startBtn = gameModal.querySelector(".game-start");
    var score = 0, left = 30, playing = false;
    function best() { try { return +localStorage.getItem("portfolio-game-best") || 0; } catch (e) { return 0; } }
    function showBest() { bestEl.textContent = t("game.best", "Best") + ": " + best(); }
    showBest();
    function moveStar() {
      var maxX = Math.max(arena.clientWidth - 56, 0), maxY = Math.max(arena.clientHeight - 56, 0);
      star.style.left = Math.random() * maxX + "px";
      star.style.top = Math.random() * maxY + "px";
    }
    moveStar();
    star.addEventListener("click", function () {
      if (!playing) return;
      score++; scoreEl.textContent = score; moveStar();
    });
    startBtn.addEventListener("click", function () {
      score = 0; left = 30; playing = true;
      scoreEl.textContent = "0"; timeEl.textContent = "30";
      startBtn.disabled = true; moveStar();
      clearInterval(gameTimer);
      gameTimer = setInterval(function () {
        left--; timeEl.textContent = left;
        if (left <= 0) {
          clearInterval(gameTimer); playing = false; startBtn.disabled = false;
          if (score > best()) { try { localStorage.setItem("portfolio-game-best", String(score)); } catch (e) {} }
          showBest();
          toast(t("game.done", "Time! Your score") + ": " + score);
        }
      }, 1000);
    });
    function close() { gameModal.hidden = true; clearInterval(gameTimer); playing = false; startBtn.disabled = false; }
    gameModal.querySelector(".modal-close").addEventListener("click", close);
    gameModal.addEventListener("click", function (e) { if (e.target === gameModal) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && gameModal && !gameModal.hidden) close(); });
  }
  document.querySelectorAll("[data-open-game]").forEach(function (b) {
    b.addEventListener("click", openGame);
  });

  /* ---------- command palette Ctrl+K ---------- */
  var PAGES = [
    ["home.html", "fa-house", "Home", "Beranda"], ["about.html", "fa-user", "About", "Tentang"],
    ["projects.html", "fa-folder-open", "Projects", "Proyek"], ["skills.html", "fa-code", "Skills", "Keahlian"],
    ["services.html", "fa-briefcase", "Services & Pricing", "Jasa & Harga"],
    ["resume.html", "fa-file-lines", "Resume", "Resume"], ["contact.html", "fa-envelope", "Contact", "Kontak"],
  ];
  var PROJ = [
    ["muslimapps.html", "Muslim Apps"], ["weather.html", "Weather Dashboard"], ["bmdiesel.html", "BmDiesel"],
    ["gamepembelajaran.html", "Penjelajah Hijau"], ["yayasamufid.html", "Yayasan Mufid"], ["aquatrack.html", "AquaTrack"],
    ["timeandtodo.html", "Flowly"], ["monopoligame.html", "Game Monopoli"], ["robloxgame.html", "Roblox Game"],
    ["hideandseek.html", "Hide and Seek 3D"],
  ];
  var palette = null, palInput = null, palList = null, palItems = [], palIdx = 0;
  function actions() {
    var L = lang(), list = [];
    PAGES.forEach(function (p) {
      list.push({ icon: p[1], label: L === "id" ? p[3] : p[2], hint: t("cmd.page", "Page"),
        run: function () { location.href = base + p[0]; } });
    });
    PROJ.forEach(function (p) {
      list.push({ icon: "fa-diagram-project", label: p[1], hint: t("cmd.project", "Project"),
        run: function () { location.href = base + "project/" + p[0]; } });
    });
    list.push({ icon: "fa-moon", label: t("cmd.theme", "Toggle dark mode"), hint: t("cmd.action", "Action"),
      run: function () { var b = document.querySelector(".theme-toggle"); if (b) b.click(); } });
    list.push({ icon: "fa-language", label: t("cmd.lang", "Switch language EN/ID"), hint: t("cmd.action", "Action"),
      run: function () { if (window.Lang) window.Lang.set(lang() === "id" ? "en" : "id"); } });
    list.push({ icon: "fa-copy", label: t("cmd.copyEmail", "Copy email address"), hint: t("cmd.action", "Action"),
      run: function () { copyText(EMAIL, t("ui.copied", "Link copied")); } });
    list.push({ icon: "fa-brands fa-whatsapp", label: t("cmd.wa", "Chat on WhatsApp"), hint: t("cmd.action", "Action"),
      run: function () { window.open("https://wa.me/" + WA, "_blank", "noopener"); } });
    list.push({ icon: "fa-calculator", label: t("cmd.calc", "Price calculator"), hint: t("cmd.action", "Action"),
      run: function () { location.href = base + "services.html#kalkulator"; } });
    list.push({ icon: "fa-gamepad", label: t("cmd.game", "Play mini game: Catch the Star"), hint: t("cmd.action", "Action"),
      run: openGame });
    return list;
  }
  function renderPalette(q) {
    q = (q || "").trim().toLowerCase();
    palItems = actions().filter(function (a) { return !q || a.label.toLowerCase().indexOf(q) !== -1; });
    palIdx = 0;
    palList.innerHTML = palItems.map(function (a, i) {
      return '<button type="button" class="cmd-item' + (i === 0 ? " active" : "") + '" data-i="' + i + '">' +
        '<i class="' + (a.icon.indexOf("brands") !== -1 ? a.icon : "fa-solid " + a.icon) + '" aria-hidden="true"></i>' +
        "<span>" + a.label + '</span><small>' + a.hint + "</small></button>";
    }).join("") || '<p class="cmd-empty">' + t("cmd.empty", "No results") + "</p>";
    palList.querySelectorAll(".cmd-item").forEach(function (b) {
      b.addEventListener("click", function () { runPalette(+b.getAttribute("data-i")); });
    });
  }
  function runPalette(i) {
    var a = palItems[i]; closePalette(); if (a) a.run();
  }
  function closePalette() { if (palette) palette.hidden = true; }
  function openPalette() {
    if (!palette) {
      palette = el(
        '<div class="modal-backdrop cmd-backdrop" role="dialog" aria-modal="true" aria-label="Command palette">' +
        '<div class="modal-card cmd-card">' +
        '<div class="cmd-head"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>' +
        '<input type="search" class="cmd-input" autocomplete="off" /></div>' +
        '<div class="cmd-list"></div>' +
        '<p class="cmd-foot"><kbd>↑↓</kbd> ' + t("cmd.nav", "navigate") + ' · <kbd>Enter</kbd> ' + t("cmd.open", "open") + ' · <kbd>Esc</kbd> ' + t("cmd.close", "close") + "</p>" +
        "</div></div>");
      document.body.appendChild(palette);
      palInput = palette.querySelector(".cmd-input");
      palList = palette.querySelector(".cmd-list");
      palInput.addEventListener("input", function () { renderPalette(palInput.value); });
      palInput.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          palIdx = (palIdx + (e.key === "ArrowDown" ? 1 : -1) + palItems.length) % Math.max(palItems.length, 1);
          palList.querySelectorAll(".cmd-item").forEach(function (b, i) { b.classList.toggle("active", i === palIdx); });
        } else if (e.key === "Enter") { runPalette(palIdx); }
      });
      palette.addEventListener("click", function (e) { if (e.target === palette) closePalette(); });
    }
    palInput.placeholder = t("cmd.ph", "Type a page, project, or action...");
    palette.hidden = false;
    palInput.value = ""; renderPalette("");
    setTimeout(function () { palInput.focus(); }, 30);
  }
  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
    if (e.key === "Escape") closePalette();
  });
  document.querySelectorAll(".top-nav").forEach(function (nav) {
    var b = el('<button type="button" class="cmd-btn"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><kbd>Ctrl K</kbd></button>');
    b.setAttribute("aria-label", t("cmd.openLabel", "Open command palette (Ctrl+K)"));
    b.title = t("cmd.openLabel", "Open command palette (Ctrl+K)");
    b.addEventListener("click", openPalette);
    nav.appendChild(b);
  });

  /* ---------- copy email + vCard di kontak ---------- */
  function downloadVCard() {
    var v = ["BEGIN:VCARD", "VERSION:3.0", "FN:Muhammad Syafwan Nabil", "N:Nabil;Muhammad Syafwan;;;",
      "TITLE:Web Developer", "EMAIL;TYPE=INTERNET:" + EMAIL, "TEL;TYPE=CELL:+" + WA,
      "ADR;TYPE=HOME:;;Balikpapan;;;Indonesia", "URL:https://shonabil.github.io/porto/",
      "X-SOCIALPROFILE;TYPE=github:https://github.com/Shonabil", "END:VCARD"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([v], { type: "text/vcard" }));
    a.download = "nabil.vcf"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }
  if (page === "contact.html") {
    var social = document.querySelector(".social-links");
    if (social) {
      var wrap = el('<div class="contact-actions"></div>');
      var copyBtn = el('<button type="button" class="btn btn-secondary"><i class="fa-solid fa-copy" aria-hidden="true"></i><span data-i18n="ct.copyEmail">Copy email</span></button>');
      copyBtn.addEventListener("click", function () { copyText(EMAIL, t("ct.emailCopied", "Email copied")); });
      var vBtn = el('<button type="button" class="btn btn-secondary"><i class="fa-solid fa-address-card" aria-hidden="true"></i><span data-i18n="ct.vcard">Download contact (vCard)</span></button>');
      vBtn.addEventListener("click", downloadVCard);
      wrap.appendChild(copyBtn); wrap.appendChild(vBtn);
      social.parentNode.insertBefore(wrap, social.nextSibling);
      if (window.Lang) window.Lang.set(lang());
    }
  }

  /* ---------- kalkulator estimasi harga (flagship, services) ---------- */
  var calc = document.getElementById("kalkulator");
  if (calc) {
    var PACKAGES = {
      starter: { price: 499000, includedPages: 1, days: [2, 3], expressDays: [1, 2],
        name: { en: "Starter (1 page, promo)", id: "Starter (1 halaman, promo)" } },
      bisnis: { price: 999000, includedPages: 1, days: [3, 5], expressDays: [2, 3],
        name: { en: "Business", id: "Bisnis" } },
      company: { price: 1999000, includedPages: 5, days: [5, 7], expressDays: [3, 4],
        name: { en: "Company Profile (up to 5 pages)", id: "Company Profile (sampai 5 halaman)" } },
    };
    var EXTRA_PAGE = 200000, EXPRESS_RATE = 0.3;
    var pagesInput = calc.querySelector("#calc-pages");
    var pagesOut = calc.querySelector("#calc-pages-out");
    var linesEl = calc.querySelector("#calc-lines");
    var totalEl = calc.querySelector("#calc-total");
    var dpEl = calc.querySelector("#calc-dp");
    var remainingEl = calc.querySelector("#calc-remaining");
    var monthlyEl = calc.querySelector("#calc-monthly");
    var businessInput = calc.querySelector("#calc-business");
    function fmt(n) { return "Rp" + Math.round(n).toLocaleString("id-ID"); }
    function selected(name) {
      var r = calc.querySelector('input[name="' + name + '"]:checked');
      return r ? r.value : "";
    }
    function compute() {
      var L = lang();
      var type = selected("calc-type") || "starter";
      var pkg = PACKAGES[type];
      var pages = Math.max(1, +pagesInput.value || 1);
      var extraPages = Math.max(0, pages - pkg.includedPages);
      var lines = [{ label: (L === "id" ? "Paket " : "Package: ") + pkg.name[L], amount: pkg.price }];
      if (extraPages > 0) {
        lines.push({
          label: (L === "id" ? "Halaman tambahan × " : "Extra pages × ") + extraPages,
          amount: extraPages * EXTRA_PAGE,
        });
      }
      var monthly = 0;
      calc.querySelectorAll(".calc-addon:checked").forEach(function (c) {
        var label = t("calc.item." + c.getAttribute("data-key"), c.getAttribute("data-key"));
        if (c.getAttribute("data-monthly")) {
          monthly += +c.value;
          lines.push({ label: label + " (" + t("calc.permonth", "/month") + ")", amount: +c.value, monthly: true });
        } else {
          lines.push({ label: label, amount: +c.value });
        }
      });
      var subtotal = lines.reduce(function (s, l) { return s + (l.monthly ? 0 : l.amount); }, 0);
      var express = selected("calc-timeline") === "express";
      var expressFee = express ? Math.round(subtotal * EXPRESS_RATE) : 0;
      if (express) lines.push({ label: t("calc.tl.express", "Express") + " (+30%)", amount: expressFee });
      var total = subtotal + expressFee;
      var days = express ? pkg.expressDays : pkg.days;
      return { type: type, pkg: pkg, pages: pages, lines: lines, subtotal: subtotal,
        express: express, expressFee: expressFee, total: total,
        dp: Math.round(total / 2), remaining: total - Math.round(total / 2),
        monthly: monthly, days: days };
    }
    function render() {
      var r = compute();
      pagesOut.textContent = r.pages;
      var std = calc.querySelector("[data-days-standard]");
      var exp = calc.querySelector("[data-days-express]");
      if (std) std.innerHTML = r.pkg.days[0] + "–" + r.pkg.days[1] + ' <span data-i18n="calc.days">' + t("calc.days", "days") + "</span>";
      if (exp) exp.innerHTML = r.pkg.expressDays[0] + "–" + r.pkg.expressDays[1] + ' <span data-i18n="calc.days">' + t("calc.days", "days") + "</span>";
      linesEl.innerHTML = r.lines.map(function (l) {
        return "<li><span>" + l.label + "</span><strong>" + fmt(l.amount) +
          (l.monthly ? t("calc.permonth", "/month") : "") + "</strong></li>";
      }).join("");
      totalEl.textContent = fmt(r.total);
      dpEl.textContent = fmt(r.dp);
      remainingEl.textContent = fmt(r.remaining);
      if (r.monthly > 0) {
        monthlyEl.hidden = false;
        monthlyEl.textContent = "+ " + fmt(r.monthly) + t("calc.permonth", "/month") +
          " — " + t("calc.item.maintenance", "Monthly maintenance");
      } else monthlyEl.hidden = true;
      return r;
    }
    function waMessage() {
      var L = lang(), r = compute();
      var biz = businessInput && businessInput.value.trim();
      var head = L === "id"
        ? "Halo Nabil, saya mau bikin website" + (biz ? " buat " + biz : "") + ". Ini estimasi dari kalkulator portofolio:"
        : "Hi Nabil, I'd like a website" + (biz ? " for " + biz : "") + ". Here's my estimate from your portfolio calculator:";
      var lines = r.lines.map(function (l) {
        return "- " + l.label + ": " + fmt(l.amount) + (l.monthly ? t("calc.permonth", "/month") : "");
      });
      var tail = L === "id"
        ? ["- Timeline: " + (r.express ? "Kilat" : "Standar") + " (" + r.days[0] + "–" + r.days[1] + " hari)",
           "- Total estimasi: " + fmt(r.total),
           "- DP 50%: " + fmt(r.dp) + " (sisa " + fmt(r.remaining) + " setelah online)",
           "Boleh dibantu langkah berikutnya?"]
        : ["- Timeline: " + (r.express ? "Express" : "Standard") + " (" + r.days[0] + "–" + r.days[1] + " days)",
           "- Estimated total: " + fmt(r.total),
           "- 50% deposit: " + fmt(r.dp) + " (remaining " + fmt(r.remaining) + " after launch)",
           "Could you help me with the next steps?"];
      return [head].concat(lines, tail).join("\n");
    }
    calc.addEventListener("input", render);
    calc.addEventListener("change", render);
    document.addEventListener("langchange", render);
    calc.querySelector("#calc-send").addEventListener("click", function () {
      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(waMessage()), "_blank", "noopener");
    });
    render();
  }

  /* ---------- statistik GitHub live ---------- */
  var ghBox = document.getElementById("github-live");
  if (ghBox) {
    var CACHE = "portfolio-github-cache";
    function renderGh(d) {
      ghBox.querySelector("[data-gh=repos]").textContent = d.repos;
      ghBox.querySelector("[data-gh=followers]").textContent = d.followers;
      ghBox.querySelector("[data-gh=lang]").textContent = d.topLang || "—";
      ghBox.classList.add("loaded");
    }
    function fallbackGh() {
      var note = ghBox.querySelector(".gh-note");
      if (note) note.textContent = t("gh.fallback", "Live data unavailable right now — see the profile on GitHub.");
      ghBox.classList.add("loaded");
    }
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE) || "null"); } catch (e) {}
    if (cached && Date.now() - cached.at < 3600000) {
      renderGh(cached.data);
    } else if (window.fetch) {
      Promise.all([
        fetch("https://api.github.com/users/Shonabil").then(function (r) { if (!r.ok) throw 0; return r.json(); }),
        fetch("https://api.github.com/users/Shonabil/repos?per_page=100").then(function (r) { if (!r.ok) throw 0; return r.json(); }),
      ]).then(function (res) {
        var counts = {};
        res[1].forEach(function (r) { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
        var top = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })[0] || "";
        var data = { repos: res[0].public_repos, followers: res[0].followers, topLang: top };
        try { localStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), data: data })); } catch (e) {}
        renderGh(data);
      }).catch(function () { if (cached) renderGh(cached.data); else fallbackGh(); });
    } else fallbackGh();
  }

  /* ---------- projects: favorit, sortir, grid/list, quick-view, tilt ---------- */
  var grid = document.querySelector(".projects-grid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".project-card"));
    var FAV_KEY = "portfolio-favorites";
    function favs() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || "[]"); } catch (e) { return []; } }
    function cardId(card) {
      var a = card.querySelector("a.card-link");
      return a ? a.getAttribute("href") : card.querySelector(".project-title").textContent;
    }
    cards.forEach(function (card) {
      var id = cardId(card);
      var fav = el('<button type="button" class="fav-btn"><i class="fa-solid fa-bookmark" aria-hidden="true"></i></button>');
      function paintFav() {
        var on = favs().indexOf(id) !== -1;
        fav.classList.toggle("on", on);
        fav.setAttribute("aria-pressed", String(on));
        fav.setAttribute("aria-label", on ? t("prj.fav.remove", "Remove from favorites") : t("prj.fav.add", "Save to favorites"));
        fav.title = fav.getAttribute("aria-label");
      }
      fav.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        var list = favs(), i = list.indexOf(id);
        if (i === -1) list.push(id); else list.splice(i, 1);
        try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e2) {}
        paintFav(); applyFavFilter();
      });
      paintFav();
      card.appendChild(fav);
      var qv = el('<button type="button" class="quick-btn"><i class="fa-solid fa-eye" aria-hidden="true"></i><span data-i18n="prj.quick">Quick view</span></button>');
      qv.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openQuick(card); });
      var content = card.querySelector(".project-content");
      if (content) content.appendChild(qv);
    });
    if (window.Lang) window.Lang.set(lang());

    var favOnly = false;
    var favFilterBtn = document.querySelector('[data-filter="fav"]');
    function applyFavFilter() {
      cards.forEach(function (card) {
        if (favOnly && favs().indexOf(cardId(card)) === -1) card.hidden = true;
        else if (favOnly) card.hidden = false;
      });
      var countEl = document.getElementById("project-count");
      if (favOnly && countEl) {
        var shown = cards.filter(function (c) { return !c.hidden; }).length;
        countEl.textContent = shown + " / " + cards.length + " " + t("prj.count", "projects shown");
        var empty = document.getElementById("project-empty");
        if (empty) empty.hidden = shown !== 0;
      }
    }
    if (favFilterBtn) {
      favFilterBtn.addEventListener("click", function () { favOnly = true; applyFavFilter(); });
      document.querySelectorAll('.filter-btn:not([data-filter="fav"])').forEach(function (b) {
        b.addEventListener("click", function () { favOnly = false; });
      });
    }

    var searchEl = document.getElementById("project-search");
    if (searchEl) searchEl.addEventListener("input", function () { if (favOnly) applyFavFilter(); });
    var sortSel = document.getElementById("project-sort");
    if (sortSel) {
      var original = cards.slice();
      sortSel.addEventListener("change", function () {
        var sorted = cards.slice();
        if (sortSel.value === "newest") {
          sorted.sort(function (a, b) {
            return (+b.querySelector(".project-year").textContent || 0) - (+a.querySelector(".project-year").textContent || 0);
          });
        } else if (sortSel.value === "name") {
          sorted.sort(function (a, b) {
            return a.querySelector(".project-title").textContent.localeCompare(b.querySelector(".project-title").textContent);
          });
        } else sorted = original.slice();
        sorted.forEach(function (c) { grid.appendChild(c); });
      });
    }
    var viewBtn = document.getElementById("project-view");
    if (viewBtn) {
      viewBtn.addEventListener("click", function () {
        var list = grid.classList.toggle("list-view");
        viewBtn.innerHTML = '<i class="fa-solid ' + (list ? "fa-border-all" : "fa-list") + '" aria-hidden="true"></i>';
        viewBtn.setAttribute("aria-pressed", String(list));
        viewBtn.setAttribute("aria-label", list ? t("prj.view.grid", "Grid view") : t("prj.view.list", "List view"));
        viewBtn.title = viewBtn.getAttribute("aria-label");
      });
    }

    function openQuick(card) {
      var title = card.querySelector(".project-title").textContent;
      var desc = card.querySelector(".project-desc").textContent;
      var year = card.querySelector(".project-year").textContent;
      var tags = Array.prototype.map.call(card.querySelectorAll(".tag"), function (x) { return x.textContent; }).join(" · ");
      var href = card.querySelector("a.card-link").getAttribute("href");
      var m = el(
        '<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="' + title + '">' +
        '<div class="modal-card">' +
        '<button type="button" class="modal-close" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
        '<p class="modal-kicker">' + year + " · " + tags + "</p>" +
        '<h2 class="modal-title">' + title + "</h2>" +
        '<p class="modal-desc">' + desc + "</p>" +
        '<a class="btn btn-primary modal-open" href="' + href + '"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i><span data-i18n="prj.open">Open project</span></a>' +
        "</div></div>");
      document.body.appendChild(m);
      if (window.Lang) window.Lang.set(lang());
      function close() { m.remove(); document.removeEventListener("keydown", onKey); }
      function onKey(e) { if (e.key === "Escape") close(); }
      m.querySelector(".modal-close").addEventListener("click", close);
      m.addEventListener("click", function (e) { if (e.target === m) close(); });
      document.addEventListener("keydown", onKey);
      m.querySelector(".modal-close").focus();
    }

    /* tilt halus desktop */
    if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      cards.forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
          var r = card.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = "perspective(800px) rotateY(" + x * 5 + "deg) rotateX(" + (-y * 5) + "deg) translate(-2px,-2px)";
        });
        card.addEventListener("pointerleave", function () { card.style.transform = ""; });
      });
    }
  }
})();
