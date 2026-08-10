/* IGOR ARVELOS — sala de controle · runtime mínimo (sem dependências) */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* tema — persistido; segue o sistema por padrão */
  var KEY = "ia-theme";
  function applyTheme(t) {
    if (t === "light") doc.setAttribute("data-theme", "light");
    else doc.removeAttribute("data-theme");
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) btn.setAttribute("aria-pressed", t === "light" ? "true" : "false");
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) applyTheme(saved);
  else if (window.matchMedia("(prefers-color-scheme: light)").matches) applyTheme("light");

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    var next = doc.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem(KEY, next); } catch (err) {}
  });

  /* progresso de leitura + header */
  var bar = document.querySelector(".progress i");
  var head = document.querySelector(".site-head");
  var pct = document.querySelector("[data-pct]");
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? window.scrollY / max : 0;
      if (bar) bar.style.setProperty("--sp", p.toFixed(4));
      if (pct) pct.textContent = String(Math.round(p * 100)).padStart(2, "0") + "%";
      if (head) head.classList.toggle("scrolled", window.scrollY > 8);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* rail — seção ativa */
  var ticks = Array.prototype.slice.call(document.querySelectorAll(".rail .ticks li"));
  var railSections = Array.prototype.slice.call(document.querySelectorAll("[data-rail]"));
  if (ticks.length && railSections.length && "IntersectionObserver" in window) {
    var setActive = function (id) {
      ticks.forEach(function (li) {
        li.classList.toggle("on", li.getAttribute("data-for") === id);
      });
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) setActive(en.target.getAttribute("data-rail"));
      });
    }, { rootMargin: "-38% 0px -52% 0px" });
    railSections.forEach(function (s) { io.observe(s); });
  }

  /* reveals */
  var toReveal = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (toReveal.length && "IntersectionObserver" in window && !reduce) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    toReveal.forEach(function (el) { rio.observe(el); });
  } else {
    toReveal.forEach(function (el) { el.classList.add("in"); });
  }

  /* contadores de telemetria */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  function runCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var span = el.querySelector("b");
    if (!span || isNaN(target)) return;
    if (reduce) { span.textContent = String(target); return; }
    var t0 = null, dur = 1100;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min((ts - t0) / dur, 1);
      var e = 1 - Math.pow(1 - k, 4);
      span.textContent = String(Math.round(target * e));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(runCount);
  }

  /* menu mobile */
  document.addEventListener("click", function (e) {
    var head = document.querySelector(".site-head");
    if (!head) return;
    var mb = e.target.closest("[data-menu-toggle]");
    if (mb) {
      var open = head.classList.toggle("menu-open");
      mb.setAttribute("aria-expanded", open ? "true" : "false");
      return;
    }
    if (head.classList.contains("menu-open") && (e.target.closest(".primary-nav a") || !e.target.closest(".site-head"))) {
      head.classList.remove("menu-open");
      var btn = document.querySelector("[data-menu-toggle]");
      if (btn) btn.setAttribute("aria-expanded", "false");
    }
  });

  /* copiar e-mail */
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]");
    if (!c || c.classList.contains("copied")) return;
    var v = c.getAttribute("data-copy");
    function ok() {
      var orig = c.textContent;
      c.classList.add("copied");
      c.textContent = c.getAttribute("data-copied") || "✓";
      setTimeout(function () { c.classList.remove("copied"); c.textContent = orig; }, 2000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(v).then(ok, function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var t = document.createElement("textarea");
      t.value = v; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); ok(); } catch (err) {}
      document.body.removeChild(t);
    }
  });

  /* vídeo — facade: só carrega o YouTube após o clique */
  document.addEventListener("click", function (e) {
    var v = e.target.closest("[data-video]");
    if (!v) return;
    var id = v.getAttribute("data-video");
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
    f.title = v.getAttribute("data-video-title") || "Vídeo";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    f.setAttribute("allowfullscreen", "");
    v.innerHTML = "";
    v.appendChild(f);
  });
})();
