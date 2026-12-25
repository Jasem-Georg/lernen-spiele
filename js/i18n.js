(function () {
  // Версия сайта в строке статуса. Как её менять: .cursor/rules/version.mdc
  var VERSION = "1.30.0";

  var CODES = ["uk", "ru", "de", "en", "ar", "sy", "ku", "tr"];
  // Языки, у которых раздел «Интеграция» лежит на своих адресах: /uk/lernen/integration/…
  // Страницы собирает .github/sprachen.js. На таком адресе язык задан адресом, а не выбором.
  var OWN = ["uk", "de", "en", "tr", "ar"];
  var PART = "/lernen/integration/";
  // Английский для школы: по-немецки на своём адресе /de/lernen/englisch/, остальные языки — выбором.
  var OWN_ENG = ["de"], ENG = "/lernen/englisch/", SOL = "/lernen/grundschule/sonnensystem.html";
  function ownIn(path) { return path.indexOf(PART) === 0 ? OWN : path.indexOf(ENG) === 0 ? OWN_ENG : path === SOL ? OWN : []; }
  var FIXED = document.documentElement.getAttribute("data-page-lang") || "";
  // Адрес без языка: по нему сверяются меню, «Дальше», избранное.
  function plain(path) { return path.replace(/^\/[a-z]{2}(?=\/lernen\/((integration|englisch)(\/|$)|grundschule\/sonnensystem\.html))/, ""); }
  function inLang(path, lang) {
    path = plain(path);
    return ownIn(path).indexOf(lang) >= 0 ? "/" + lang + path : path;
  }
  function ownHref(a) {
    var raw = a.getAttribute("href");
    if (!raw || raw.charAt(0) === "#" || a.hasAttribute("hreflang") || a.host !== location.host) return;
    var to = inLang(a.pathname, document.documentElement.lang);
    if (to !== a.pathname && plain(a.pathname) === a.pathname) a.setAttribute("href", to + a.search + a.hash);
  }
  // Ссылки, которые ставят скрипты, ведут на русский адрес: здесь они переводятся на язык страницы.
  function watchLinks() {
    if (OWN.indexOf(document.documentElement.lang) < 0) return;
    document.querySelectorAll("a[href]").forEach(ownHref);
    new MutationObserver(function (list) {
      list.forEach(function (m) {
        if (m.type === "attributes") { if (m.target.tagName === "A") ownHref(m.target); return; }
        m.addedNodes.forEach(function (n) {
          if (n.nodeType !== 1) return;
          if (n.tagName === "A") ownHref(n);
          n.querySelectorAll("a[href]").forEach(ownHref);
        });
      });
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  }
  var APP_NAME = "";
  var SITE_NAME = "Ach so, Jasem!";
  var APP_COPY = "© 2026 Jasem & Co. All rights reserved";
  // Турецкий и английский появились позже остальных: скрипт в <head> страниц их не знает и ставит другой язык.
  // Английский сам включается, только если в браузере нет других наших языков, и не на русских адресах курса:
  // робот Google ходит с английским браузером и должен видеть там русский текст.
  (function () {
    if (FIXED) return;
    var saved = null;
    try { saved = localStorage.getItem("jasem-lang"); } catch (err) {}
    var want = saved === "tr" || saved === "en" ? saved : "", english = false;
    if (CODES.indexOf(saved) < 0) {
      var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
      for (var i = 0; i < list.length; i++) {
        var code = String(list[i] || "").toLowerCase();
        if (code.indexOf("tr") === 0) { want = "tr"; break; }
        if (/^(uk|ua|ru|de|ar|apc|ku|kmr|ckb)/.test(code)) { english = false; break; }
        if (code.indexOf("en") === 0) english = true;
      }
      // На английском разделе — только если человек уже пришёл сюда с нашей английской страницы.
      var here = location.pathname, came = false;
      try { came = sessionStorage.getItem("jasem-en") === "1"; } catch (err) {}
      if (!want && english && ownIn(here).indexOf("en") < 0 && (here.indexOf(ENG) !== 0 || came)) {
        want = "en";
        try { sessionStorage.setItem("jasem-en", "1"); } catch (err) {}
      }
    }
    if (want) {
      document.documentElement.lang = want;
      document.documentElement.dir = "ltr";
    }
  })();
  // Ветки с двумя языками (русский и украинский): <html data-langs="ru uk">. Другой язык здесь не ставится.
  var PAGE_LANGS = (document.documentElement.getAttribute("data-langs") || "").split(/\s+/).filter(Boolean);
  if (PAGE_LANGS.length && PAGE_LANGS.indexOf(document.documentElement.lang) < 0) {
    document.documentElement.lang = PAGE_LANGS[0];
    document.documentElement.dir = "ltr";
  }
  function rtl(lang) { return lang === "ar" || lang === "sy" || lang === "ku"; }
  var look = document.createElement("style");
  look.textContent = [
    "body{min-height:100dvh;display:flex;flex-direction:column}body>main{min-width:0;width:100%}.vb-scroll{overflow:auto;max-width:100%}",
    ".vb-table{border-collapse:separate;border-spacing:0}.vb-table thead th{position:sticky;top:0;z-index:2;background:var(--card,#221f1b)}.vb-table tbody th,.vb-table thead th:first-child{position:sticky;inset-inline-start:0;z-index:1;padding-inline-start:4px;background:var(--card,#221f1b);box-shadow:2px 0 0 var(--card,#221f1b)}.vb-table th+td{padding-inline-start:6px}.vb-table thead th:first-child{z-index:3}",
    ".site-tail{margin-top:auto}",
    ".topbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:8px;padding:8px 10px;background:rgba(20,18,16,.94);border-bottom:1px solid var(--line,#3c362f)}",
    ".menu-btn{flex:none;width:44px;height:44px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:5px;margin:0;padding:0;border:0;background:transparent;color:var(--ink,#f4efe6);cursor:pointer}",
    ".menu-btn i{display:block;width:18px;height:2px;border-radius:1px;background:currentColor}",
    ".work-nav{display:flex;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:6px}",
    ".work-item,.work-scale{display:flex;align-items:center;gap:8px;min-height:48px;padding:8px 10px;color:inherit;background:transparent;border:0;border-bottom:1px solid var(--line,#3c362f);font:inherit;font-size:.95rem;text-decoration:none;cursor:pointer}",
    ".work-ico{flex:none;width:18px;height:18px;display:flex}",
    ".work-ico svg{width:18px;height:18px;display:block}",
    ".work-sep{flex:none;height:1px;margin:8px 10px;background:color-mix(in srgb,var(--ink,#f4efe6) 18%,transparent)}",
    ".work-scale button{min-width:2.4rem;min-height:32px;padding:2px 6px;font:inherit;color:inherit;background:transparent;border:0;border-radius:8px;cursor:pointer}",
    ".work-scale{flex-wrap:wrap}",
    ".work-hint{margin:-2px 0 6px;padding-inline-start:26px;max-width:16rem;color:var(--muted,#b7aea3);font-size:.8rem;line-height:1.35}",
    ".work-scale button[aria-pressed=true],.art-fav[aria-pressed=true]{color:var(--link,#9ec5ef)}",
    "@keyframes art-pop{0%{transform:scale(1)}32%{transform:scale(2.8)}100%{transform:scale(1)}}",
    "@keyframes art-drop{0%{transform:translateY(0) scale(1)}38%{transform:translateY(18px) scale(2.6)}100%{transform:translateY(0) scale(1)}}",
    ".art-tools .work-ico{position:relative;z-index:1;transform-origin:center}",
    ".art-fav.is-pop .work-ico{animation:art-pop .5s ease}",
    ".art-dl.is-pop .work-ico{animation:art-drop .55s ease}",
    ".work-panel{flex:none;padding:4px 12px 10px}",
    ".work-panel label{display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer}",
    ".work-reset{display:block;width:100%;margin-top:8px;min-height:40px;font:inherit;color:var(--link,#9ec5ef);background:transparent;border:1px solid var(--line,#3c362f);border-radius:10px;cursor:pointer}",
    ".reset-ask label{display:flex;align-items:center;gap:8px;min-height:36px;margin-top:8px;cursor:pointer}",
    ".work-fav a.top-hit{display:block;padding:8px 2px;color:inherit;text-decoration:none}",
    ".work-fav a.top-hit + a.top-hit{border-top:1px solid color-mix(in srgb,var(--ink,#f4efe6) 18%,transparent)}",
    ".work-fav a.top-hit small{display:block;color:var(--muted,#b7aea3);font-size:.78rem}",
    ".art-tools{display:flex;flex-wrap:wrap;gap:4px 12px;margin:4px 0 8px}",
    // У разделов листа — только значки: подписи «Скачать» и «Избранное» один раз в шапке.
    ".art-tools.mini{flex:none;flex-wrap:nowrap;gap:2px;margin:0 0 0 auto}",
    ".art-tools.mini button{min-width:32px;min-height:32px;justify-content:center}",
    ".art-tools.mini button>span:not(.work-ico){display:none}",
    ".art-tools button{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0;font:inherit;font-size:.92rem;color:var(--link,#9ec5ef);background:transparent;border:0;cursor:pointer}",
    ".art-tools svg{width:16px;height:16px;display:block}",
    ".top-find{position:relative;flex:1 1 auto;min-width:0}",
    "@media (min-width:550px){.topbar{justify-content:flex-start}.menu-btn{margin-inline-end:auto}.top-find{flex:0 1 22rem}}",
    ".top-q{width:100%;box-sizing:border-box;appearance:none;-webkit-appearance:none;font:inherit;font-size:.95rem;color:var(--ink,#f4efe6);background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:10px;padding-block:8px;padding-inline:30px}",
    ".top-q::-webkit-search-cancel-button{-webkit-appearance:none !important;appearance:none !important;display:none !important;width:0 !important;height:0 !important;margin:0 !important;pointer-events:none !important}",
    ".top-q::-webkit-search-decoration{-webkit-appearance:none;appearance:none;display:none}",
    ".top-q::-moz-search-clear-button{display:none}",
    ".top-gear,.top-x{position:absolute;z-index:1;top:0;bottom:0;width:20px;display:flex;align-items:center;margin:0;padding:0;border:0;background:transparent;color:var(--muted,#b7aea3);cursor:pointer}",
    ".top-x[hidden]{display:none !important}",
    ".top-gear{inset-inline-start:4px;justify-content:flex-start}",
    ".top-x{inset-inline-end:4px;justify-content:flex-end;font:inherit;font-size:1.2rem;line-height:1}",
    ".top-gear svg{display:block;width:16px;height:16px}",
    ".top-gear:hover,.top-x:hover,.top-gear[aria-expanded=true]{color:var(--ink,#f4efe6)}",
    ".top-set{position:absolute;top:calc(100% + 6px);inset-inline-start:0;z-index:6;min-width:14.5rem;margin:0;padding:6px 10px;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".top-set label{display:flex;align-items:center;gap:8px;padding:6px 2px;cursor:pointer}",
    ".top-hist{display:block;width:100%;padding:8px 10px;font:inherit;font-size:.95rem;text-align:start;color:var(--ink,#f4efe6);background:transparent;border:0;border-radius:8px;cursor:pointer}",
    ".top-hits a.on,.top-hist:hover,.top-hist.on{background:rgba(126,176,230,.12)}",
    ".top-lab{display:block;padding:4px 10px 2px;color:var(--muted,#b7aea3);font-size:.72rem;letter-spacing:.04em;text-transform:uppercase}",
    ".top-fit{margin-top:4px;padding-top:6px;border-top:1px solid color-mix(in srgb, var(--ink,#f4efe6) 18%, transparent)}",
    ".top-fit .top-lab{padding-inline:2px}",
    ".top-q:focus-visible,.top-gear:focus-visible,.top-x:focus-visible,.top-hist:focus-visible,.menu-btn:focus-visible,.langpick-btn:focus-visible,.langpick-list button:focus-visible,.langpick-list a:focus-visible,.nav-row a:focus-visible,.nav-go:focus-visible,.nav-back:focus-visible,.nav-x:focus-visible{outline:2px solid var(--link,#9ec5ef);outline-offset:2px}",
    ".top-hits{position:absolute;top:calc(100% + 6px);inset-inline:0;z-index:5;max-height:min(70vh,26rem);overflow:auto;margin:0;padding:6px;list-style:none;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".top-hits a{display:block;padding:8px 10px;border-radius:8px;text-decoration:none}",
    ".top-hits a.top-hit + a.top-hit{border-top:1px solid color-mix(in srgb, var(--ink,#f4efe6) 18%, transparent);border-radius:0}",
    ".fit-1{--fit:#ffd479}.fit-2{--fit:#9ec5ef}.fit-3{--fit:#8fa3b8}.fit-4{--fit:#746c61}",
    ".top-hits a.top-hit{color:var(--fit)}",
    ".top-hits .far-lab{margin-top:10px;padding-top:10px;border-top:2px solid var(--line,#3c362f)}",
    ".top-hits a.top-hit.far{color:var(--muted,#b7aea3);font-size:.9rem}",
    ".su-hits .card[class*=fit-]{--stripe:var(--fit)}.su-hits .card[class*=fit-] :is(.title,mark){color:var(--fit)}.su-hits .fit-4 :is(.text,.kicker),.top-hits .fit-4 small{color:var(--fit)}",
    ".top-hits a:hover{background:rgba(126,176,230,.12)}",
    ".top-hits small{display:block;color:var(--muted,#b7aea3);font-size:.78rem}",
    ".top-hits .top-more{display:block;margin-top:4px;padding:8px 10px;color:var(--link,#9ec5ef);text-align:center;text-decoration:none}",
    ".langpick{position:relative;flex:none}",
    ".langpick-btn{min-width:44px;height:44px;padding:0 10px;font:inherit;font-size:.82rem;letter-spacing:.06em;color:var(--ink,#f4efe6);background:transparent;border:1px solid var(--line,#3c362f);border-radius:10px;cursor:pointer}",
    ".langpick-btn[aria-expanded=true]{border-color:var(--link,#9ec5ef);background:rgba(126,176,230,.16)}",
    ".langpick-list{position:absolute;top:calc(100% + 6px);inset-inline-end:0;z-index:6;min-width:4.6rem;margin:0;padding:4px;list-style:none;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".langpick-list button,.langpick-list a{display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;padding:8px 10px;font:inherit;font-size:.95rem;letter-spacing:.06em;color:var(--ink,#f4efe6);background:transparent;border:0;border-radius:8px;cursor:pointer}",
    ".langpick-list [aria-selected=true]{background:rgba(126,176,230,.16)}",
    ".langpick-list button:hover,.langpick-list a:hover{background:rgba(126,176,230,.12)}",
    ".nav-drawer:not([hidden]){display:block}.nav-drawer{position:fixed;top:60px;inset-inline-start:10px;z-index:60;width:max-content;max-width:min(22rem,calc(100vw - 20px));max-height:calc(100dvh - 72px);overflow:auto;background:var(--bg,#141210);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".nav-sheet{width:max-content;max-width:100%;height:auto;display:flex;flex-direction:column;background:transparent;box-shadow:none}",
    ".work-start span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".nav-drawer .work-item,.nav-drawer .work-scale{width:auto}",
    ".nav-head{display:flex;align-items:center;gap:8px;min-height:52px;padding:8px 10px;border-bottom:1px solid var(--line,#3c362f)}",
    ".nav-title{flex:1 1 auto;display:flex;align-items:center;gap:8px;font-family:var(--serif,Georgia,serif);font-size:1.15rem}.nav-logo{flex:none;width:24px;height:24px;display:block}",
    ".nav-back,.nav-x{flex:none;min-height:40px;padding:6px 10px;font:inherit;color:var(--ink,#f4efe6);background:transparent;border:1px solid var(--line,#3c362f);border-radius:10px;cursor:pointer}",
    ".nav-drawer[hidden]{display:none !important}",
    ".nav-x{width:40px;padding:0;border:0;font-size:1.75rem;line-height:1}",
    ".nav-back{min-width:44px;font-size:1.45rem;line-height:1}html[dir=rtl] .nav-back{transform:scaleX(-1)}",
    ".nav-list{flex:1 1 auto;overflow:auto;padding:6px}",
    ".nav-row{display:flex;align-items:stretch;gap:6px;border-bottom:1px solid var(--line,#3c362f)}",
    ".nav-row a{flex:1 1 auto;display:flex;align-items:center;min-height:48px;padding:8px 10px;color:inherit;text-decoration:none}",
    ".nav-row a[aria-current=page]{color:var(--link,#9ec5ef)}",
    ".nav-row.lit{background:color-mix(in srgb,var(--stripe,#7eb0e6) 34%,var(--card,#221f1b));border-radius:12px;border-inline-start:4px solid var(--stripe,#7eb0e6)}",
    ".nav-row.lit a{font-weight:650}",
    ".nav-go{flex:none;width:48px;border:0;border-inline-start:1px solid var(--line,#3c362f);background:transparent;color:var(--muted,#b7aea3);cursor:pointer}",
    ".nav-go::after{content:'';display:inline-block;border-top:5px solid transparent;border-bottom:5px solid transparent;border-inline-start:7px solid currentColor}",
    ".hitbar{margin:0;padding:10px 18px;color:var(--muted,#b7aea3);font-size:.82rem;font-style:italic;text-align:center}",
    ".site-foot:empty{min-height:0;margin:0;padding:0}",
    "body>main{padding-top:14px;padding-bottom:32px}",
    ".site-version{white-space:nowrap;font-variant-numeric:tabular-nums}",
    ".site-legal{margin:0;padding:4px 14px;display:flex;flex-wrap:wrap;justify-content:center;gap:0 24px;font-size:.85rem}",
    ".site-legal a{display:inline-flex;align-items:center;min-height:44px;color:var(--link,#9ec5ef)}",
    ".site-status{margin:0;padding:10px 14px;text-align:center;font-size:.78rem;color:var(--muted,#b7aea3);border-top:1px solid var(--line,#3c362f)}",
    ".vb-grid{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px}",
    ".vb-card{flex:1 1 100%;width:auto;max-width:100%;min-width:0;overflow-x:auto}",
    ".vb-schemes{grid-template-columns:minmax(0,1fr)}",
    ".stack-cards{display:flex;flex-direction:column;align-items:stretch;gap:12px}",
    ".stack-card{min-width:0;max-width:100%;overflow-x:auto;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-top:4px solid var(--stripe,#7eb0e6);border-radius:14px;padding:10px 12px 14px}",
    ".stack-card>h2{margin:0 0 8px}",
    ".stack-card .vb-scroll{margin-bottom:0}",
    ".crumb{display:flex;flex-wrap:wrap}.crumb[hidden]{display:none !important}",
    "@media (max-width:1099px){.crumb{gap:2px 6px;margin-bottom:12px;font-size:15px}}",
    "@media (max-width:549px){.wrap{padding-left:8px;padding-right:8px}}",
    "@media (min-width:550px){.vb-card{flex:0 0 auto;width:max-content;overflow-x:visible}.vb-schemes{grid-template-columns:repeat(auto-fill,minmax(17rem,1fr))}.stack-cards{align-items:flex-start}.stack-card{width:max-content}}",
    "html[dir=rtl] .de,html[dir=rtl] .formula,html[dir=rtl] [lang=de]{direction:ltr;text-align:start}",
    "html[dir=rtl] .crumb{flex-direction:row-reverse}",
    "html[lang=de] .ex{grid-template-columns:1fr}",
    "html.nav-open{overflow:auto}"
  ].join("");
  document.head.appendChild(look);

  function pack() {
    var lang = document.documentElement.lang;
    return (window.UI && UI[lang]) || (window.UI && UI.ru) || {};
  }

  function ruPack() {
    return (window.UI && UI.ru) || {};
  }

  window.tr = function (key, vars) {
    var value = pack()[key];
    if (value == null) value = ruPack()[key];
    if (value == null) return key;
    var text = String(value);
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return text;
  };

  window.trn = function (key, n) {
    var forms = window.tr(key).split("|");
    var lang = document.documentElement.lang;
    var index = 2;
    if (lang === "de" || lang === "ar" || lang === "sy" || lang === "ku" || lang === "tr" || lang === "en") index = n === 1 ? 0 : 1;
    else if (n % 10 === 1 && n % 100 !== 11) index = 0;
    else if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) index = 1;
    return forms[Math.min(index, forms.length - 1)];
  };

  // Короткое имя страницы: для избранного и имени файла.
  function pageName() {
    var el = document.querySelector("title[data-i18n]");
    return el ? tr(el.getAttribute("data-i18n")) : document.title;
  }

  // Открытая страница: адрес и название. Название — ключ надписи («@int.h») или сам заголовок.
  // Из запроса остаётся только выбор на странице (класс, тема, число), искомые слова не берём.
  function herePage() {
    var h = document.querySelector("main h1, h1"), key = h && h.getAttribute("data-i18n"), keep = [];
    new URLSearchParams(location.search).forEach(function (v, k) { if (/^[kfn]$/.test(k) && /^[\w-]{1,30}$/.test(v)) keep.push(k + "=" + v); });
    // Выбранный класс или уровень страница прячет из адреса и помнит сама.
    var dir = window.STRUKTUR && STRUKTUR.branch(location.pathname), step = dir && STRUKTUR.focus(dir);
    if (step && !keep.some(function (x) { return x[0] === "k"; })) keep.push("k=" + step);
    return { p: location.pathname + (keep.length ? "?" + keep.join("&") : ""), t: key ? "@" + key : (h ? h.textContent : document.title).replace(/\s+/g, " ").trim().slice(0, 120) };
  }
  // Две последние страницы для обратной связи. Помнит их только эта вкладка, до закрытия.
  function bare(p) { return plain(p.split("?")[0]).replace(/index\.html$/, ""); }
  function trail() {
    var now = herePage(), was = {};
    try { was = JSON.parse(sessionStorage.getItem("jasem-weg") || "{}") || {}; } catch (e) {}
    var prev = was.now && bare(was.now.p) !== bare(now.p) ? was.now : was.prev;
    return { now: now, prev: prev && bare(prev.p) !== bare(now.p) ? prev : null };
  }
  function keepTrail() {
    if (location.pathname === "/feedback.html") return;
    try { sessionStorage.setItem("jasem-weg", JSON.stringify(trail())); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", keepTrail); else keepTrail();
  window.addEventListener("pageshow", function (e) { if (e.persisted) keepTrail(); });
  // Страницы и слово идут после «#», поэтому в журнал сервера не попадают.
  function feedbackHref(word) {
    if (location.pathname === "/feedback.html") return "/feedback.html" + location.hash;
    var way = trail(), q = [["von", way.now.p], ["vont", way.now.t]];
    if (way.prev) q.push(["vor", way.prev.p], ["vort", way.prev.t]);
    if (word) q.push(["wort", word]);
    return "/feedback.html#" + q.map(function (x) { return x[0] + "=" + encodeURIComponent(x[1]); }).join("&");
  }
  // Класс или тему могли выбрать уже после загрузки: ссылку обновляем в момент нажатия.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="/feedback.html#"]');
    if (a) a.href = feedbackHref(new URLSearchParams(a.hash.slice(1)).get("wort") || "");
  }, true);
  // Раздел, в котором открыта страница: [адрес, ключ названия, папка раздела, если она другая]. На главной раздела нет.
  function sitePart() {
    return [
      ["/lernen/integration/", "crumb.course"], ["/lernen/grundschule/", "crumb.school"],
      ["/lernen/gymnasium/", "crumb.gym"], ["/lernen/englisch/", "crumb.eng"], ["/lernen/russisch/", "crumb.rus"],
      ["/lernen/ukrainisch/", "crumb.ukr"], ["/lernen/", "crumb.learn"],
      ["/spiele/", "crumb.game"], ["/bulls_cows", "crumb.game", "/spiele/"]
    ].filter(function (row) { return plain(location.pathname).indexOf(row[0]) === 0; })[0];
  }
  // Якорь раздела на страницах «Структура сайта» и «О сайте»: #lernen-englisch.
  function partHash() {
    var part = sitePart();
    return part ? "#" + (part[2] || part[0]).replace(/^\/|\/$/g, "").replace(/\//g, "-") : "";
  }
  window.feedbackHref = feedbackHref;
  window.SITE_VERSION = VERSION;

  function applyText() {
    var turkish = document.documentElement.lang === "tr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = pack()[key];
      // Полный русский заголовок из файла нужен поиску Google, короткий ключ его не заменяет.
      if (el.tagName === "TITLE") {
        if (!el.dataset.full) el.dataset.full = el.textContent;
        if (FIXED || document.documentElement.lang === "ru") value = el.dataset.full;
      }
      if (value == null) value = ruPack()[key];
      if (value == null) return;
      // Первая страница открыта для Google: имя сайта стоит в заголовке на любом языке.
      if (el.dataset.name && value !== el.dataset.full) value += " · " + el.dataset.name;
      if (el.hasAttribute("data-i18n-aria")) el.setAttribute("aria-label", value);
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
      else if (!el.hasAttribute("data-i18n-aria") || !el.children.length) el.textContent = value;
      // Немецкий термин в турецком: без lang="de" заглавные дают «İMPERATİV».
      if (turkish && !el.hasAttribute("lang") && window.UI && UI.de && UI.de[key] === value) el.lang = "de";
    });
    // Шапка таблицы без ключа перевода — всегда немецкая.
    if (turkish) document.querySelectorAll("th:not([data-i18n]):not([lang])").forEach(function (el) {
      if (!el.querySelector("[data-i18n]")) el.lang = "de";
    });
    document.querySelectorAll("[data-i18n-value]").forEach(function (el) {
      el.value = tr(el.getAttribute("data-i18n-value"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.alt = tr(el.getAttribute("data-i18n-alt"));
    });
    // Картинка с переводом: у каждого языка свой файл.
    ["src", "href"].forEach(function (name) {
      document.querySelectorAll("[data-lang-" + name + "]").forEach(function (el) {
        el.setAttribute(name, el.getAttribute("data-lang-" + name).replace("{}", document.documentElement.lang));
      });
    });
    var title = document.querySelector("title[data-i18n]");
    if (title) document.title = title.textContent;
  }

  function applyGloss() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".gloss[data-g]").forEach(function (el) {
      var row = (window.GLOSS && GLOSS[el.getAttribute("data-g")]) || {};
      if (lang === "de") {
        // Стиль подсказки сильнее hidden, поэтому текст убирается совсем.
        el.textContent = "";
        el.hidden = true;
        return;
      }
      el.hidden = false;
      el.textContent = row[lang] || row.ru || el.textContent;
      el.lang = lang;
      el.dir = rtl(lang) ? "rtl" : "ltr";
    });
  }

  // Переводы немецких примеров: js/ue.js и словарь листа в js/ue/.
  function applyUe() {
    if (window.UE) { UE.apply(); return; }
    if (!/\/lernen\/integration\//.test(location.pathname)) return;
    if (document.querySelector('script[src*="/js/ue.js"]')) return;
    var tag = document.createElement("script");
    tag.src = "/js/ue.js?v=20261225h";
    document.head.appendChild(tag);
  }

  function applyPacks() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".ru[id]").forEach(function (el) {
      if (!el.dataset.ruHtml) el.dataset.ruHtml = el.innerHTML;
      var row = (window.PACKS && PACKS[el.id]) || {};
      if (lang === "uk" || lang === "ar" || lang === "sy" || lang === "ku" || lang === "tr" || lang === "en") {
        if (row[lang]) {
          el.innerHTML = row[lang];
          el.lang = lang;
          el.dir = rtl(lang) ? "rtl" : "ltr";
          return;
        }
      }
      el.innerHTML = el.dataset.ruHtml;
      el.lang = "ru";
      el.dir = "ltr";
    });
  }

  function applyLetters() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".letter > button").forEach(function (btn) {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.hidden = lang === "de";
      btn.textContent = open ? tr("hide") : tr("show");
      if (lang === "de" && open) {
        var card = btn.closest(".letter");
        card.classList.remove("open");
        var gloss = card.querySelector(".ru");
        if (gloss) gloss.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = tr("show");
      }
    });
  }

  function applyPacksVisible() {
    var lang = document.documentElement.lang;
    // Нет текста на этом языке — показать немецкий, а не пустую страницу.
    if (!document.querySelector('.langpack[data-lang="' + lang + '"]')) lang = "de";
    document.querySelectorAll(".langpack").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== lang;
    });
  }

  function codeLabel(code) {
    return code === "uk" ? "UA" : code.toUpperCase();
  }

  function chooseLang(code) {
    try { localStorage.setItem("jasem-lang", code); } catch (err) {}
    var to = inLang(location.pathname, code);
    if (to === location.pathname) location.reload();
    else location.href = to + location.search + location.hash;
  }

  function herePath() {
    var path = plain(location.pathname).replace(/\/index\.html$/, "/");
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    return path || "/";
  }

  function shell() {
    if (document.querySelector(".topbar")) return;
    // Готовый список языков из HTML заменяет выбор в шапке.
    document.querySelectorAll(".st-langs").forEach(function (el) { el.remove(); });
    var bar = document.createElement("header");
    bar.className = "topbar";
    var form = document.createElement("form");
    form.className = "top-find";
    form.setAttribute("role", "search");
    var gear = document.createElement("button");
    gear.type = "button";
    gear.className = "top-gear";
    gear.setAttribute("aria-label", tr("su.set"));
    gear.setAttribute("aria-expanded", "false");
    gear.setAttribute("aria-controls", "top-set");
    gear.innerHTML = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z\"/></svg>";
    var input = document.createElement("input");
    input.className = "top-q";
    input.type = "search";
    input.autocomplete = "off";
    input.enterKeyHint = "search";
    input.placeholder = tr("find");
    input.setAttribute("aria-label", tr("find"));
    var clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "top-x";
    clearBtn.hidden = true;
    clearBtn.setAttribute("aria-label", tr("su.clear"));
    clearBtn.textContent = "×";
    var set = document.createElement("div");
    set.className = "top-set";
    set.id = "top-set";
    set.hidden = true;
    var hits = document.createElement("div");
    hits.className = "top-hits";
    hits.hidden = true;
    form.appendChild(gear);
    form.appendChild(input);
    form.appendChild(clearBtn);
    form.appendChild(set);
    form.appendChild(hits);
    var pick = document.createElement("div");
    pick.className = "langpick";
    var pickBtn = document.createElement("button");
    pickBtn.type = "button";
    pickBtn.className = "langpick-btn";
    pickBtn.textContent = codeLabel(document.documentElement.lang || "ru");
    pickBtn.title = tr("lang." + (document.documentElement.lang || "ru"));
    pickBtn.setAttribute("aria-haspopup", "listbox");
    pickBtn.setAttribute("aria-expanded", "false");
    pickBtn.setAttribute("aria-label", tr("lang.switch"));
    var list = document.createElement("ul");
    list.className = "langpick-list";
    list.hidden = true;
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", tr("lang.switch"));
    (PAGE_LANGS.length ? PAGE_LANGS : CODES).forEach(function (code) {
      var item = document.createElement("li");
      // Языки со своим адресом стоят ссылками: так их находит и поиск.
      var own = ownIn(plain(location.pathname)), link = own.length > 0 && (code === "ru" || own.indexOf(code) >= 0);
      var btn = document.createElement(link ? "a" : "button");
      if (link) {
        btn.href = inLang(location.pathname, code).replace(/\/index\.html$/, "/");
        btn.hreflang = code;
      } else btn.type = "button";
      btn.textContent = codeLabel(code);
      btn.title = tr("lang." + code);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", document.documentElement.lang === code ? "true" : "false");
      btn.addEventListener("click", function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;
        event.preventDefault();
        chooseLang(code);
      });
      item.appendChild(btn);
      list.appendChild(item);
    });
    pick.appendChild(pickBtn);
    pick.appendChild(list);
    bar.appendChild(form);
    bar.appendChild(pick);
    document.body.insertBefore(bar, document.body.firstChild);

    var drawer = null;
    var menuBtn = null;
    function closePanels() {
      document.querySelectorAll(".work-panel").forEach(function (panel) { panel.hidden = true; });
      document.querySelectorAll(".work-item[aria-expanded]").forEach(function (btn) {
        btn.setAttribute("aria-expanded", "false");
      });
    }
    function closeNav() {
      closePanels();
      if (drawer) drawer.hidden = true;
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    }

    function closeLang() {
      list.hidden = true;
      pickBtn.setAttribute("aria-expanded", "false");
    }
    pickBtn.addEventListener("click", function () {
      var open = list.hidden;
      list.hidden = !open;
      pickBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) closeNav();
    });

    var searchWait = null;
    var searchTimer = 0;
    var pickAt = -1;
    function knownFile(file) {
      return (file === "gloss.js" && window.GLOSS) ||
        (file === "gloss-sheets.js" && window.GLOSS && GLOSS["ks.nom"]) ||
        (file === "lex.js" && window.LEX) ||
        (file === "rede.js" && window.REDE) ||
        (file === "verben.js" && window.VERBEN) ||
        (file === "karten.js" && window.KARTEN) ||
        (file === "dialekt.js" && window.DIALEKT) ||
        (file === "begriffe.js" && window.BEGRIFFE) ||
        (file === "struktur.js" && window.STRUKTUR) ||
        (file === "ki.js" && window.KI) ||
        (file === "suche.js" && window.SUCHE) || (file === "rus.js" && window.UI && UI.ru && UI.ru["rs.h"]) ||
        (file === "englisch-woerter.js" && window.ENGLISCH_WOERTER) || (file === "englisch-woerter-6.js" && window.ENGLISCH_WOERTER_6) || (file === "englisch-woerter-7.js" && window.ENGLISCH_WOERTER_7) || (file === "englisch-woerter-8.js" && window.ENGLISCH_WOERTER_8) || (file === "englisch-woerter-9.js" && window.ENGLISCH_WOERTER_9) || (file === "englisch-woerter-10.js" && window.ENGLISCH_WOERTER_10) || (file === "englisch-woerter-11.js" && window.ENGLISCH_WOERTER_11);
    }
    function loadOne(file) {
      if (knownFile(file) || document.querySelector('script[src*="/js/' + file + '"]')) return Promise.resolve();
      return new Promise(function (ok) {
        var tag = document.createElement("script");
        tag.src = "/js/" + file + "?v=20261225h";
        tag.onload = function () { ok(); };
        tag.onerror = function () { ok(); };
        document.head.appendChild(tag);
      });
    }
    function loadSearch() {
      if (searchWait) return searchWait;
      searchWait = loadOne("gloss.js").then(function () {
        return loadOne("gloss-sheets.js");
      }).then(function () {
        return Promise.all(["lex.js", "rede.js", "verben.js", "karten.js", "dialekt.js", "begriffe.js", "englisch-woerter.js", "englisch-woerter-6.js", "englisch-woerter-7.js", "englisch-woerter-8.js", "englisch-woerter-9.js", "englisch-woerter-10.js", "englisch-woerter-11.js", "struktur.js", "rus.js", "suche.js"].map(loadOne));
      });
      return searchWait;
    }
    window.loadSearch = loadSearch;
    function esc(text) {
      return String(text || "").replace(/[&<>"']/g, function (ch) {
        return ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === "\"" ? "&quot;" : "&#39;";
      });
    }
    function foldQ(text) {
      return String(text || "").toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/\u0307/g, "");
    }
    function loadHist() {
      try {
        var list = JSON.parse(localStorage.getItem("jasem-find-hist") || "[]");
        if (!Array.isArray(list)) return [];
        return list.filter(function (item) { return typeof item === "string" && item.trim(); }).slice(0, 20);
      } catch (e) { return []; }
    }
    function remember(raw) {
      raw = String(raw || "").trim();
      if (!raw) return;
      var key = foldQ(raw);
      var list = loadHist().filter(function (item) { return foldQ(item) !== key; });
      list.unshift(raw);
      if (list.length > 20) list.length = 20;
      try { localStorage.setItem("jasem-find-hist", JSON.stringify(list)); } catch (e) {}
    }
    function suggest(raw) {
      var list = loadHist();
      var q = foldQ(String(raw || "").trim());
      if (!q) return list.slice(0, 8);
      var pref = [];
      var mid = [];
      list.forEach(function (item) {
        var folded = foldQ(item);
        if (folded === q) return;
        if (folded.indexOf(q) === 0) pref.push(item);
        else if (folded.indexOf(q) >= 0) mid.push(item);
      });
      return pref.concat(mid).slice(0, 8);
    }
    function findOpt() {
      var opt = { de: true, tr: true, fit: "typo", order: "rank", side: false };
      var fits = { word: 1, start: 1, part: 1, typo: 1 };
      var orders = { rank: 1, mentions: 1 };
      try {
        var saved = JSON.parse(localStorage.getItem("jasem-find-opt") || "");
        if (saved && saved.de === false) opt.de = false;
        if (saved && saved.tr === false) opt.tr = false;
        if (saved && saved.side === true) opt.side = true;
        if (saved && fits[saved.fit]) opt.fit = saved.fit;
        if (saved && orders[saved.order]) opt.order = saved.order;
      } catch (e) {}
      return opt;
    }
    function closeSet() {
      set.hidden = true;
      gear.setAttribute("aria-expanded", "false");
    }
    function syncClear() {
      clearBtn.hidden = !input.value;
    }
    function paintFind(found, ready) {
      pickAt = -1;
      var raw = input.value.trim();
      var hist = suggest(input.value);
      if (!raw && !hist.length) {
        hits.hidden = true;
        hits.innerHTML = "";
        return;
      }
      var html = "";
      if (hist.length) {
        html += "<small class=\"top-lab\">" + esc(tr("su.recent")) + "</small>";
        html += hist.map(function (item) {
          return "<button type=\"button\" class=\"top-hist top-pick\" data-q=\"" + esc(item) + "\">" + esc(item) + "</button>";
        }).join("");
      }
      if (raw && ready) {
        var own = found.filter(function (hit) { return !hit.far; });
        var far = found.filter(function (hit) { return hit.far; });
        if (!own.length) html += "<small>" + esc(tr("su.empty")) + "</small><a class=\"top-more\" href=\"" + esc(feedbackHref(raw)) + "\">" + esc(tr("fb.ask")) + "</a>";
        // Своего нет, а соседний раздел выключен: одна тихая ссылка туда.
        if (!own.length && found.rest) html += "<a class=\"top-hit top-pick far\" href=\"" + esc(SUCHE.home("/", raw)) + "\">" + esc(tr("su.far.n", { n: found.rest })) + "</a>";
        var row = function (hit) {
            var note = hit.page ? "<small>" + esc(hit.page) + "</small>" : "";
            var snip = hit.snippet ? "<small>" + esc(hit.snippet) + "</small>" : "";
            return "<a class=\"top-hit top-pick fit-" + (hit.grade || 4) + (hit.far ? " far" : "") + "\" href=\"" + esc(hitHref(hit, raw)) + "\">" + esc(hit.title) + note + snip + "</a>";
        };
        // Выбран класс или уровень: сначала он, под чертой остальное из раздела.
        var step = own.filter(function (hit) { return hit.step; }), rest = own.filter(function (hit) { return !hit.step; });
        html += step.slice(0, 6).map(row).join("");
        if (step.length && rest.length) html += "<small class=\"top-lab far-lab\">" + esc(tr(found.restKey)) + "</small>";
        html += rest.slice(0, step.length ? 4 : 8).map(row).join("");
        if (own.length) html += "<a class=\"top-more\" href=\"" + esc(SUCHE.home(found.scope, raw)) + "\">" + esc(tr("su.n", { n: own.length })) + "</a>";
        if (far.length) html += "<small class=\"top-lab far-lab\">" + esc(tr("su.far")) + "</small>" + far.slice(0, 4).map(row).join("");
      }
      hits.innerHTML = html;
      hits.hidden = false;
    }
    function runSearch() {
      var raw = input.value.trim();
      syncClear();
      if (!raw) {
        paintFind([], true);
        return;
      }
      loadSearch().then(function () {
        if (input.value.trim() !== raw) return;
        paintFind((window.SUCHE && SUCHE.search(raw)) || [], true);
      });
    }
    function publishFind(opt) {
      try { localStorage.setItem("jasem-find-opt", JSON.stringify(opt)); } catch (e) {}
      document.querySelectorAll("input[data-opt=de]").forEach(function (el) { el.checked = opt.de !== false; });
      document.querySelectorAll("input[data-opt=tr]").forEach(function (el) { el.checked = opt.tr !== false; });
      document.querySelectorAll("input[data-opt=side]").forEach(function (el) { el.checked = opt.side === true; });
      document.querySelectorAll("input[data-opt=fit]").forEach(function (el) { el.checked = el.value === (opt.fit || "typo"); });
      document.querySelectorAll("input[data-opt=order]").forEach(function (el) { el.checked = el.value === (opt.order || "rank"); });
      if (input.value.trim()) runSearch();
    }
    ["de", "tr", "side"].forEach(function (key) {
      var label = document.createElement("label");
      var box = document.createElement("input");
      box.type = "checkbox";
      box.setAttribute("data-opt", key);
      box.checked = findOpt()[key] === true;
      var span = document.createElement("span");
      span.textContent = tr("su." + key);
      label.appendChild(box);
      label.appendChild(span);
      set.appendChild(label);
      box.addEventListener("change", function () {
        var opt = findOpt();
        opt[key] = box.checked;
        publishFind(opt);
      });
    });
    var fitBox = document.createElement("div");
    fitBox.className = "top-fit";
    var fitLab = document.createElement("p");
    fitLab.className = "top-lab";
    fitLab.textContent = tr("su.fit");
    fitBox.appendChild(fitLab);
    ["word", "start", "part", "typo"].forEach(function (mode) {
      var label = document.createElement("label");
      var box = document.createElement("input");
      box.type = "radio";
      box.name = "su-fit";
      box.setAttribute("data-opt", "fit");
      box.value = mode;
      box.checked = findOpt().fit === mode;
      var span = document.createElement("span");
      span.textContent = tr("su.fit." + mode);
      label.appendChild(box);
      label.appendChild(span);
      fitBox.appendChild(label);
      box.addEventListener("change", function () {
        if (!box.checked) return;
        var opt = findOpt();
        opt.fit = mode;
        publishFind(opt);
      });
    });
    set.appendChild(fitBox);
    var orderBox = document.createElement("div");
    orderBox.className = "top-fit";
    var orderLab = document.createElement("p");
    orderLab.className = "top-lab";
    orderLab.textContent = tr("su.order");
    orderBox.appendChild(orderLab);
    ["rank", "mentions"].forEach(function (mode) {
      var label = document.createElement("label");
      var box = document.createElement("input");
      box.type = "radio";
      box.name = "su-order";
      box.setAttribute("data-opt", "order");
      box.value = mode;
      box.checked = findOpt().order === mode;
      var span = document.createElement("span");
      span.textContent = tr("su.order." + mode);
      label.appendChild(box);
      label.appendChild(span);
      orderBox.appendChild(label);
      box.addEventListener("change", function () {
        if (!box.checked) return;
        var opt = findOpt();
        opt.order = mode;
        publishFind(opt);
      });
    });
    set.appendChild(orderBox);
    gear.addEventListener("click", function () {
      var open = set.hidden;
      set.hidden = !open;
      gear.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) hits.hidden = true;
      closeLang();
    });
    clearBtn.addEventListener("click", function () {
      input.value = "";
      syncClear();
      input.focus();
      paintFind([], true);
    });
    hits.addEventListener("click", function (event) {
      var btn = event.target.closest(".top-hist");
      if (btn) {
        input.value = btn.getAttribute("data-q") || "";
        syncClear();
        remember(input.value);
        runSearch();
        return;
      }
      if (event.target.closest("a[href]") && input.value.trim()) remember(input.value.trim());
    });
    input.addEventListener("focus", function () {
      if (!input.value.trim()) paintFind([], true);
    });
    input.addEventListener("input", function () {
      syncClear();
      closeSet();
      paintFind([], false);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runSearch, 160);
    });
    input.addEventListener("keydown", function (event) {
      var list = Array.prototype.slice.call(hits.querySelectorAll(".top-pick"));
      if ((event.key === "ArrowDown" || event.key === "ArrowUp") && list.length && !hits.hidden) {
        event.preventDefault();
        if (event.key === "ArrowDown") pickAt = pickAt < list.length - 1 ? pickAt + 1 : 0;
        else pickAt = pickAt > 0 ? pickAt - 1 : list.length - 1;
        list.forEach(function (el, i) { el.classList.toggle("on", i === pickAt); });
        list[pickAt].scrollIntoView({ block: "nearest" });
        return;
      }
      if (event.key === "Enter" && pickAt >= 0 && list[pickAt]) {
        event.preventDefault();
        list[pickAt].click();
      }
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var raw = input.value.trim();
      if (!raw) return;
      remember(raw);
      loadSearch().then(function () {
        var found = (window.SUCHE && SUCHE.search(raw)) || [];
        var go = new URL(found[0] && !found[0].far ? hitHref(found[0], raw) : SUCHE.home(found.scope, raw), location.origin);
        location.href = inLang(go.pathname, document.documentElement.lang) + go.search + go.hash;
      });
    });
    syncClear();

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      closeLang();
      closeNav();
      closeSet();
      hits.hidden = true;
    });
    document.addEventListener("pointerdown", function (event) {
      var node = event.target;
      if (!node) return;
      if (node.nodeType !== 1) node = node.parentElement;
      if (!node || !node.closest) return;
      if (!pick.contains(node)) closeLang();
      if (!form.contains(node)) {
        hits.hidden = true;
        closeSet();
      }
      if (!node.closest(".nav-sheet") && !node.closest(".menu-btn")) closeNav();
    }, true);

    (function mountWorkNav() {
      var SCALES = [0.5, 0.75, 1, 1.25];
      var savedZoom = parseFloat(localStorage.getItem("jasem-zoom") || "");
      var zoom = SCALES.indexOf(savedZoom) >= 0 ? savedZoom : 1;
      document.documentElement.style.zoom = String(zoom);
      if (zoom !== savedZoom) {
        try { localStorage.setItem("jasem-zoom", String(zoom)); } catch (e) {}
      }
      if (document.querySelector(".menu-btn")) return;
      function svg(inner) {
        return "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">" + inner + "</svg>";
      }
      var ico = {
        home: svg("<path fill=\"currentColor\" d=\"M12 3.2 4 10v10h5v-6h6v6h5V10L12 3.2z\"/>"),
        back: svg("<path fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M20 12H5m6-6-6 6 6 6\"/>"),
        die: svg("<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"15.5\" cy=\"15.5\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1.3\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"15.5\" r=\"1.3\" fill=\"currentColor\"/>"),
        star: svg("<path fill=\"currentColor\" d=\"m12 3.4 2.4 5.2 5.7.6-4.3 3.8 1.2 5.6L12 16.2 7 18.6l1.2-5.6L3.9 9.2l5.7-.6L12 3.4z\"/>"),
        map: svg("<path fill=\"currentColor\" d=\"M4 4h6.5v6.5H4V4zm9.5 0H20v6.5h-6.5V4zM8.75 12.5h6.5V19h-6.5v-6.5z\"/><path fill=\"currentColor\" d=\"M6.8 10.5h1.2V12H6.8zm9.2 0h1.2V12h-1.2zM11.4 10.5h1.2V12.5h-1.2z\"/>"),
        mail: svg("<path fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linejoin=\"round\" d=\"M4 5h16v11H10l-4 4v-4H4V5z\"/>"),
        scale: svg("<path fill=\"currentColor\" d=\"M4 5h16v2H4V5zm2 6h12v2H6v-2zm2 6h8v2H8v-2z\"/>"),
        gear: svg("<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.49.49 0 0 0 .12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z\"/>"),
        info: svg("<circle cx=\"12\" cy=\"12\" r=\"8.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/><path fill=\"currentColor\" d=\"M11 10.5h2V17h-2zm0-3.5h2v2h-2z\"/>"),
        spark: svg("<path fill=\"currentColor\" d=\"M12 2.8 13.9 9 20 11l-6.1 2L12 19.2 10.1 13 4 11l6.1-2L12 2.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z\"/>"),
        down: svg("<path fill=\"currentColor\" d=\"M11 3h2v10.2l3.2-3.2 1.4 1.4L12 17.2 6.4 11.4l1.4-1.4 3.2 3.2V3zM5 19h14v2H5v-2z\"/>")
      };
      function item(icon, label, tag) {
        var el = document.createElement(tag || "button");
        if (!tag) el.type = "button";
        el.className = "work-item";
        var mark = document.createElement("span");
        mark.className = "work-ico";
        mark.innerHTML = icon;
        var text = document.createElement("span");
        text.textContent = label;
        el.appendChild(mark);
        el.appendChild(text);
        return el;
      }
      function num(n) {
        return String(n).replace(".", ",");
      }
      function loadFav() {
        try {
          var list = JSON.parse(localStorage.getItem("jasem-fav") || "[]");
          if (!Array.isArray(list)) return [];
          return list.filter(function (row) { return row && row.href && row.title; });
        } catch (e) { return []; }
      }
      menuBtn = document.createElement("button");
      menuBtn.type = "button";
      menuBtn.className = "menu-btn";
      menuBtn.setAttribute("aria-label", tr("menu"));
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-controls", "work-drawer");
      menuBtn.innerHTML = "<i></i><i></i><i></i>";
      drawer = document.createElement("div");
      drawer.className = "nav-drawer";
      drawer.id = "work-drawer";
      drawer.hidden = true;
      var sheet = document.createElement("div");
      sheet.className = "nav-sheet";
      var head = document.createElement("div");
      head.className = "nav-head";
      var title = document.createElement("span");
      title.className = "nav-title";
      var logo = document.createElement("img");
      logo.className = "nav-logo";
      logo.src = "/img/logo.svg";
      logo.alt = "";
      logo.width = logo.height = 24;
      title.appendChild(logo);
      // Имя сайта вместо слова «Меню»; для чтения с экрана меню подписано в aria-label.
      var brand = document.createElement("bdi");
      brand.className = "nav-name";
      brand.lang = "de";
      brand.dir = "ltr";
      brand.textContent = SITE_NAME;
      title.appendChild(brand);
      var shut = document.createElement("button");
      shut.type = "button";
      shut.className = "nav-x";
      shut.textContent = "\u00d7";
      shut.setAttribute("aria-label", tr("menu.close"));
      shut.title = tr("menu.close");
      shut.addEventListener("click", closeNav);
      head.appendChild(title);
      head.appendChild(shut);
      var nav = document.createElement("nav");
      nav.className = "work-nav";
      nav.setAttribute("aria-label", tr("menu"));
      var home = item(ico.home, tr("menu.home"), "a");
      home.href = "/";
      // Начало раздела, в котором открыта страница. На главной раздела нет.
      var part = sitePart();
      var start = null;
      if (part) {
        start = item(ico.home, tr("menu.start", { n: tr(part[1]) }), "a");
        start.classList.add("work-start");
        start.title = tr(part[1]);
        start.href = part[2] || part[0];
      }
      // То же, что «Назад» в браузере: на первой странице вкладки возвращаться некуда.
      var back = item(ico.back, tr("menu.back"));
      back.classList.add("work-back");
      back.disabled = history.length < 2;
      back.addEventListener("click", function () { history.back(); });
      var rand = item(ico.die, tr("menu.random"));
      rand.addEventListener("click", function () {
        var here = plain(location.pathname) + location.hash;
        loadOne("struktur.js").then(function () {
          if (!window.STRUKTUR) return;
          var bag = STRUKTUR.chain().filter(function (row) { return !row[2]; }).map(function (row) { return row[0]; }).filter(function (href) { return href !== here; });
          location.href = inLang(bag[Math.floor(Math.random() * bag.length)], document.documentElement.lang);
        });
      });
      var favBtn = item(ico.star, tr("menu.fav"));
      favBtn.setAttribute("aria-expanded", "false");
      var favPanel = document.createElement("div");
      favPanel.className = "work-panel work-fav";
      favPanel.hidden = true;
      function paintFav() {
        var list = loadFav();
        favPanel.innerHTML = "";
        if (!list.length) {
          var empty = document.createElement("p");
          empty.textContent = tr("menu.fav.empty");
          favPanel.appendChild(empty);
          return;
        }
        list.forEach(function (row) {
          var link = document.createElement("a");
          link.className = "top-hit";
          link.href = row.href;
          link.appendChild(document.createTextNode(row.title));
          if (row.page) {
            var place = document.createElement("small");
            place.textContent = row.page;
            link.appendChild(place);
          }
          favPanel.appendChild(link);
        });
      }
      favBtn.addEventListener("click", function () {
        var open = favPanel.hidden;
        closePanels();
        if (!open) return;
        paintFav();
        favPanel.hidden = false;
        favBtn.setAttribute("aria-expanded", "true");
      });
      // Структура всего сайта; раздел открытой страницы там сразу раскрыт.
      var map = item(ico.map, tr("site.map"), "a");
      map.href = "/karte.html" + partHash();
      var mail = item(ico.mail, tr("fb.h"), "a");
      mail.href = feedbackHref();
      var about = item(ico.info, tr(partHash() ? "about.h.sec" : "about.h"), "a");
      about.href = "/about.html" + partHash();
      var neu = item(ico.spark, tr("neu.h"), "a");
      neu.href = "/neu.html";
      var sep = document.createElement("span");
      sep.className = "work-sep";
      sep.setAttribute("role", "separator");
      var scale = document.createElement("div");
      scale.className = "work-scale";
      var scaleIco = document.createElement("span");
      scaleIco.className = "work-ico";
      scaleIco.innerHTML = ico.scale;
      var scaleLab = document.createElement("span");
      scaleLab.textContent = tr("menu.scale");
      scale.appendChild(scaleIco);
      scale.appendChild(scaleLab);
      SCALES.forEach(function (n) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = num(n);
        btn.setAttribute("aria-pressed", n === zoom ? "true" : "false");
        btn.addEventListener("click", function () {
          zoom = n;
          document.documentElement.style.zoom = String(n);
          try { localStorage.setItem("jasem-zoom", String(n)); } catch (e) {}
          scale.querySelectorAll("button").forEach(function (el) {
            el.setAttribute("aria-pressed", el === btn ? "true" : "false");
          });
        });
        scale.appendChild(btn);
      });
      var setBtn = item(ico.gear, tr("menu.set"));
      setBtn.setAttribute("aria-expanded", "false");
      var setPanel = document.createElement("div");
      setPanel.className = "work-panel";
      setPanel.hidden = true;
      var themeLab = document.createElement("p");
      themeLab.className = "top-lab";
      themeLab.textContent = tr("menu.theme");
      setPanel.appendChild(themeLab);
      // Тема: тёмная по умолчанию, светлая — data-theme="light" на <html>. До отрисовки её ставит скрипт в <head>.
      ["dark", "light"].forEach(function (mode) {
        var label = document.createElement("label");
        var box = document.createElement("input");
        box.type = "radio";
        box.name = "site-theme";
        box.value = mode;
        box.checked = (document.documentElement.getAttribute("data-theme") || "dark") === mode;
        var span = document.createElement("span");
        span.textContent = tr("menu.theme." + mode);
        label.appendChild(box);
        label.appendChild(span);
        box.addEventListener("change", function () {
          if (!box.checked) return;
          if (mode === "light") document.documentElement.setAttribute("data-theme", "light");
          else document.documentElement.removeAttribute("data-theme");
          try { localStorage.setItem("jasem-theme", mode); } catch (e) {}
        });
        setPanel.appendChild(label);
      });
      var setLab = document.createElement("p");
      setLab.className = "top-lab top-fit";
      setLab.textContent = tr("menu.save");
      setPanel.appendChild(setLab);
      ["md", "txt", "doc", "pdf"].forEach(function (fmt) {
        var label = document.createElement("label");
        var box = document.createElement("input");
        box.type = "radio";
        box.name = "save-fmt";
        box.value = fmt;
        box.checked = saveFmt() === fmt;
        var span = document.createElement("span");
        span.textContent = fmt.toUpperCase();
        label.appendChild(box);
        label.appendChild(span);
        box.addEventListener("change", function () {
          if (!box.checked) return;
          try { localStorage.setItem("jasem-save", fmt); } catch (e) {}
        });
        setPanel.appendChild(label);
      });
      var splitLab = document.createElement("label");
      var splitBox = document.createElement("input");
      splitBox.type = "checkbox";
      splitBox.checked = sheetSplit();
      var splitSpan = document.createElement("span");
      splitSpan.textContent = tr("menu.split");
      splitLab.appendChild(splitBox);
      splitLab.appendChild(splitSpan);
      splitBox.addEventListener("change", function () {
        try { localStorage.setItem("jasem-split", splitBox.checked ? "1" : "0"); } catch (e) {}
        applySplit();
      });
      setPanel.appendChild(splitLab);
      var splitHint = document.createElement("p");
      splitHint.className = "work-hint";
      splitHint.textContent = tr("menu.split.hint");
      setPanel.appendChild(splitHint);
      var kiBtn = document.createElement("button");
      kiBtn.type = "button";
      kiBtn.className = "work-reset work-ki";
      kiBtn.textContent = tr("menu.ki");
      kiBtn.addEventListener("click", function () {
        closePanels();
        loadOne("ki.js").then(function () { if (window.KI) KI.open(); });
      });
      setPanel.appendChild(kiBtn);
      var resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "work-reset";
      resetBtn.textContent = tr("menu.reset");
      resetBtn.addEventListener("click", function () { askReset(); });
      setPanel.appendChild(resetBtn);
      setBtn.addEventListener("click", function () {
        var open = setPanel.hidden;
        closePanels();
        if (!open) return;
        setPanel.hidden = false;
        setBtn.setAttribute("aria-expanded", "true");
      });
      nav.appendChild(home);
      if (start) nav.appendChild(start);
      nav.appendChild(back);
      nav.appendChild(rand);
      nav.appendChild(favBtn);
      nav.appendChild(favPanel);
      nav.appendChild(map);
      nav.appendChild(neu);
      nav.appendChild(mail);
      nav.appendChild(about);
      nav.appendChild(sep);
      nav.appendChild(scale);
      nav.appendChild(setBtn);
      nav.appendChild(setPanel);
      sheet.appendChild(head);
      sheet.appendChild(nav);
      drawer.appendChild(sheet);
      menuBtn.addEventListener("click", function () {
        var open = drawer.hidden;
        if (!open) { closeNav(); return; }
        closePanels();
        drawer.hidden = false;
        menuBtn.setAttribute("aria-expanded", "true");
      });
      drawer.addEventListener("click", function (event) {
        if (event.target === drawer) closeNav();
      });
      bar.insertBefore(menuBtn, bar.firstChild);
      document.body.appendChild(drawer);
      window.__artIco = { star: ico.star, down: ico.down };
      window.__paintFav = paintFav;
    })();
    var tail = document.createElement("div");
    tail.className = "site-tail";
    var foot = document.createElement("footer");
    foot.className = "site-foot";
    var status = document.createElement("p");
    status.className = "site-status";
    status.dir = "ltr";
    status.textContent = "© 2026 Jasem & Co. All rights reserved · ";
    var ver = document.createElement("span");
    ver.className = "site-version";
    ver.textContent = "v" + VERSION;
    status.appendChild(ver);
    var legal = document.createElement("p");
    legal.className = "site-legal";
    [[feedbackHref(), tr("fb.h"), ""], ["/neu.html", tr("neu.h"), ""], ["/about.html" + partHash(), tr(partHash() ? "about.h.sec" : "about.h"), ""], ["/impressum.html", "Impressum", "de"], ["/datenschutz.html", tr("dp.h"), ""]].forEach(function (row) {
      var a = document.createElement("a");
      a.href = row[0];
      a.textContent = row[1];
      if (row[2]) a.lang = row[2];
      legal.appendChild(a);
    });
    tail.appendChild(foot);
    tail.appendChild(legal);
    tail.appendChild(status);
    document.body.appendChild(tail);
  }

  // Ссылка из результата поиска несёт запрос (hl) и, для находки через связь, тему, с которой связано (hv).
  function hitHref(hit, raw) {
    var url = new URL(hit.href, location.origin);
    url.searchParams.set("hl", raw);
    if (hit.from) url.searchParams.set("hv", hit.from);
    return url.pathname + url.search + url.hash;
  }
  window.hitHref = hitHref;

  // Подсветка запроса на странице, куда привёл поиск.
  // Совпала часть слова — эта часть ярче, остаток слова светлее; слово целиком или с опечаткой — всё слово ярко.
  function hlFold(s) {
    return String(s || "").toLowerCase()
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/\u0307/g, "").replace(/ё/g, "е")
      .replace(/[\u0640\u064b-\u065f\u0670]/g, "").replace(/[أإآٱ]/g, "ا").replace(/[ىي]/g, "ی").replace(/ك/g, "ک").replace(/ة/g, "ه");
  }
  function hlDist(a, b) {
    var prev = [];
    for (var j = 0; j <= b.length; j++) prev[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var cur = [i];
      for (var k = 1; k <= b.length; k++) {
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + (a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  }
  // Где в слове совпадение: [начало, конец] или null; whole — подсветить всё слово.
  function hlMatch(word, tokens) {
    var low = hlFold(word);
    var bare = low.length > 3 ? low.replace(/^و?ال(?=..)/, "") : low;
    var same = low.length === word.length;
    for (var n = 0; n < tokens.length; n++) {
      var t = tokens[n];
      if (bare === t || low === t) return { whole: true };
      var at = low.indexOf(t);
      var ok = at === 0 ? t.length >= (/[\u0600-\u06ff]/.test(t) ? 2 : 3) : at > 0 && t.length >= 4;
      if (at < 0 && bare !== low && bare.indexOf(t) === 0 && t.length >= 2) return { whole: true };
      if (ok) return same ? { from: at, to: at + t.length } : { whole: true };
      if (t.length >= 4 && t.charAt(0) === low.charAt(0) && Math.abs(t.length - low.length) <= 1) {
        var limit = t.length >= 8 && t.length === low.length ? 2 : 1;
        if (hlDist(t, low) <= limit) return { whole: true };
      }
    }
    return null;
  }
  function paintHits(again) {
    var params = new URLSearchParams(location.search);
    var raw = params.get("hl");
    if (!raw) return;
    var tokens = hlFold(raw).split(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff\u0750-\u077f]+/).filter(function (t) { return t.length >= 2; });
    var root = document.querySelector("main .found") || document.querySelector("main") || document.body;
    var from = params.get("hv");
    if (from) {
      // Страница может дорисоваться после первого прохода: строка встаёт к найденной записи заново.
      var via = document.querySelector(".hl-via") || document.createElement("p");
      via.className = "hl-via";
      via.textContent = hlFold(from) === hlFold(raw) ? tr("su.via1", { t: from }) : tr("su.via", { t: from, q: raw });
      var head = root.tagName === "MAIN" && root.querySelector(".sheet-head, h1");
      if (head) head.after(via);
      else if (root.matches("article, .ex, .vb-rule, .letter, li, tr")) root.before(via);
      else root.insertBefore(via, root.firstChild);
      if (!again) setTimeout(function () { via.scrollIntoView({ block: "center" }); }, 60);
    }
    if (!tokens.length) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var up = node.parentElement;
        if (!up || !/[\p{L}\p{N}]/u.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
        if (up.closest("script, style, textarea, input, mark, .hl-via, .crumb, nav.sheet-nav, .sheet-nav-box, .page-toc, .top-hits, .col-grip")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    var first = null;
    nodes.forEach(function (node) {
      var text = node.nodeValue;
      var re = /[\p{L}\p{N}\u064b-\u065f\u0670]+/gu;
      var parts = [];
      var last = 0;
      var m;
      while ((m = re.exec(text))) {
        var hit = hlMatch(m[0], tokens);
        if (!hit) continue;
        if (m.index > last) parts.push(document.createTextNode(text.slice(last, m.index)));
        var word = m[0];
        var span = function (cls, str) {
          var mark = document.createElement("mark");
          mark.className = cls;
          mark.textContent = str;
          return mark;
        };
        if (hit.whole) parts.push(span("hl", word));
        else {
          if (hit.from > 0) parts.push(span("hl-rest", word.slice(0, hit.from)));
          parts.push(span("hl", word.slice(hit.from, hit.to)));
          if (hit.to < word.length) parts.push(span("hl-rest", word.slice(hit.to)));
        }
        last = m.index + word.length;
      }
      if (!parts.length) return;
      if (last < text.length) parts.push(document.createTextNode(text.slice(last)));
      var box = document.createDocumentFragment();
      parts.forEach(function (part) { box.appendChild(part); });
      if (!first) first = parts.filter(function (part) { return part.nodeType === 1; })[0];
      node.parentNode.replaceChild(box, node);
    });
    if (!again && first && root.tagName === "MAIN" && !location.hash) {
      first.scrollIntoView({ block: "center" });
    }
  }

  function markFound() {
    placeFound();
    paintHits(false);
    // Переводы примеров приходят позже страницы: второй проход подсвечивает и их.
    setTimeout(function () { paintHits(true); }, 1500);
  }

  function placeFound() {
    var raw = location.hash.slice(1);
    if (!raw) return;
    var id = raw;
    try { id = decodeURIComponent(raw); } catch (err) {}
    var el = document.getElementById(id);
    if (!el || el.closest(".found")) return;
    // Отдельная запись встаёт в середину экрана: сверху её закрыли бы шапка и меню разделов.
    if (el.matches("article, .vb-rule, .ex, .letter") || !/^H[1-6]$/.test(el.tagName)) {
      el.classList.add("found");
      el.scrollIntoView({ block: "center" });
      return;
    }
    var level = Number(el.tagName.charAt(1));
    var wrap = document.createElement("div");
    wrap.className = "found";
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);
    var n = wrap.nextElementSibling;
    while (n) {
      if (/^H[1-6]$/.test(n.tagName) && Number(n.tagName.charAt(1)) <= level) break;
      var next = n.nextElementSibling;
      wrap.appendChild(n);
      n = next;
    }
    wrap.scrollIntoView({ block: "start" });
  }

  window.markFound = markFound;

  function headerRow(table) {
    if (table.tHead && table.tHead.rows.length) return table.tHead.rows[0];
    return table.rows[0] || null;
  }

  function baseName(table) {
    if (table.id) return table.id;
    var node = table;
    while (node && node !== document.body) {
      var prev = node.previousElementSibling;
      while (prev) {
        if (/^H[1-6]$/.test(prev.tagName) && prev.id) return prev.id;
        prev = prev.previousElementSibling;
      }
      if (node.id && node !== table) return node.id;
      node = node.parentElement;
    }
    return "";
  }

  function nameOf(table) {
    var base = baseName(table);
    var same = [];
    document.querySelectorAll(".vb-table").forEach(function (item) {
      if (baseName(item) === base) same.push(item);
    });
    var index = same.indexOf(table);
    if (same.length < 2) return base || "t" + index;
    return (base || "t") + "." + index;
  }

  function colKey(table) {
    var key = herePath() + "|" + nameOf(table);
    if (table.getAttribute("data-turn") === "1") key += "|t";
    return key + "|2";
  }

  function axisKey(table) {
    return herePath() + "|" + nameOf(table);
  }

  function axisStore() {
    try { return JSON.parse(localStorage.getItem("jasem-axis") || "{}"); }
    catch (err) { return {}; }
  }

  function colStore() {
    try { return JSON.parse(localStorage.getItem("jasem-cols") || "{}"); }
    catch (err) { return {}; }
  }

  function measureCols(table) {
    var row = headerRow(table);
    var widths = [];
    if (!row) return widths;
    for (var i = 0; i < row.cells.length; i++) widths.push(row.cells[i].getBoundingClientRect().width);
    return widths;
  }

  function applyWidths(table, widths) {
    var row = headerRow(table);
    if (!row) return;
    var n = row.cells.length;
    var group = table.querySelector("colgroup");
    if (!group) {
      group = document.createElement("colgroup");
      table.insertBefore(group, table.firstChild);
    }
    while (group.children.length < n) group.appendChild(document.createElement("col"));
    while (group.children.length > n) group.removeChild(group.lastChild);
    var sum = 0;
    for (var i = 0; i < n; i++) {
      var w = Math.max(32, Math.round(widths[i] || 32));
      widths[i] = w;
      group.children[i].style.width = w + "px";
      sum += w;
    }
    table.classList.add("sized");
    table.style.width = sum + "px";
  }

  function saveCols(table, widths) {
    var all = colStore();
    all[colKey(table)] = widths.slice();
    try { localStorage.setItem("jasem-cols", JSON.stringify(all)); } catch (err) {}
  }

  function dragCol(table, index, event) {
    event.preventDefault();
    var widths = measureCols(table);
    var startX = event.clientX;
    var startW = widths[index];
    var rtl = document.documentElement.dir === "rtl";
    function move(ev) {
      var dx = ev.clientX - startX;
      if (rtl) dx = -dx;
      widths[index] = startW + dx;
      applyWidths(table, widths);
    }
    function end() {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerup", end);
      document.removeEventListener("pointercancel", end);
      document.documentElement.classList.remove("col-drag");
      saveCols(table, widths);
    }
    document.documentElement.classList.add("col-drag");
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerup", end);
    document.addEventListener("pointercancel", end);
  }

  function sizeCols(table) {
    if (!table || table.getAttribute("data-cols") === "1") return;
    var row = headerRow(table);
    if (!row || row.cells.length < 1) return;
    table.setAttribute("data-cols", "1");
    var saved = colStore()[colKey(table)];
    if (saved && saved.length === row.cells.length) applyWidths(table, saved.slice());
    for (var i = 0; i < row.cells.length; i++) {
      (function (index) {
        var cell = row.cells[index];
        if (getComputedStyle(cell).position === "static") cell.style.position = "relative";
        var grip = document.createElement("button");
        grip.type = "button";
        grip.className = "col-grip";
        grip.setAttribute("aria-label", tr("col.w"));
        grip.addEventListener("pointerdown", function (event) { dragCol(table, index, event); });
        grip.addEventListener("keydown", function (event) {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          var widths = measureCols(table);
          var dir = event.key === "ArrowRight" ? 1 : -1;
          if (document.documentElement.dir === "rtl") dir = -dir;
          widths[index] += dir * 16;
          applyWidths(table, widths);
          saveCols(table, widths);
        });
        cell.appendChild(grip);
      })(i);
    }
  }

  function cellLabel(cell) {
    var text = "";
    cell.childNodes.forEach(function (node) {
      if (node.nodeType === 3) text += node.textContent;
      else if (node.nodeType === 1 && !node.classList.contains("gloss")) text += node.textContent;
    });
    return text.replace(/\s+/g, " ").trim();
  }

  function measureText(cell, text) {
    var probe = document.createElement("span");
    probe.style.font = getComputedStyle(cell).font;
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.whiteSpace = "nowrap";
    probe.textContent = text || "0";
    document.body.appendChild(probe);
    var width = probe.getBoundingClientRect().width;
    probe.remove();
    return width;
  }

  function cellExtras(cell) {
    var style = getComputedStyle(cell);
    return parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth);
  }

  function basisLen(lengths) {
    if (!lengths.length) return 0;
    var sorted = lengths.slice().sort(function (a, b) { return a - b; });
    var median = sorted[Math.floor((sorted.length - 1) / 2)];
    var used = sorted.filter(function (n) { return n <= median * 2.5; });
    if (!used.length) used = sorted;
    var index = Math.min(used.length - 1, Math.max(0, Math.ceil(used.length * 0.9) - 1));
    return used[index];
  }

  function clearSize(table) {
    table.removeAttribute("data-cols");
    var group = table.querySelector("colgroup");
    if (group) group.remove();
    table.querySelectorAll(".col-grip").forEach(function (grip) { grip.remove(); });
    table.classList.remove("sized");
    table.style.width = "";
  }

  function rememberGrid(table) {
    if (table._grid) return;
    var grid = [];
    Array.from(table.rows).forEach(function (row) {
      var line = [];
      Array.from(row.cells).forEach(function (cell) {
        if (!cell.dataset.tag) cell.dataset.tag = cell.tagName.toLowerCase();
        if (cell.dataset.scope0 == null) cell.dataset.scope0 = cell.getAttribute("scope") || "";
        if (!cell.children.length && !cell.dataset.full) cell.dataset.full = cell.textContent.trim();
        line.push(cell);
      });
      grid.push(line);
    });
    table._grid = grid;
    table._pair = !table.querySelector("tbody th");
  }

  function transposeGrid(grid) {
    var next = [];
    var width = grid[0].length;
    var height = grid.length;
    for (var c = 0; c < width; c++) {
      next[c] = [];
      for (var r = 0; r < height; r++) next[c][r] = grid[r][c];
    }
    return next;
  }

  function pairGrid(grid) {
    var head = [];
    var i;
    for (i = 0; i < grid.length; i++) {
      var th = document.createElement("th");
      th.dataset.tag = "th";
      th.dataset.scope0 = "";
      head.push(th);
    }
    var next = [head];
    for (var c = 0; c < grid[0].length; c++) {
      var line = [grid[0][c]];
      for (var r = 1; r < grid.length; r++) line.push(grid[r][c]);
      next.push(line);
    }
    return next;
  }

  function placeCell(table, cell, tag, grid, r, c) {
    if (cell.tagName.toLowerCase() === tag) return cell;
    var el = document.createElement(tag);
    Array.from(cell.attributes).forEach(function (attr) {
      if (attr.name === "scope") return;
      el.setAttribute(attr.name, attr.value);
    });
    while (cell.firstChild) el.appendChild(cell.firstChild);
    grid[r][c] = el;
    var snap = table._grid;
    if (snap) {
      for (var i = 0; i < snap.length; i++) {
        for (var j = 0; j < snap[i].length; j++) {
          if (snap[i][j] === cell) snap[i][j] = el;
        }
      }
    }
    return el;
  }

  function mountGrid(table, grid, mode) {
    clearSize(table);
    var thead = document.createElement("thead");
    var tbody = document.createElement("tbody");
    var head = document.createElement("tr");
    var slim = true;
    grid[0].forEach(function (cell, c) {
      var el = placeCell(table, cell, "th", grid, 0, c);
      if (mode === "orig") {
        if (el.dataset.scope0) el.setAttribute("scope", el.dataset.scope0);
        else el.removeAttribute("scope");
      } else el.removeAttribute("scope");
      if (cellLabel(el)) slim = false;
      head.appendChild(el);
    });
    if (slim) head.className = "fit-slim";
    thead.appendChild(head);
    for (var r = 1; r < grid.length; r++) {
      var tr = document.createElement("tr");
      for (var c = 0; c < grid[r].length; c++) {
        var src = grid[r][c];
        var tag = mode === "orig" && src.dataset.tag ? src.dataset.tag : (c === 0 ? "th" : "td");
        var el = placeCell(table, src, tag, grid, r, c);
        if (mode === "orig") {
          if (el.dataset.scope0) el.setAttribute("scope", el.dataset.scope0);
          else el.removeAttribute("scope");
        } else if (c === 0) el.setAttribute("scope", "row");
        else el.removeAttribute("scope");
        tr.appendChild(el);
      }
      tbody.appendChild(tr);
    }
    while (table.firstChild) table.removeChild(table.firstChild);
    table.appendChild(thead);
    table.appendChild(tbody);
  }

  function altGrid(table) {
    return table._pair ? pairGrid(table._grid) : transposeGrid(table._grid);
  }

  function remount(table, turned) {
    table.setAttribute("data-turn", turned ? "1" : "0");
    mountGrid(table, turned ? altGrid(table) : table._grid, turned ? "alt" : "orig");
  }

  function overflowPx(table) {
    var sc = table.closest(".vb-scroll");
    if (!sc) return 0;
    return sc.scrollWidth - sc.clientWidth;
  }

  function wantTurn(table) {
    if (table.getAttribute("data-flip") !== "1") return false;
    var choice = axisStore()[axisKey(table)];
    if (choice === "turn") return true;
    if (choice === "orig") return false;
    remount(table, false);
    paint(table);
    var origOver = overflowPx(table);
    if (origOver <= 4) return false;
    remount(table, true);
    paint(table);
    var altOver = overflowPx(table);
    if (altOver < origOver) return true;
    remount(table, false);
    paint(table);
    return false;
  }

  function fitWidths(table) {
    var head = headerRow(table);
    if (!head) return;
    var cols = [];
    var c;
    for (c = 0; c < head.cells.length; c++) {
      var texts = [];
      var lengths = [];
      var prose = false;
      var stub = false;
      var sample = head.cells[c];
      var headText = "";
      var r;
      for (r = 0; r < table.rows.length; r++) {
        var cell = table.rows[r].cells[c];
        if (!cell) continue;
        if (cell.classList.contains("prose")) prose = true;
        if (cell.tagName === "TH" && cell.getAttribute("scope") === "row") stub = true;
        var label = cell.dataset.full || cellLabel(cell);
        if (!label) continue;
        if (r === 0) headText = label;
        else {
          sample = cell;
          texts.push(label);
          lengths.push(label.length);
        }
      }
      var basis = basisLen(lengths);
      var role = stub ? "label" : (prose || basis > 22 ? "prose" : (basis > 14 ? "label" : "token"));
      var cap = role === "prose" ? 42 : role === "label" ? 22 : 14;
      var floor = role === "prose" ? 12 : 2;
      var limit = Math.max(floor, Math.min(basis || floor, cap));
      var textW = 0;
      texts.forEach(function (text) {
        if (role === "token" && text.length > limit) return;
        var slice = text.length > limit ? text.slice(0, limit) : text;
        var w = measureText(sample, slice);
        if (w > textW) textW = w;
      });
      var headCap = role === "prose" ? 42 : 22;
      var headW = 0;
      if (headText) {
        var headSlice = headText.length > headCap ? headText.slice(0, headCap) : headText;
        headW = measureText(head.cells[c], headSlice);
      }
      var minW = measureText(sample, new Array(floor + 1).join("0"));
      if (textW < minW) textW = minW;
      var extra = cellExtras(sample) + 2;
      cols.push({ role: role, w: Math.ceil(textW + extra), head: Math.ceil(headW + extra) });
    }
    var tokenW = 0;
    cols.forEach(function (col) { if (col.role === "token" && col.w > tokenW) tokenW = col.w; });
    cols.forEach(function (col) { if (col.role === "token") col.w = tokenW; });
    var pool = cols.filter(function (col) { return col.role !== "prose"; }).map(function (col) { return col.w; }).sort(function (a, b) { return a - b; });
    var mid = pool.length ? pool[Math.floor((pool.length - 1) / 2)] : 0;
    if (mid) cols.forEach(function (col) {
      if (col.role !== "prose" && col.w > mid * 2) col.w = Math.round(mid * 2);
    });
    function widthsFor(useHead) {
      var list = cols.map(function (col) {
        return useHead ? Math.max(col.w, col.head || 0) : col.w;
      });
      var tokenMax = 0;
      cols.forEach(function (col, i) {
        if (col.role === "token" && list[i] > tokenMax) tokenMax = list[i];
      });
      if (tokenMax) cols.forEach(function (col, i) {
        if (col.role === "token") list[i] = tokenMax;
      });
      var sum = 0;
      list.forEach(function (w) { sum += w; });
      return { sum: sum, widths: list };
    }
    var sc = table.closest(".vb-scroll");
    var port = sc ? sc.clientWidth : 0;
    var withHead = widthsFor(true);
    var chosen = !port || withHead.sum <= port + 4 ? withHead : widthsFor(false);
    applyWidths(table, chosen.widths);
  }

  function dropNotes(table) {
    if (table._notes && table._notes.parentNode) table._notes.parentNode.removeChild(table._notes);
    table._notes = null;
  }

  function spill(table) {
    dropNotes(table);
    var bits = [];
    Array.from(table.rows).forEach(function (row) {
      Array.from(row.cells).forEach(function (cell) {
        var text = cell.dataset.full;
        if (!text || cell.dataset.b || cell.querySelector(".bsp-cell")) return;
        cell.textContent = text;
        var style = getComputedStyle(cell);
        var line = parseFloat(style.lineHeight);
        if (!line) return;
        var pad = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
        var lines = Math.round((cell.scrollHeight - pad) / line);
        if (lines <= 3) return;
        var budget = Math.max(12, Math.ceil(text.length * 3 / lines));
        var cut = text.lastIndexOf(" ", budget);
        if (cut < 8) cut = budget;
        var rest = text.slice(cut).trim();
        if (!rest) return;
        var id = "fit-note-" + bits.length;
        cell.textContent = text.slice(0, cut).trim() + "\u00a0";
        var mark = document.createElement("a");
        mark.className = "fit-mark";
        mark.href = "#" + id;
        mark.textContent = String(bits.length + 1);
        cell.appendChild(mark);
        bits.push({ id: id, text: rest });
      });
    });
    if (!bits.length) return;
    var box = document.createElement("div");
    box.className = "fit-notes";
    var title = document.createElement("p");
    title.textContent = tr("view.note");
    box.appendChild(title);
    bits.forEach(function (bit, index) {
      var p = document.createElement("p");
      p.id = bit.id;
      p.textContent = (index + 1) + ". " + bit.text;
      box.appendChild(p);
    });
    var sc = table.closest(".vb-scroll") || table;
    sc.insertAdjacentElement("afterend", box);
    table._notes = box;
  }

  function tighten(table) {
    if (colStore()[colKey(table)]) return;
    if (!window.matchMedia("(max-width: 1099px)").matches) return;
    if (overflowPx(table) <= 4) return;
    table.classList.add("fit-plain");
    fitWidths(table);
    if (overflowPx(table) <= 4) return;
    table.classList.add("fit-step");
    fitWidths(table);
  }

  function paint(table) {
    clearSize(table);
    table.classList.remove("fit-plain", "fit-step");
    var saved = colStore()[colKey(table)];
    var head = headerRow(table);
    var n = head ? head.cells.length : 0;
    if (saved && saved.length === n) applyWidths(table, saved.slice());
    else fitWidths(table);
    sizeCols(table);
    tighten(table);
    spill(table);
    table.classList.toggle("wide", table.getBoundingClientRect().width > 700);
    pageSnap(table);
    placeBlock(table);
    fitScreenRow();
  }

  function placeBlock(table) {
    var sc = table.closest(".vb-scroll");
    if (!sc || !sc.closest(".sheet-screen")) return;
    var narrow = window.matchMedia("(max-width: 1099px)").matches;
    var x = narrow && table.offsetWidth <= sc.clientWidth + 1;
    var y = narrow && table.offsetHeight <= sc.clientHeight + 1;
    sc.classList.toggle("room-x", x);
    sc.classList.toggle("room-y", y);
    if (!x) sc.scrollLeft = 0;
    if (!y) sc.scrollTop = 0;
  }

  function pageSnap(table) {
    var sc = table.closest(".vb-scroll");
    if (!sc) return;
    table.querySelectorAll(".snap-at").forEach(function (el) { el.classList.remove("snap-at"); });
    sc.classList.remove("snap");
    sc.style.removeProperty("--stub");
    if (!window.matchMedia("(max-width: 1099px)").matches) return;
    if (overflowPx(table) <= 4) return;
    var head = headerRow(table);
    if (!head || head.cells.length < 3) return;
    var stub = head.cells[0].getBoundingClientRect().width;
    var room = sc.clientWidth - stub;
    if (room < 48) return;
    var used = 0;
    var marked = false;
    var i;
    for (i = 1; i < head.cells.length; i++) {
      var w = head.cells[i].getBoundingClientRect().width;
      if (used > 0 && used + w > room + 1) {
        var r;
        for (r = 0; r < table.rows.length; r++) {
          var cell = table.rows[r].cells[i];
          if (cell) cell.classList.add("snap-at");
        }
        marked = true;
        used = 0;
      }
      used += w;
    }
    if (!marked) return;
    sc.style.setProperty("--stub", Math.ceil(stub) + "px");
    sc.classList.add("snap");
  }

  function screenBox() {
    return document.querySelector(".sheet-screens");
  }

  function screensScroll() {
    var box = screenBox();
    return !!(box && box.scrollWidth > box.clientWidth + 4);
  }

  function headLabel(head) {
    var clone = head.cloneNode(true);
    clone.querySelectorAll(".gloss, .ue-tr, .ue-row").forEach(function (el) { el.remove(); });
    return clone.textContent.replace(/\s+/g, " ").trim();
  }

  function placeSplitNav(beforeEl, sections) {
    if (!beforeEl || document.querySelector(".sheet-nav")) return;
    var box = document.createElement("div");
    box.className = "sheet-nav-box split-nav";
    var nav = document.createElement("nav");
    nav.className = "sheet-nav";
    nav.setAttribute("aria-label", tr("pr.nav"));
    sections.forEach(function (section, index) {
      var head = section.querySelector("h2, h3, h4");
      if (!head) return;
      if (!head.id) head.id = "sc" + (index + 1);
      var link = document.createElement("a");
      link.href = "#" + head.id;
      link.textContent = headLabel(head);
      nav.appendChild(link);
    });
    if (!nav.children.length) return;
    ["prev", "next"].forEach(function (side) {
      var edge = document.createElement("span");
      edge.className = "nav-edge " + side;
      edge.hidden = true;
      edge.setAttribute("aria-hidden", "true");
      edge.textContent = side === "prev" ? "\u2039" : "\u203a";
      box.appendChild(side === "prev" ? edge : nav);
      if (side === "next") box.appendChild(edge);
    });
    beforeEl.parentNode.insertBefore(box, beforeEl);
  }

  function mountLooseScreens() {
    if (document.querySelector(".sheet-screen")) return;
    var main = document.querySelector("main");
    if (!main) return;
    var cards = Array.prototype.filter.call(main.querySelectorAll(".stack-card"), function (card) {
      return card.querySelector("table");
    });
    if (cards.length >= 2) {
      var host = cards[0].parentElement;
      host.classList.add("sheet-screens");
      cards.forEach(function (card) { card.classList.add("sheet-screen"); });
      placeSplitNav(host, cards);
      return;
    }
    var kids = Array.prototype.filter.call(main.children, function (node) { return node.nodeType === 1; });
    var groups = [];
    var current = null;
    kids.forEach(function (node) {
      if (/^H[2-4]$/.test(node.tagName)) {
        if (current) groups.push(current);
        current = [node];
      } else if (current) current.push(node);
    });
    if (current) groups.push(current);
    var tableGroups = groups.filter(function (nodes) {
      return nodes.some(function (node) { return node.querySelector && node.querySelector("table"); });
    });
    if (tableGroups.length < 2) return;
    var screens = document.createElement("div");
    screens.className = "sheet-screens";
    var anchor = tableGroups[0][0];
    anchor.parentNode.insertBefore(screens, anchor);
    var sections = tableGroups.map(function (nodes) {
      var section = document.createElement("section");
      section.className = "sheet-screen";
      screens.appendChild(section);
      nodes.forEach(function (node) { section.appendChild(node); });
      return section;
    });
    placeSplitNav(screens, sections);
  }

  function sheetSplit() {
    try { return localStorage.getItem("jasem-split") === "1"; } catch (e) { return false; }
  }

  function applySplit() {
    var on = sheetSplit();
    document.documentElement.classList.toggle("sheet-split", on);
    var screens = document.querySelectorAll(".sheet-screen");
    if (!on) {
      screens.forEach(function (screen) { screen.classList.remove("is-on"); });
      return;
    }
    var hash = location.hash.length > 1 ? location.hash.slice(1) : "";
    var el = hash ? document.getElementById(hash) : null;
    var current = el ? el.closest(".sheet-screen") : null;
    if (!current) current = screens[0] || null;
    screens.forEach(function (screen) { screen.classList.toggle("is-on", screen === current); });
  }

  function currentScreen() {
    if (sheetSplit()) return document.querySelector(".sheet-screen.is-on") || document.querySelector(".sheet-screen");
    var box = screenBox();
    if (!box) return null;
    var screens = box.querySelectorAll(".sheet-screen");
    if (!screens.length) return null;
    var nav = document.querySelector(".sheet-nav-box");
    var line = nav ? nav.getBoundingClientRect().bottom + 8 : 80;
    // Раздел, выбранный в меню, остаётся текущим, пока лист не прокрутят рукой:
    // на коротком листе нижние разделы не доезжают до меню.
    if (pickedScreen) {
      // Пока идёт плавная прокрутка к разделу, он уже текущий.
      if (Date.now() - pickedAt < 1500) return pickedScreen;
      if (pickedY == null) pickedY = window.scrollY;
      if (Math.abs(window.scrollY - pickedY) <= 30) return pickedScreen;
      pickedScreen = null;
    }
    var current = screens[0];
    screens.forEach(function (screen) {
      if (screen.getBoundingClientRect().top <= line) current = screen;
    });
    // Лист прокручен до конца: текущий — последний раздел, чьё начало видно.
    var end = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY > 0 && window.scrollY >= end - 2) {
      screens.forEach(function (screen) {
        var top = screen.getBoundingClientRect().top;
        if (top > line && top < window.innerHeight - 40) current = screen;
      });
    }
    return current;
  }
  var pickedScreen = null, pickedAt = 0, pickedY = null;

  function blockHeight(el) {
    if (!el.classList.contains("vb-scroll")) return el.offsetHeight;
    var table = el.querySelector("table");
    if (!table) return el.scrollHeight;
    var s = getComputedStyle(el);
    return table.offsetHeight
      + parseFloat(s.paddingTop) + parseFloat(s.paddingBottom)
      + parseFloat(s.borderTopWidth) + parseFloat(s.borderBottomWidth);
  }

  function screenContentHeight(screen) {
    var pad = getComputedStyle(screen);
    var h = parseFloat(pad.paddingTop) + parseFloat(pad.paddingBottom);
    Array.prototype.forEach.call(screen.children, function (el) {
      if (el.hidden) return;
      var s = getComputedStyle(el);
      h += parseFloat(s.marginTop) + parseFloat(s.marginBottom);
      h += blockHeight(el);
    });
    return Math.ceil(h);
  }

  function freeRoom(box) {
    var tail = document.querySelector(".site-tail");
    var tailH = tail ? tail.offsetHeight : 0;
    var top = box.getBoundingClientRect().top + window.scrollY;
    return Math.max(0, Math.round(window.innerHeight - top - tailH));
  }

  function fitScreenRow() {
    var box = screenBox();
    if (box) box.style.height = "";
  }

  function visibleScreens() {
    var box = screenBox();
    var list = [];
    if (!box) return list;
    var view = box.getBoundingClientRect();
    box.querySelectorAll(".sheet-screen").forEach(function (screen) {
      var rect = screen.getBoundingClientRect();
      if (rect.right > view.left + 1 && rect.left < view.right - 1) list.push(screen);
    });
    return list;
  }

  var shownScreen = null;

  function revealScreen(screen) {
    if (!screen || !window.matchMedia("(max-width: 1099px)").matches) return;
    var nav = document.querySelector(".sheet-nav-box");
    var limit = nav ? nav.getBoundingClientRect().bottom : 0;
    var top = screen.getBoundingClientRect().top;
    if (top < limit - 1) window.scrollTo(0, Math.max(0, window.scrollY + top - limit));
  }

  function noteScreen(screen) {
    if (!screen || screen === shownScreen) return;
    shownScreen = screen;
    revealScreen(screen);
  }

  function markScreens() {
    var box = screenBox();
    var links = document.querySelectorAll(".sheet-nav a:not(.sheet-next)");
    if (!box) return;
    var current = currentScreen();
    links.forEach(function (a) {
      var id = (a.getAttribute("href") || "").replace(/^#/, "");
      var el = id && document.getElementById(id);
      var on = !!(el && current && current.contains(el));
      if (on) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    fitScreenRow();
  }

  function goScreen(id) {
    var el = document.getElementById(id);
    if (!el) return false;
    pickedScreen = el.closest(".sheet-screen");
    pickedAt = Date.now();
    pickedY = null;
    if (sheetSplit()) {
      var screen = el.closest(".sheet-screen") || el;
      document.querySelectorAll(".sheet-screen").forEach(function (item) {
        item.classList.toggle("is-on", item === screen);
      });
    }
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }

  function markEdges() {
    var nav = document.querySelector(".sheet-nav");
    if (!nav) return;
    var box = nav.closest(".sheet-nav-box") || nav;
    var prev = box.querySelector(".nav-edge.prev");
    var next = box.querySelector(".nav-edge.next");
    if (!prev || !next) return;
    var links = nav.querySelectorAll("a");
    if (!links.length) {
      prev.hidden = true;
      next.hidden = true;
      return;
    }
    var view = nav.getBoundingClientRect();
    var head = links[0].getBoundingClientRect();
    var tail = links[links.length - 1].getBoundingClientRect();
    var prevOn = head.left < view.left - 2;
    var nextOn = tail.right > view.right + 2;
    prev.hidden = !prevOn;
    next.hidden = !nextOn;
  }

  function syncInfo() {
    var wide = window.matchMedia("(min-width: 1100px)").matches;
    document.querySelectorAll(".info-mark").forEach(function (btn) {
      var name = tr("view.info");
      btn.title = name;
      btn.setAttribute("aria-label", name);
      btn.hidden = wide;
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      if (wide) panel.hidden = false;
      else panel.hidden = btn.getAttribute("aria-expanded") !== "true";
    });
  }

  function watchInfo() {
    document.querySelectorAll(".info-mark").forEach(function (btn) {
      if (btn.getAttribute("data-info") === "1") return;
      btn.setAttribute("data-info", "1");
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (!panel || window.matchMedia("(min-width: 1100px)").matches) return;
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
        fitScreenRow(btn.closest(".sheet-screen"));
      });
    });
    syncInfo();
  }

  function watchScreens() {
    var nav = document.querySelector(".sheet-nav");
    if (nav && nav.getAttribute("data-edges") !== "1") {
      nav.setAttribute("data-edges", "1");
      nav.addEventListener("scroll", function () { markEdges(); }, { passive: true });
      if (typeof ResizeObserver === "function") {
        var edges = new ResizeObserver(function () { markEdges(); });
        edges.observe(nav);
        nav.querySelectorAll("a").forEach(function (a) { edges.observe(a); });
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { markEdges(); markScreens(); });
    }
    markEdges();
    var box = screenBox();
    if (!box) return;
    if (box.getAttribute("data-screens") !== "1") {
      box.setAttribute("data-screens", "1");
      box.addEventListener("scroll", function () { markScreens(); }, { passive: true });
      box.addEventListener("scrollend", function () { markScreens(); }, { passive: true });
      document.querySelectorAll(".sheet-nav a").forEach(function (a) {
        a.addEventListener("click", function (event) {
          var id = (a.getAttribute("href") || "").slice(1);
          if (!id || !goScreen(id)) return;
          event.preventDefault();
          try { history.replaceState(null, "", "#" + id); } catch (err) {}
          markScreens();
        });
      });
      if (location.hash.length > 1) goScreen(location.hash.slice(1));
      window.addEventListener("scroll", function () { markScreens(); }, { passive: true });
    }
    markScreens();
  }

  function fitButton(table) {
    if (table._turn) return table._turn;
    var sc = table.closest(".vb-scroll") || table;
    var prev = sc.previousElementSibling;
    if (prev && prev.classList.contains("fit-turn")) return prev;
    return null;
  }

  function toolSlot(table) {
    var sc = table.closest(".vb-scroll") || table;
    var prev = sc.previousElementSibling;
    while (prev) {
      if (prev.classList.contains("card-head")) return prev.querySelector(".card-tools");
      if (prev.classList.contains("sheet-info") || prev.classList.contains("hint") || prev.classList.contains("fit-notes")) {
        prev = prev.previousElementSibling;
        continue;
      }
      break;
    }
    return null;
  }

  function applyTurn(table) {
    var next = table.getAttribute("data-turn") !== "1";
    var all = axisStore();
    all[axisKey(table)] = next ? "turn" : "orig";
    try { localStorage.setItem("jasem-axis", JSON.stringify(all)); } catch (err) {}
    remount(table, next);
    paint(table);
    var btn = fitButton(table);
    if (btn) btn.setAttribute("aria-pressed", next ? "true" : "false");
  }

  function askReset() {
    var dlg = document.querySelector(".reset-ask");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "turn-ask reset-ask";
      dlg.addEventListener("click", function (event) {
        if (event.target === dlg) dlg.close();
      });
      var text = document.createElement("p");
      text.className = "reset-title";
      text.textContent = tr("menu.reset");
      dlg.appendChild(text);
      ["cols", "hist", "fav", "ki"].forEach(function (key) {
        var label = document.createElement("label");
        var box = document.createElement("input");
        box.type = "checkbox";
        box.value = key;
        var span = document.createElement("span");
        span.textContent = tr("menu.reset." + key);
        label.appendChild(box);
        label.appendChild(span);
        dlg.appendChild(label);
      });
      var actions = document.createElement("div");
      actions.className = "turn-ask-actions";
      var no = document.createElement("button");
      no.type = "button";
      no.className = "turn-no";
      no.textContent = tr("view.turn.no");
      no.addEventListener("click", function () { dlg.close(); });
      var yes = document.createElement("button");
      yes.type = "button";
      yes.className = "turn-yes";
      yes.textContent = tr("view.turn.yes");
      yes.addEventListener("click", function () {
        var keys = { cols: "jasem-cols", hist: "jasem-find-hist", fav: "jasem-fav", ki: "jasem-ki" };
        var cleared = false;
        dlg.querySelectorAll("input").forEach(function (box) {
          if (!box.checked || !keys[box.value]) return;
          try { localStorage.removeItem(keys[box.value]); cleared = true; } catch (e) {}
        });
        dlg.close();
        if (cleared) location.reload();
      });
      actions.appendChild(no);
      actions.appendChild(yes);
      dlg.appendChild(actions);
      document.body.appendChild(dlg);
    }
    dlg.querySelectorAll("input").forEach(function (box) { box.checked = false; });
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }

  function turnDialog() {
    var dlg = document.querySelector(".turn-ask:not(.reset-ask):not(.ki-ask)");
    if (dlg) return dlg;
    dlg = document.createElement("dialog");
    dlg.className = "turn-ask";
    dlg.addEventListener("click", function (event) {
      if (event.target === dlg) dlg.close();
    });
    var row = document.createElement("div");
    row.className = "turn-ask-row";
    var ico = document.createElement("span");
    ico.className = "turn-ico";
    ico.setAttribute("aria-hidden", "true");
    ico.textContent = "\u21bb";
    var text = document.createElement("p");
    text.id = "turn-ask-text";
    row.appendChild(ico);
    row.appendChild(text);
    var actions = document.createElement("div");
    actions.className = "turn-ask-actions";
    var no = document.createElement("button");
    no.type = "button";
    no.className = "turn-no";
    no.addEventListener("click", function () { dlg.close(); });
    var yes = document.createElement("button");
    yes.type = "button";
    yes.className = "turn-yes";
    yes.addEventListener("click", function () {
      var table = dlg._table;
      dlg.close();
      if (table) applyTurn(table);
    });
    actions.appendChild(no);
    actions.appendChild(yes);
    dlg.appendChild(row);
    dlg.appendChild(actions);
    dlg.setAttribute("aria-labelledby", "turn-ask-text");
    document.body.appendChild(dlg);
    return dlg;
  }

  function askTurn(table) {
    var dlg = turnDialog();
    dlg._table = table;
    dlg.querySelector("#turn-ask-text").textContent = tr("view.turn.ask");
    dlg.querySelector(".turn-no").textContent = tr("view.turn.no");
    dlg.querySelector(".turn-yes").textContent = tr("view.turn.yes");
    if (!dlg.open) dlg.showModal();
    dlg.querySelector(".turn-no").focus();
  }

  function ensureButton(table) {
    if (table.getAttribute("data-flip") !== "1" || fitButton(table)) return;
    var sc = table.closest(".vb-scroll") || table;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "fit-turn";
    var ico = document.createElement("span");
    ico.className = "turn-ico";
    ico.setAttribute("aria-hidden", "true");
    ico.textContent = "\u21bb";
    var word = document.createElement("span");
    word.className = "turn-word";
    word.textContent = tr("view.turn");
    btn.appendChild(ico);
    btn.appendChild(word);
    btn.title = tr("view.turn");
    btn.setAttribute("aria-label", tr("view.turn"));
    btn.addEventListener("click", function () {
      askTurn(table);
    });
    var slot = toolSlot(table);
    if (slot) slot.insertBefore(btn, slot.firstChild);
    else sc.parentNode.insertBefore(btn, sc);
    table._turn = btn;
  }

  function layoutFit(table) {
    if (!table._grid) rememberGrid(table);
    if (table.getAttribute("data-flip") !== "1") {
      paint(table);
      return;
    }
    var choice = axisStore()[axisKey(table)];
    var turned = wantTurn(table);
    if (choice) {
      if ((table.getAttribute("data-turn") === "1") !== turned) remount(table, turned);
      paint(table);
    }
    var btn = fitButton(table);
    if (btn) btn.setAttribute("aria-pressed", table.getAttribute("data-turn") === "1" ? "true" : "false");
  }

  function fitTable(table) {
    if (!table || table.getAttribute("data-fit") === "1") return;
    table.setAttribute("data-fit", "1");
    rememberGrid(table);
    ensureButton(table);
    layoutFit(table);
  }

  function watchCols() {
    document.querySelectorAll(".vb-table.fit:not([data-fit])").forEach(fitTable);
    document.querySelectorAll(".vb-table").forEach(sizeCols);
    if (document.body.getAttribute("data-cols-watch")) return;
    document.body.setAttribute("data-cols-watch", "1");
    new MutationObserver(function () {
      document.querySelectorAll(".vb-table.fit:not([data-fit])").forEach(fitTable);
      document.querySelectorAll(".vb-table:not([data-cols])").forEach(sizeCols);
    }).observe(document.body, { childList: true, subtree: true });
    var wait;
    window.addEventListener("resize", function () {
      clearTimeout(wait);
      wait = setTimeout(function () {
        document.querySelectorAll(".vb-table.fit").forEach(layoutFit);
        document.querySelectorAll(".sheet-screen .vb-table").forEach(placeBlock);
        markScreens();
        markEdges();
        syncInfo();
      }, 160);
    });
  }

  function saveFmt() {
    var ok = { md: 1, txt: 1, doc: 1, pdf: 1 };
    try {
      var saved = localStorage.getItem("jasem-save");
      if (ok[saved]) return saved;
    } catch (e) {}
    return "md";
  }

  function trimCrumb() {
    document.querySelectorAll(".crumb").forEach(function (crumb) {
      var nodes = Array.prototype.slice.call(crumb.childNodes);
      var start = -1;
      nodes.forEach(function (node, i) {
        if (node.nodeType === 1 && node.getAttribute("data-i18n") === "crumb.course") start = i;
      });
      if (start < 0) return;
      var i;
      for (i = 0; i < start; i++) crumb.removeChild(nodes[i]);
      var parts = 0;
      Array.prototype.forEach.call(crumb.children, function (el) {
        if (el.getAttribute("aria-hidden") === "true") return;
        parts += 1;
      });
      if (parts < 2) crumb.hidden = true;
    });
  }

  function popTool(btn) {
    btn.classList.remove("is-pop");
    void btn.offsetWidth;
    btn.classList.add("is-pop");
  }

  function articleFile(name, ext) {
    return name.replace(/[\\/:*?"<>|]+/g, "").slice(0, 80) + "." + ext;
  }

  function stampFace(live, copy) {
    if (!live || live.nodeType !== 1 || !copy || copy.nodeType !== 1) return;
    var cs = getComputedStyle(live);
    var mark = "";
    if (cs.fontStyle === "italic" || cs.fontStyle === "oblique") mark += "i";
    if (cs.fontWeight === "bold" || Number(cs.fontWeight) >= 600) mark += "b";
    var deco = cs.textDecorationLine || cs.textDecoration || "";
    if (String(deco).indexOf("underline") >= 0) mark += "u";
    if (mark) copy.setAttribute("data-face", mark);
    var i;
    var liveKids = live.children;
    var copyKids = copy.children;
    for (i = 0; i < liveKids.length && i < copyKids.length; i++) stampFace(liveKids[i], copyKids[i]);
  }

  function paintFace(root) {
    root.querySelectorAll("[data-face]").forEach(function (el) {
      var face = el.getAttribute("data-face") || "";
      if (face.indexOf("i") >= 0) el.style.fontStyle = "italic";
      if (face.indexOf("b") >= 0) el.style.fontWeight = "700";
      if (face.indexOf("u") >= 0) el.style.textDecoration = "underline";
    });
  }

  function articleClone(node) {
    var clone = node.cloneNode(true);
    stampFace(node, clone);
    clone.querySelectorAll(".art-tools, .work-nav, .crumb, .sheet-nav-box, .page-toc, .card-tools, .bsp, .ue-btn, script, style").forEach(function (el) { el.remove(); });
    paintFace(clone);
    clone.querySelectorAll("[src]").forEach(function (el) {
      var src = el.getAttribute("src");
      if (!src || src.indexOf("data:") === 0 || src.indexOf("blob:") === 0) return;
      try { el.setAttribute("src", new URL(src, location.href).href); } catch (e) {}
    });
    return clone;
  }

  function articlePlain(el) {
    return (el.innerText || "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  }

  function mdEsc(text) {
    return String(text || "").replace(/([\\`*_{}\[\]|])/g, "\\$1");
  }

  function mdBits(node, parent) {
    if (!node) return "";
    if (node.nodeType === 3) return mdEsc(node.textContent);
    if (node.nodeType !== 1) return "";
    var tag = node.tagName;
    if (tag === "TABLE") return "\n\n" + tableMd(node) + "\n\n";
    if (tag === "IMG") return "\n\n![" + mdEsc(node.getAttribute("alt") || "") + "](" + (node.getAttribute("src") || "") + ")\n\n";
    if (tag === "BR") return "\n";
    var face = node.getAttribute("data-face") || "";
    var next = parent;
    var open = "";
    var close = "";
    if (face.indexOf("b") >= 0 && parent.indexOf("b") < 0) { open += "**"; close = "**" + close; next += "b"; }
    if (face.indexOf("i") >= 0 && parent.indexOf("i") < 0) { open += "*"; close = "*" + close; next += "i"; }
    var inner = "";
    Array.prototype.forEach.call(node.childNodes, function (child) { inner += mdBits(child, next); });
    if (!inner.trim()) return "";
    if (/^H[1-6]$/.test(tag)) return "\n\n" + new Array(Number(tag.charAt(1)) + 1).join("#") + " " + open + inner.trim() + close + "\n\n";
    if (tag === "LI") return "\n- " + open + inner.trim() + close;
    if (tag === "P" || tag === "DIV" || tag === "BLOCKQUOTE" || tag === "FIGCAPTION" || tag === "SECTION" || tag === "ARTICLE" || tag === "TD" || tag === "TH") {
      return "\n\n" + open + inner.trim() + close + "\n\n";
    }
    return open + inner + close;
  }

  function tableMd(table) {
    var rows = Array.prototype.slice.call(table.rows);
    if (!rows.length) return "";
    var lines = rows.map(function (row) {
      var cells = Array.prototype.map.call(row.cells, function (cell) {
        return mdBits(cell, "").replace(/\s+/g, " ").trim();
      });
      return "| " + cells.join(" | ") + " |";
    });
    var rule = [];
    var n;
    for (n = 0; n < rows[0].cells.length; n++) rule.push("---");
    lines.splice(1, 0, "| " + rule.join(" | ") + " |");
    return lines.join("\n");
  }

  function articleMd(root) {
    return mdBits(root, "").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() || articlePlain(root);
  }

  function docEsc(text) {
    return String(text || "").replace(/[&<>]/g, function (ch) {
      return ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : "&gt;";
    });
  }

  function articleHtml(name, clone) {
    var style = "body{font:16px/1.45 sans-serif;color:#111}table{border-collapse:collapse;margin:12px 0}td,th{border:1px solid #999;padding:4px 6px;vertical-align:top}img{max-width:100%}i,em{font-style:italic}b,strong{font-weight:700}.doc-app{min-height:1.4em;margin:0 0 18px;font-size:1.15rem}.doc-copy{margin-top:28px;font-size:.72rem;color:#666}";
    return "<!doctype html><html><head><meta charset=\"utf-8\"><title>" + docEsc(name) + "</title><style>" + style + "</style></head><body><p class=\"doc-app\">" + docEsc(APP_NAME) + "</p>" + clone.innerHTML + "<p class=\"doc-copy\"><small>" + docEsc(APP_COPY) + "</small></p></body></html>";
  }

  function saveBlob(name, blob) {
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(link.href); }, 1500);
  }

  function savePdf(name, html) {
    var frame = document.createElement("iframe");
    frame.setAttribute("title", name);
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:800px;height:1100px;border:0";
    document.body.appendChild(frame);
    var doc = frame.contentDocument;
    doc.open();
    doc.write(html);
    doc.close();
    frame.contentWindow.focus();
    frame.contentWindow.print();
    setTimeout(function () { frame.remove(); }, 1500);
  }

  function saveArticle(node) {
    var name = (node.querySelector(".title, h1, h2, h3") || {}).textContent;
    name = (name || pageName() || "artikel").trim();
    var clone = articleClone(node);
    var fmt = saveFmt();
    if (fmt === "txt") {
      saveBlob(articleFile(name, "txt"), new Blob([name + "\n\n" + articlePlain(clone)], { type: "text/plain;charset=utf-8" }));
      return;
    }
    if (fmt === "doc") {
      saveBlob(articleFile(name, "doc"), new Blob(["\ufeff", articleHtml(name, clone)], { type: "application/msword" }));
      return;
    }
    if (fmt === "pdf") {
      savePdf(name, articleHtml(name, clone));
      return;
    }
    var md = articleMd(clone);
    var head = "# " + name;
    if (md.indexOf(head) !== 0) md = head + "\n\n" + md;
    md = "<p class=\"doc-app\">" + APP_NAME + "</p>\n\n" + md + "\n\n<p class=\"doc-copy\"><small>" + APP_COPY + "</small></p>\n";
    saveBlob(articleFile(name, "md"), new Blob([md], { type: "text/markdown;charset=utf-8" }));
  }

  function mountArticles() {
    document.querySelectorAll(".sheet-nav-box").forEach(function (nav) {
      var parent = nav.parentElement;
      if (!parent) return;
      var head = parent.querySelector(".sheet-head");
      if (!head) return;
      // Под заголовком — видимая строка пояснения, затем меню разделов.
      var after = head;
      while (after.nextElementSibling && after.nextElementSibling !== nav && after.nextElementSibling.classList.contains("lead")) after = after.nextElementSibling;
      if (after.nextElementSibling !== nav) after.after(nav);
    });
    var roots = Array.prototype.slice.call(document.querySelectorAll("article.bg-card"));
    if (!roots.length) {
      var page = document.querySelector("main.sheet");
      if (!page && document.querySelector("main .bg-head")) page = document.querySelector("main");
      if (page) roots = [page];
    }
    document.querySelectorAll(".sheet-screen").forEach(function (node) {
      if (roots.indexOf(node) < 0) roots.push(node);
    });
    function favList() {
      try {
        var list = JSON.parse(localStorage.getItem("jasem-fav") || "[]");
        if (!Array.isArray(list)) return [];
        return list.filter(function (row) { return row && row.href && row.title; });
      } catch (e) { return []; }
    }
    function hrefOf(node) {
      if (node.classList.contains("bg-card") && node.id) return plain(location.pathname) + "#" + node.id;
      if (node.classList.contains("sheet-screen")) {
        var idEl = node.querySelector("[id]");
        return plain(location.pathname) + (idEl ? "#" + idEl.id : "");
      }
      return plain(location.pathname);
    }
    function titleOf(node) {
      var el = node.querySelector(".title, h1, h2, h3");
      if (!el) return pageName();
      return headLabel(el) || pageName();
    }
    function favPage(node) {
      if (node.classList.contains("sheet-screen")) {
        var head = document.querySelector("main h1");
        return head ? head.textContent.trim() : "";
      }
      if (node.classList.contains("bg-card")) {
        var head = document.querySelector("main h1");
        return head ? head.textContent.trim() : "";
      }
      var links = document.querySelectorAll(".crumb a");
      return links.length ? links[links.length - 1].textContent.trim() : "";
    }
    roots.forEach(function (node) {
      // data-no-tools: служебные страницы без «Скачать» и «Избранное».
      if (node.hasAttribute("data-no-tools")) return;
      var ownTools = node.classList.contains("sheet-screen") ? node.querySelector(".art-tools") : node.querySelector(":scope > .art-tools");
      if (ownTools) return;
      var anchor = node.classList.contains("sheet-screen")
        ? (node.querySelector(".card-head") || node.querySelector("h2, h3"))
        : (node.querySelector(".sheet-head") || (node.tagName === "MAIN" && node.querySelector("h1")) || node.querySelector(".title") || node.querySelector("h1"));
      if (!anchor) return;
      var href = hrefOf(node);
      var bar = document.createElement("div");
      bar.className = "art-tools";
      function tool(kind, label) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = kind === "down" ? "art-dl" : "art-fav";
        var mark = document.createElement("span");
        mark.className = "work-ico";
        mark.innerHTML = (window.__artIco && window.__artIco[kind]) || "";
        var text = document.createElement("span");
        text.textContent = label;
        btn.appendChild(mark);
        btn.appendChild(text);
        return btn;
      }
      var down = tool("down", tr("menu.download"));
      down.addEventListener("click", function () {
        popTool(down);
        saveArticle(node);
      });
      var star = tool("star", tr("menu.star"));
      function syncStar() {
        var on = favList().some(function (row) { return row.href === href; });
        star.setAttribute("aria-pressed", on ? "true" : "false");
      }
      star.setAttribute("data-fav", href);
      syncStar();
      star.addEventListener("click", function () {
        popTool(star);
        var list = favList().filter(function (row) { return row.href !== href; });
        if (star.getAttribute("aria-pressed") !== "true") list.unshift({ href: href, title: titleOf(node), page: favPage(node) });
        if (list.length > 80) list.length = 80;
        try { localStorage.setItem("jasem-fav", JSON.stringify(list)); } catch (e) {}
        var on = list.some(function (row) { return row.href === href; });
        document.querySelectorAll(".art-fav").forEach(function (btn) {
          if (btn.getAttribute("data-fav") === href) btn.setAttribute("aria-pressed", on ? "true" : "false");
        });
        if (window.__paintFav && document.querySelector(".work-fav") && !document.querySelector(".work-fav").hidden) window.__paintFav();
      });
      bar.appendChild(down);
      bar.appendChild(star);
      if (node.classList.contains("sheet-screen") && document.querySelector("main.sheet")) {
        bar.classList.add("mini");
        [down, star].forEach(function (btn) {
          var name = btn.lastChild.textContent;
          btn.title = name;
          btn.setAttribute("aria-label", name);
        });
        if (anchor.classList.contains("card-head")) { anchor.appendChild(bar); return; }
      }
      anchor.after(bar);
    });
  }

  // Название из структуры; английское стоит отдельным куском, чтобы в письме справа налево не рассыпалось.
  function named(key) {
    var text = STRUKTUR.label(key);
    if (key.indexOf("en:") !== 0) return document.createTextNode(text);
    var el = document.createElement("bdi");
    el.lang = "en"; el.dir = "ltr"; el.textContent = text;
    return el;
  }
  // «По теме»: ссылки на связанные листы других страниц (список в struktur.js).
  function mountSee() {
    if (document.querySelector(".see-also")) return;
    if (!window.STRUKTUR || !STRUKTUR.related) return;
    var main = document.querySelector("main");
    if (!main) return;
    var topics = STRUKTUR.related(location.pathname);
    if (!topics.length) return;
    var box = document.createElement("section");
    box.className = "see-also";
    box.id = "see";
    var head = document.createElement("h2");
    head.textContent = tr("see.h");
    box.appendChild(head);
    topics.forEach(function (topic) {
      var row = document.createElement("div");
      row.className = "see-row";
      var name = document.createElement("b");
      name.textContent = STRUKTUR.label(topic.t);
      row.appendChild(name);
      var list = document.createElement("nav");
      list.setAttribute("aria-label", STRUKTUR.label(topic.t));
      topic.links.forEach(function (item) {
        var link = document.createElement("a");
        link.href = item.href;
        if (item.k) {
          var up = document.createElement("small");
          up.textContent = STRUKTUR.label(item.k);
          link.appendChild(up);
        }
        link.appendChild(named(item.t));
        list.appendChild(link);
      });
      row.appendChild(list);
      box.appendChild(row);
    });
    main.appendChild(box);
    // Быстрый переход вниз, к этим ссылкам.
    var top = main.querySelector(".lead") || main.querySelector("h1");
    if (top) {
      var jump = document.createElement("p");
      jump.className = "see-jump";
      var go = document.createElement("a");
      go.href = "#see";
      go.textContent = tr("see.h") + " ↓";
      go.addEventListener("click", function (e) {
        e.preventDefault();
        box.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      jump.appendChild(go);
      top.after(jump);
    }
  }

  // Внизу страницы — те же разделы, что в прокручиваемом меню, списком: его не надо листать вбок.
  function mountNavList() {
    var nav = document.querySelector("main .sheet-nav-box:not(.split-nav) .sheet-nav, main > .sheet-nav, main .sheet > .sheet-nav");
    var main = document.querySelector("main");
    if (!nav || !main || main.querySelector(".page-toc")) return;
    var links = nav.querySelectorAll("a:not(.sheet-next)");
    if (links.length < 3) return;
    var box = document.createElement("nav");
    box.className = "page-toc";
    box.setAttribute("aria-label", tr("pr.nav"));
    var head = document.createElement("p");
    head.className = "page-toc-h";
    head.setAttribute("data-i18n", "pr.nav");
    head.textContent = tr("pr.nav");
    box.appendChild(head);
    var list = document.createElement("ol");
    links.forEach(function (a) {
      var item = document.createElement("li");
      var link = a.cloneNode(true);
      link.removeAttribute("aria-current");
      link.addEventListener("click", function (event) {
        var id = (link.getAttribute("href") || "").replace(/^#/, "");
        if (!id || !goScreen(id)) return;
        event.preventDefault();
        try { history.replaceState(null, "", "#" + id); } catch (err) {}
      });
      item.appendChild(link);
      list.appendChild(item);
    });
    box.appendChild(list);
    main.appendChild(box);
  }

  function mountFollow() {
    if (document.querySelector(".sheet-follow")) return;
    if (!window.STRUKTUR) return;
    var chain = STRUKTUR.chain();
    function bare(href) {
      var path = href.split("#")[0].replace(/\/index\.html$/, "");
      if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
      return path || "/";
    }
    var path = bare(plain(location.pathname));
    var full = path + location.hash;
    var at = -1;
    var pathAt = -1;
    chain.forEach(function (row, i) {
      var rowPath = bare(row[0]);
      var rowHash = row[0].indexOf("#") >= 0 ? "#" + row[0].split("#")[1] : "";
      if (rowPath + rowHash === full) at = i;
      if (!rowHash && rowPath === path) pathAt = i;
    });
    if (at < 0) at = pathAt;
    if (at < 0 || at >= chain.length - 1) return;
    var next = chain[at + 1];
    function label(link) { link.append(tr("view.next") + " · ", named(next[1])); }
    var nav = document.querySelector(".sheet-nav");
    if (nav && !nav.querySelector(".sheet-next")) {
      var jump = document.createElement("a");
      jump.className = "sheet-next";
      jump.href = next[0];
      label(jump);
      nav.appendChild(jump);
    }
    var main = document.querySelector("main");
    if (!main) return;
    var line = document.createElement("p");
    line.className = "sheet-follow";
    var link = document.createElement("a");
    link.href = next[0];
    label(link);
    line.appendChild(link);
    main.appendChild(line);
  }

  function apply() {
    watchLinks();
    applyText();
    trimCrumb();
    mountLooseScreens();
    applySplit();
    applyGloss();
    applyUe();
    applyPacks();
    applyLetters();
    applyPacksVisible();
    shell();
    mountArticles();
    mountNavList();
    mountSee();
    mountFollow();
    visits();
    markFound();
    watchCols();
    watchInfo();
    watchScreens();
    function show() {
      if (window.linkBegriffe) linkBegriffe(document.querySelector("main"));
      document.documentElement.classList.add("i18n-ready");
    }
    if (window.BEGRIFFE && window.linkBegriffe) { show(); return; }
    var tag = document.createElement("script");
    tag.src = "/js/begriffe.js?v=20261225h";
    tag.onload = show;
    tag.onerror = show;
    document.head.appendChild(tag);
  }

  function visits() {
    if (document.querySelector(".hitbar")) return;
    var bar = document.createElement("p");
    bar.className = "hitbar";
    bar.hidden = true;
    var foot = document.querySelector(".site-foot");
    if (foot) foot.appendChild(bar);
    else document.body.appendChild(bar);
    var pub = location.hostname === "jasem.tastevault.online";
    // Старый номер посетителя больше не нужен.
    try { localStorage.removeItem("jasem-hit"); } catch (err) {}
    var opt = { method: pub ? "POST" : "GET", headers: { "Content-Type": "application/json" }, credentials: "omit" };
    // Номер один на всех: без него сервер выдаёт каждому свой. omit не даёт сохранить куку.
    if (pub) opt.body = JSON.stringify({ id: "00000000" });
    fetch((pub ? "" : "https://jasem.tastevault.online") + "/api/hit", opt).then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (data) {
      if (!data || data.total == null) return;
      bar.textContent = tr("hit.line", { n: data.total, t: data.today });
      bar.hidden = false;
      fitScreenRow();
    }).catch(function () {});
  }

  // PAGE_READY: страница сама собирает содержимое и просит подождать его.
  function begin() {
    if (window.PAGE_READY) window.PAGE_READY.then(apply, apply);
    else apply();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", begin);
  else begin();
})();
