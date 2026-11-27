/* Meta IT School - umumiy interfeys: tun/kun rejimi va 3 til (UZ / RU / EN).
   Admin panel ham, ochiq sayt ham shu faylni ishlatadi.
   Sahifa o'z tarjimalarini META_UI.addDict({ ru: {...}, en: {...} }) bilan qo'shadi.
   Kalit - o'zbekcha matnning o'zi. Tarjima topilmasa, o'zbekcha matn ko'rinadi. */
(function () {
  "use strict";
  var KEY_THEME = "meta_theme", KEY_LANG = "meta_lang";
  var LANGS = ["uz", "ru", "en"];
  var dict = { ru: {}, en: {} };
  var listeners = [];
  var lang = "uz";
  var theme = "light";

  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* xotira yopiq bo'lsa ham ishlayveradi */ } }

  /* ----- Tema (sahifa chizilishidan oldin qo'llanadi, miltillamaydi) ----- */
  theme = load(KEY_THEME);
  if (theme !== "light" && theme !== "dark") {
    theme = (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);

  /* ----- Til ----- */
  var savedLang = load(KEY_LANG);
  if (LANGS.indexOf(savedLang) !== -1) lang = savedLang;
  else {
    var nav = String(navigator.language || "uz").slice(0, 2).toLowerCase();
    lang = nav === "ru" ? "ru" : nav === "en" ? "en" : "uz";
  }
  document.documentElement.setAttribute("lang", lang);

  function addDict(d) {
    ["ru", "en"].forEach(function (c) {
      if (d && d[c]) Object.keys(d[c]).forEach(function (k) { dict[c][k] = d[c][k]; });
    });
  }

  function t(key, vars) {
    var s = key;
    if (lang !== "uz" && dict[lang] && Object.prototype.hasOwnProperty.call(dict[lang], key)) s = dict[lang][key];
    if (vars) s = String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined && vars[k] !== null ? vars[k] : m; });
    return s;
  }

  addDict({
    ru: { "Til": "Язык", "Tun/kun rejimi": "Тёмная / светлая тема" },
    en: { "Til": "Language", "Tun/kun rejimi": "Dark / light theme" }
  });

  /* ----- Tugmalar paneli ----- */
  var css = document.createElement("style");
  css.textContent =
    ".ctl{display:inline-flex;align-items:center;gap:8px}" +
    ".ctl-seg{display:inline-flex;padding:3px;gap:2px;border:1px solid var(--line,#E2E8F0);border-radius:10px;background:var(--surface,#fff)}" +
    ".ctl-seg button{border:0;background:none;height:28px;min-width:34px;padding:0 8px;border-radius:7px;font:800 .74rem var(--font,inherit);letter-spacing:.04em;color:var(--muted,#64748B);cursor:pointer;transition:background .15s,color .15s}" +
    ".ctl-seg button:hover{color:var(--ink,#0F172A)}" +
    ".ctl-seg button[aria-pressed=true]{background:var(--brand,#0864F7);color:#fff}" +
    ".ctl-theme{width:36px;height:36px;display:inline-grid;place-items:center;border:1px solid var(--line,#E2E8F0);border-radius:10px;background:var(--surface,#fff);color:var(--ink,#0F172A);cursor:pointer;padding:0;transition:background .15s}" +
    ".ctl-theme:hover{background:var(--hover,#F8FAFC)}" +
    ".ctl-theme svg{width:18px;height:18px;display:block}" +
    ".ctl-theme .i-sun{display:none}" +
    "[data-theme=dark] .ctl-theme .i-sun{display:block}" +
    "[data-theme=dark] .ctl-theme .i-moon{display:none}";
  document.head.appendChild(css);

  var ICONS =
    '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
    '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  function refreshControls() {
    var all = document.querySelectorAll(".ctl");
    for (var i = 0; i < all.length; i++) {
      var seg = all[i].querySelector(".ctl-seg");
      if (seg) {
        seg.setAttribute("aria-label", t("Til"));
        var bs = seg.querySelectorAll("button");
        for (var j = 0; j < bs.length; j++) bs[j].setAttribute("aria-pressed", bs[j].getAttribute("data-lang") === lang ? "true" : "false");
      }
      var tb = all[i].querySelector(".ctl-theme");
      if (tb) { tb.setAttribute("aria-label", t("Tun/kun rejimi")); tb.setAttribute("title", t("Tun/kun rejimi")); }
    }
  }

  function setLang(code) {
    if (LANGS.indexOf(code) === -1 || code === lang) return;
    lang = code;
    save(KEY_LANG, code);
    document.documentElement.setAttribute("lang", code);
    refreshControls();
    listeners.forEach(function (fn) { try { fn(code); } catch (e) { /* bitta xato boshqalarni to'xtatmasin */ } });
  }

  function setTheme(name) {
    theme = name === "dark" ? "dark" : "light";
    save(KEY_THEME, theme);
    document.documentElement.setAttribute("data-theme", theme);
    refreshControls();
  }

  function controls() {
    var wrap = document.createElement("div");
    wrap.className = "ctl";
    var seg = document.createElement("div");
    seg.className = "ctl-seg";
    seg.setAttribute("role", "group");
    LANGS.forEach(function (code) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = code.toUpperCase();
      b.setAttribute("data-lang", code);
      b.addEventListener("click", function () { setLang(code); });
      seg.appendChild(b);
    });
    var tb = document.createElement("button");
    tb.type = "button";
    tb.className = "ctl-theme";
    tb.innerHTML = ICONS;
    tb.addEventListener("click", function () { setTheme(theme === "dark" ? "light" : "dark"); });
    wrap.appendChild(seg);
    wrap.appendChild(tb);
    setTimeout(refreshControls, 0);
    return wrap;
  }

  window.META_UI = {
    t: t,
    addDict: addDict,
    lang: function () { return lang; },
    theme: function () { return theme; },
    setLang: setLang,
    setTheme: setTheme,
    controls: controls,
    onLangChange: function (fn) { listeners.push(fn); }
  };
})();
