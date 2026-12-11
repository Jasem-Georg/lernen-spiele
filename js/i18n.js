(function () {
  var CODES = ["uk", "ru", "de", "ar", "sy", "ku"];
  function rtl(lang) { return lang === "ar" || lang === "sy" || lang === "ku"; }
  var look = document.createElement("style");
  look.textContent = [
    "body{min-height:100dvh;display:flex;flex-direction:column}body>main{min-width:0;width:100%}.vb-scroll{overflow:auto;max-width:100%}",
    ".vb-table{border-collapse:separate;border-spacing:0}.vb-table thead th{position:sticky;top:0;z-index:2;background:var(--card,#221f1b)}.vb-table tbody th,.vb-table thead th:first-child{position:sticky;inset-inline-start:0;z-index:1;padding-inline-start:4px;background:var(--card,#221f1b);box-shadow:2px 0 0 var(--card,#221f1b)}.vb-table th+td{padding-inline-start:6px}.vb-table thead th:first-child{z-index:3}",
    ".site-tail{margin-top:auto}",
    ".topbar{position:sticky;top:0;z-index:40;display:flex;align-items:center;gap:8px;padding:8px 10px;background:rgba(20,18,16,.94);border-bottom:1px solid var(--line,#3c362f)}",
    ".menu-btn{flex:none;width:44px;height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0;border:1px solid var(--line,#3c362f);border-radius:10px;background:transparent;color:var(--ink,#f4efe6);cursor:pointer}",
    ".menu-btn i{display:block;width:18px;height:2px;border-radius:1px;background:currentColor}",
    "@media (min-width:550px){.menu-btn{display:none}}",
    ".top-find{position:relative;flex:1 1 auto;min-width:0}",
    "@media (min-width:550px){.topbar{justify-content:flex-end}.top-find{flex:0 1 22rem}}",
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
    ".top-set{position:absolute;top:calc(100% + 6px);inset-inline-start:0;z-index:6;min-width:12.5rem;margin:0;padding:6px 10px;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".top-set label{display:flex;align-items:center;gap:8px;padding:6px 2px;cursor:pointer}",
    ".top-hist{display:block;width:100%;padding:8px 10px;font:inherit;font-size:.95rem;text-align:start;color:var(--ink,#f4efe6);background:transparent;border:0;border-radius:8px;cursor:pointer}",
    ".top-hits a.on,.top-hist:hover,.top-hist.on{background:rgba(126,176,230,.12)}",
    ".top-hits .top-lab{display:block;padding:4px 10px 2px;color:var(--muted,#b7aea3);font-size:.72rem;letter-spacing:.04em;text-transform:uppercase}",
    ".top-q:focus-visible,.top-gear:focus-visible,.top-x:focus-visible,.top-hist:focus-visible,.menu-btn:focus-visible,.langpick-btn:focus-visible,.langpick-list button:focus-visible,.nav-row a:focus-visible,.nav-go:focus-visible,.nav-back:focus-visible,.nav-x:focus-visible{outline:2px solid var(--link,#9ec5ef);outline-offset:2px}",
    ".top-hits{position:absolute;top:calc(100% + 6px);inset-inline:0;z-index:5;max-height:min(70vh,26rem);overflow:auto;margin:0;padding:6px;list-style:none;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".top-hits a{display:block;padding:8px 10px;border-radius:8px;text-decoration:none}",
    ".top-hits a:hover{background:rgba(126,176,230,.12)}",
    ".top-hits small{display:block;color:var(--muted,#b7aea3);font-size:.78rem}",
    ".top-hits .top-more{display:block;margin-top:4px;padding:8px 10px;color:var(--link,#9ec5ef);text-align:center;text-decoration:none}",
    ".langpick{position:relative;flex:none}",
    ".langpick-btn{min-width:44px;height:44px;padding:0 10px;font:inherit;font-size:.82rem;letter-spacing:.06em;color:var(--ink,#f4efe6);background:transparent;border:1px solid var(--line,#3c362f);border-radius:10px;cursor:pointer}",
    ".langpick-btn[aria-expanded=true]{border-color:var(--link,#9ec5ef);background:rgba(126,176,230,.16)}",
    ".langpick-list{position:absolute;top:calc(100% + 6px);inset-inline-end:0;z-index:6;min-width:4.6rem;margin:0;padding:4px;list-style:none;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    ".langpick-list button{display:block;width:100%;padding:8px 10px;font:inherit;font-size:.95rem;letter-spacing:.06em;color:var(--ink,#f4efe6);background:transparent;border:0;border-radius:8px;cursor:pointer}",
    ".langpick-list button[aria-selected=true]{background:rgba(126,176,230,.16)}",
    ".langpick-list button:hover{background:rgba(126,176,230,.12)}",
    ".nav-drawer:not([hidden]){display:flex}html[dir=rtl] .nav-drawer:not([hidden]){justify-content:flex-end}.nav-drawer{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.45)}",
    ".nav-sheet{width:min(100%,22rem);height:100%;display:flex;flex-direction:column;background:var(--bg,#141210);box-shadow:0 10px 28px rgba(0,0,0,.28)}",
    "@media (max-width:549px){.nav-sheet{width:100%}}",
    ".nav-head{display:flex;align-items:center;gap:8px;min-height:52px;padding:8px 10px;border-bottom:1px solid var(--line,#3c362f)}",
    ".nav-title{flex:1 1 auto;font-family:var(--serif,Georgia,serif);font-size:1.15rem}",
    ".nav-back,.nav-x{flex:none;min-height:40px;padding:6px 10px;font:inherit;color:var(--ink,#f4efe6);background:transparent;border:1px solid var(--line,#3c362f);border-radius:10px;cursor:pointer}",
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
    ".site-status{margin:0;padding:10px 14px;text-align:center;font-size:.78rem;color:var(--muted,#b7aea3);border-top:1px solid var(--line,#3c362f)}",
    ".vb-grid{display:flex;flex-wrap:wrap;align-items:flex-start;gap:12px}",
    ".vb-card{flex:1 1 100%;width:auto;max-width:100%;min-width:0;overflow-x:auto}",
    ".vb-schemes{grid-template-columns:minmax(0,1fr)}",
    ".stack-cards{display:flex;flex-direction:column;align-items:stretch;gap:12px}",
    ".stack-card{min-width:0;max-width:100%;overflow-x:auto;background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-top:4px solid var(--stripe,#7eb0e6);border-radius:14px;padding:10px 12px 14px}",
    ".stack-card>h2{margin:0 0 8px}",
    ".stack-card .vb-scroll{margin-bottom:0}",
    ".crumb{display:none}",
    "@media (max-width:549px){.wrap{padding-left:8px;padding-right:8px}}",
    "@media (min-width:550px){.crumb{display:flex}}",
    "@media (min-width:550px){.vb-card{flex:0 0 auto;width:max-content;overflow-x:visible}.vb-schemes{grid-template-columns:repeat(auto-fill,minmax(17rem,1fr))}.stack-cards{align-items:flex-start}.stack-card{width:max-content}}",
    "html[dir=rtl] .de,html[dir=rtl] .formula,html[dir=rtl] [lang=de]{direction:ltr;text-align:start}",
    "html[dir=rtl] .crumb{flex-direction:row-reverse}",
    "html[lang=de] .ex{grid-template-columns:1fr}",
    "html.nav-open{overflow:hidden}"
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
    if (lang === "de" || lang === "ar" || lang === "sy" || lang === "ku") index = n === 1 ? 0 : 1;
    else if (n % 10 === 1 && n % 100 !== 11) index = 0;
    else if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) index = 1;
    return forms[Math.min(index, forms.length - 1)];
  };

  function applyText() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = pack()[key];
      if (value == null) value = ruPack()[key];
      if (value == null) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
      else el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-value]").forEach(function (el) {
      el.value = tr(el.getAttribute("data-i18n-value"));
    });
    var title = document.querySelector("title[data-i18n]");
    if (title) document.title = title.textContent;
  }

  function applyGloss() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".gloss[data-g]").forEach(function (el) {
      var row = (window.GLOSS && GLOSS[el.getAttribute("data-g")]) || {};
      if (lang === "de") {
        el.hidden = true;
        return;
      }
      el.hidden = false;
      el.textContent = row[lang] || row.ru || el.textContent;
      el.lang = lang;
      el.dir = rtl(lang) ? "rtl" : "ltr";
    });
  }

  function applyPacks() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".ru[id]").forEach(function (el) {
      if (!el.dataset.ruHtml) el.dataset.ruHtml = el.innerHTML;
      var row = (window.PACKS && PACKS[el.id]) || {};
      if (lang === "uk" || lang === "ar" || lang === "sy" || lang === "ku") {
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
    document.querySelectorAll(".langpack").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== document.documentElement.lang;
    });
  }

  function codeLabel(code) {
    return code === "uk" ? "UA" : code.toUpperCase();
  }

  function chooseLang(code) {
    try { localStorage.setItem("jasem-lang", code); } catch (err) {}
    location.reload();
  }

  function herePath() {
    var path = location.pathname.replace(/\/index\.html$/, "/");
    if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
    return path || "/";
  }

  function pathOf(href) {
    if (!href || href.charAt(0) === "#") return "";
    try {
      var url = new URL(href, location.origin);
      if (url.origin !== location.origin) return "";
      var path = url.pathname.replace(/\/index\.html$/, "/");
      if (path.length > 1 && path.charAt(path.length - 1) === "/") path = path.slice(0, -1);
      return path || "/";
    } catch (err) {
      return "";
    }
  }

  function leaf(key, href, extra) {
    var node = { key: key, href: href };
    if (extra) Object.keys(extra).forEach(function (name) { node[name] = extra[name]; });
    return node;
  }

  function branch(key, href, kids, extra) {
    var node = { key: key, href: href, kids: kids };
    if (extra) Object.keys(extra).forEach(function (name) { node[name] = extra[name]; });
    return node;
  }

  function menuTree() {
    var rules = [
      branch("rule.kon.t", "/lernen/integration/regeln/konjugation/index.html", [
        leaf("vb.nav.rules", "/lernen/integration/regeln/konjugation/regeln.html"),
        leaf("vb.nav.sheet", "/lernen/integration/regeln/konjugation/tafeln.html"),
        leaf("vb.nav.dict", "/lernen/integration/regeln/konjugation/lexikon.html")
      ]),
      leaf("rule.ks.t", "/lernen/integration/regeln/kasus.html"),
      leaf("rule.pr.t", "/lernen/integration/regeln/pronomen.html"),
      leaf("rule.qw.t", "/lernen/integration/regeln/fragen.html"),
      leaf("rule.pp.t", "/lernen/integration/regeln/praepositionen.html"),
      leaf("rule.zt.t", "/lernen/integration/regeln/zeit.html"),
      leaf("int.pf.t", "/lernen/integration/perfekt/index.html"),
      leaf("int.tr.t", "/lernen/integration/trennbare/index.html")
    ];
    var course = [
      branch("int.rule.t", "/lernen/integration/regeln/index.html", rules),
      leaf("int.lex.t", "/lernen/integration/lexikon/index.html"),
      branch("int.let.t", "/lernen/integration/briefe/index.html", [
        leaf("let.samples.t", "/lernen/integration/briefe/proben/index.html"),
        leaf("let.tasks.t", "/lernen/integration/briefe/aufgaben/index.html")
      ]),
      leaf("int.iv.t", "/lernen/integration/interview/index.html"),
      leaf("int.rede.t", "/lernen/integration/rede/index.html"),
      leaf("int.pf.t", "/lernen/integration/perfekt/index.html"),
      leaf("int.tr.t", "/lernen/integration/trennbare/index.html")
    ];
    var learn = [
      branch("learn.gs.t", "/lernen/grundschule/index.html", [
        leaf("gs.t", "https://learningapps.org/watch?v=pedehepit26", { blank: true })
      ]),
      branch("learn.gym.t", "/lernen/gymnasium/index.html", [
        leaf("gym.math.t", "/lernen/gymnasium/mathe/index.html"),
        leaf("gym.div.t", "/lernen/gymnasium/teilbarkeit.html")
      ]),
      branch("learn.int.t", "/lernen/integration/index.html", course, { lit: true })
    ];
    var root = [
      leaf("crumb.home", "/"),
      branch("crumb.learn", "/lernen/index.html", learn),
      branch("crumb.game", "/spiele/index.html", [
        leaf("sp.t", "/bulls_cows_strategic.html", { blank: true })
      ])
    ];
    if (location.hostname !== "jasem.tastevault.online") {
      root.push(leaf("portal.refs.t", "/spravochniki/index.html"));
      root.push(branch("portal.cook.t", "/kulinaria/index.html", [
        { title: "Специи", href: "/Специи.htm" },
        { title: "Коктейли", href: "https://coctails.tastevault.online/", blank: true },
        { title: "Коктейли дома", href: "http://192.168.1.21:5176/", blank: true }
      ]));
      root.push(leaf("portal.watch.t", "/monitoring/monitor.html", { blank: true }));
    }
    return root;
  }

  function labelOf(node) {
    return node.title || tr(node.key);
  }

  function shell() {
    if (document.querySelector(".topbar")) return;
    var bar = document.createElement("header");
    bar.className = "topbar";
    var menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "menu-btn";
    menuBtn.setAttribute("aria-label", tr("menu"));
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.innerHTML = "<i></i><i></i><i></i>";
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
    CODES.forEach(function (code) {
      var item = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = codeLabel(code);
      btn.title = tr("lang." + code);
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", document.documentElement.lang === code ? "true" : "false");
      btn.addEventListener("click", function () { chooseLang(code); });
      item.appendChild(btn);
      list.appendChild(item);
    });
    pick.appendChild(pickBtn);
    pick.appendChild(list);
    bar.appendChild(menuBtn);
    bar.appendChild(form);
    bar.appendChild(pick);
    document.body.insertBefore(bar, document.body.firstChild);

    var drawer = document.createElement("div");
    drawer.className = "nav-drawer";
    drawer.hidden = true;
    var sheet = document.createElement("div");
    sheet.className = "nav-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    sheet.setAttribute("aria-label", tr("menu"));
    var head = document.createElement("div");
    head.className = "nav-head";
    var back = document.createElement("button");
    back.type = "button";
    back.className = "nav-back";
    back.textContent = "←";
    back.setAttribute("aria-label", tr("menu.back"));
    var title = document.createElement("div");
    title.className = "nav-title";
    var close = document.createElement("button");
    close.type = "button";
    close.className = "nav-x";
    close.textContent = "×";
    close.setAttribute("aria-label", tr("menu.close"));
    head.appendChild(back);
    head.appendChild(title);
    head.appendChild(close);
    var navList = document.createElement("div");
    navList.className = "nav-list";
    sheet.appendChild(head);
    sheet.appendChild(navList);
    drawer.appendChild(sheet);
    document.body.appendChild(drawer);

    var stack = [];
    function paint() {
      var frame = stack[stack.length - 1];
      title.textContent = frame.title;
      back.hidden = stack.length < 2;
      navList.innerHTML = "";
      var here = herePath();
      frame.nodes.forEach(function (node) {
        var row = document.createElement("div");
        row.className = node.lit ? "nav-row lit" : "nav-row";
        var link = document.createElement("a");
        link.href = node.href;
        link.textContent = labelOf(node);
        if (node.blank) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        if (pathOf(node.href) && pathOf(node.href) === here) link.setAttribute("aria-current", "page");
        row.appendChild(link);
        if (node.kids && node.kids.length) {
          var go = document.createElement("button");
          go.type = "button";
          go.className = "nav-go";
          go.setAttribute("aria-label", tr("menu.open") + ": " + link.textContent);
          go.addEventListener("click", function () {
            stack.push({ title: link.textContent, nodes: node.kids });
            paint();
          });
          row.appendChild(go);
        }
        navList.appendChild(row);
      });
      var current = navList.querySelector("[aria-current=page]");
      if (current) current.scrollIntoView({ block: "nearest" });
    }
    function menuFrames() {
      var here = herePath();
      var root = menuTree();
      var best = null;
      function walk(nodes, chain) {
        nodes.forEach(function (node) {
          var path = pathOf(node.href);
          var next = chain.concat([node]);
          var exact = !!(path && path === here);
          var under = !!(path && path !== "/" && here.indexOf(path + "/") === 0);
          if (exact || under) {
            if (!best || next.length > best.chain.length || (next.length === best.chain.length && exact && !best.exact)) {
              best = { chain: next, exact: exact };
            }
          }
          if (node.kids && node.kids.length) walk(node.kids, next);
        });
      }
      walk(root, []);
      var frames = [{ title: tr("menu"), nodes: root }];
      if (!best) return frames;
      var chain = best.chain;
      var last = chain[chain.length - 1];
      var into = !best.exact && last.kids && last.kids.length;
      var stop = into ? chain.length : chain.length - 1;
      for (var i = 0; i < stop; i++) {
        if (chain[i].kids && chain[i].kids.length) frames.push({ title: labelOf(chain[i]), nodes: chain[i].kids });
      }
      return frames;
    }
    function openNav() {
      list.hidden = true;
      pickBtn.setAttribute("aria-expanded", "false");
      hits.hidden = true;
      closeSet();
      stack = menuFrames();
      paint();
      drawer.hidden = false;
      menuBtn.setAttribute("aria-expanded", "true");
      document.documentElement.classList.add("nav-open");
      back.hidden ? close.focus() : back.focus();
    }
    function closeNav() {
      drawer.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      document.documentElement.classList.remove("nav-open");
    }
    menuBtn.addEventListener("click", function () {
      if (drawer.hidden) openNav();
      else closeNav();
    });
    back.addEventListener("click", function () {
      if (stack.length < 2) return;
      stack.pop();
      paint();
    });
    close.addEventListener("click", closeNav);
    drawer.addEventListener("click", function (event) {
      if (event.target === drawer) closeNav();
    });
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 550px)").matches) closeNav();
    });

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
        (file === "suche.js" && window.SUCHE);
    }
    function loadOne(file) {
      if (knownFile(file) || document.querySelector('script[src*="/js/' + file + '"]')) return Promise.resolve();
      return new Promise(function (ok) {
        var tag = document.createElement("script");
        tag.src = "/js/" + file + "?v=20261212a";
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
        return Promise.all(["lex.js", "rede.js", "verben.js", "karten.js", "dialekt.js", "suche.js"].map(loadOne));
      });
      return searchWait;
    }
    function esc(text) {
      return String(text || "").replace(/[&<>"']/g, function (ch) {
        return ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : ch === "\"" ? "&quot;" : "&#39;";
      });
    }
    function foldQ(text) {
      return String(text || "").toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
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
      var opt = { de: true, tr: true };
      try {
        var saved = JSON.parse(localStorage.getItem("jasem-find-opt") || "");
        if (saved && saved.de === false) opt.de = false;
        if (saved && saved.tr === false) opt.tr = false;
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
        if (!found.length) html += "<small>" + esc(tr("su.empty")) + "</small>";
        else {
          html += found.slice(0, 8).map(function (hit) {
            var note = hit.page ? "<small>" + esc(hit.page) + "</small>" : "";
            var snip = hit.snippet ? "<small>" + esc(hit.snippet) + "</small>" : "";
            return "<a class=\"top-pick\" href=\"" + esc(hit.href) + "\">" + esc(hit.title) + note + snip + "</a>";
          }).join("");
          html += "<a class=\"top-more\" href=\"/lernen/integration/index.html?q=" + encodeURIComponent(raw) + "\">" + esc(tr("su.n", { n: found.length })) + "</a>";
        }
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
    ["de", "tr"].forEach(function (key) {
      var label = document.createElement("label");
      var box = document.createElement("input");
      box.type = "checkbox";
      box.checked = findOpt()[key] !== false;
      var span = document.createElement("span");
      span.textContent = tr(key === "de" ? "su.de" : "su.tr");
      label.appendChild(box);
      label.appendChild(span);
      set.appendChild(label);
      box.addEventListener("change", function () {
        var opt = findOpt();
        opt[key] = box.checked;
        try { localStorage.setItem("jasem-find-opt", JSON.stringify(opt)); } catch (e) {}
        if (input.value.trim()) runSearch();
      });
    });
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
        location.href = found[0] ? found[0].href : "/lernen/integration/index.html?q=" + encodeURIComponent(raw);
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
      if (!pick.contains(event.target)) closeLang();
      if (!form.contains(event.target)) {
        hits.hidden = true;
        closeSet();
      }
    });

    var tail = document.createElement("div");
    tail.className = "site-tail";
    var foot = document.createElement("footer");
    foot.className = "site-foot";
    var status = document.createElement("p");
    status.className = "site-status";
    status.textContent = "© 2026 Jasem & Co. All rights reserved";
    tail.appendChild(foot);
    tail.appendChild(status);
    document.body.appendChild(tail);
  }

  function markFound() {
    var raw = location.hash.slice(1);
    if (!raw) return;
    var id = raw;
    try { id = decodeURIComponent(raw); } catch (err) {}
    var el = document.getElementById(id);
    if (!el || el.closest(".found")) return;
    if (el.matches("article, .vb-rule, .ex, .letter")) {
      el.classList.add("found");
      el.scrollIntoView({ block: "start" });
      return;
    }
    if (!/^H[1-6]$/.test(el.tagName)) {
      el.classList.add("found");
      el.scrollIntoView({ block: "start" });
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
    return herePath() + "|" + nameOf(table);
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
      var w = Math.max(48, Math.round(widths[i] || 48));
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

  function watchCols() {
    document.querySelectorAll(".vb-table").forEach(sizeCols);
    if (document.body.getAttribute("data-cols-watch")) return;
    document.body.setAttribute("data-cols-watch", "1");
    new MutationObserver(function () {
      document.querySelectorAll(".vb-table:not([data-cols])").forEach(sizeCols);
    }).observe(document.body, { childList: true, subtree: true });
  }

  function apply() {
    applyText();
    applyGloss();
    applyPacks();
    applyLetters();
    applyPacksVisible();
    shell();
    visits();
    markFound();
    watchCols();
    document.documentElement.classList.add("i18n-ready");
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
    var id = "";
    if (pub) {
      try { id = localStorage.getItem("jasem-hit") || ""; } catch (err) {}
    }
    var opt = { method: pub ? "POST" : "GET", headers: { "Content-Type": "application/json" }, credentials: "same-origin" };
    if (opt.method === "POST") opt.body = JSON.stringify({ id: id });
    fetch((pub ? "" : "https://jasem.tastevault.online") + "/api/hit", opt).then(function (res) {
      return res.ok ? res.json() : null;
    }).then(function (data) {
      if (!data || data.total == null) return;
      if (pub && data.id) {
        try { localStorage.setItem("jasem-hit", data.id); } catch (err) {}
      }
      bar.textContent = tr("hit.line", { n: data.total, u: data.unique, t: data.today });
      bar.hidden = false;
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
