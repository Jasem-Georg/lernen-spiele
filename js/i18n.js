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
    ".top-q{width:100%;font:inherit;font-size:.95rem;color:var(--ink,#f4efe6);background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:10px;padding:8px 12px}",
    ".top-q:focus-visible,.menu-btn:focus-visible,.langpick-btn:focus-visible,.langpick-list button:focus-visible,.nav-row a:focus-visible,.nav-go:focus-visible,.nav-back:focus-visible,.nav-x:focus-visible{outline:2px solid var(--link,#9ec5ef);outline-offset:2px}",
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
    var input = document.createElement("input");
    input.className = "top-q";
    input.type = "search";
    input.autocomplete = "off";
    input.enterKeyHint = "search";
    input.placeholder = tr("find");
    input.setAttribute("aria-label", tr("find"));
    var hits = document.createElement("div");
    hits.className = "top-hits";
    hits.hidden = true;
    form.appendChild(input);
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
    function loadSearch() {
      if (window.SUCHE) return Promise.resolve();
      if (searchWait) return searchWait;
      var files = ["gloss.js", "lex.js", "rede.js", "verben.js", "karten.js", "suche.js"];
      searchWait = Promise.all(files.map(function (file) {
        var known = (file === "gloss.js" && window.GLOSS) || (file === "lex.js" && window.LEX) || (file === "rede.js" && window.REDE) || (file === "verben.js" && window.VERBEN) || (file === "karten.js" && window.KARTEN) || (file === "suche.js" && window.SUCHE);
        if (known || document.querySelector('script[src*="/js/' + file + '"]')) return Promise.resolve();
        return new Promise(function (ok) {
          var tag = document.createElement("script");
          tag.src = "/js/" + file + "?v=20261211b";
          tag.onload = function () { ok(); };
          tag.onerror = function () { ok(); };
          document.head.appendChild(tag);
        });
      }));
      return searchWait;
    }
    function esc(text) {
      return String(text || "").replace(/[&<>]/g, function (ch) {
        return ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : "&gt;";
      });
    }
    function drawHits(raw) {
      var found = (window.SUCHE && SUCHE.search(raw)) || [];
      if (!found.length) {
        hits.hidden = false;
        hits.innerHTML = "<small>" + esc(tr("su.empty")) + "</small>";
        return;
      }
      var html = found.slice(0, 8).map(function (hit) {
        var note = hit.page ? "<small>" + esc(hit.page) + "</small>" : "";
        return "<a href=\"" + esc(hit.href) + "\">" + esc(hit.title) + note + "</a>";
      }).join("");
      html += "<a class=\"top-more\" href=\"/lernen/integration/index.html?q=" + encodeURIComponent(raw) + "\">" + esc(tr("su.n", { n: found.length })) + "</a>";
      hits.innerHTML = html;
      hits.hidden = false;
    }
    function runSearch() {
      var raw = input.value.trim();
      if (!raw) {
        hits.hidden = true;
        hits.innerHTML = "";
        return;
      }
      loadSearch().then(function () {
        if (input.value.trim() !== raw) return;
        drawHits(raw);
      });
    }
    input.addEventListener("input", function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(runSearch, 160);
    });
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var raw = input.value.trim();
      if (!raw) return;
      loadSearch().then(function () {
        var found = (window.SUCHE && SUCHE.search(raw)) || [];
        location.href = found[0] ? found[0].href : "/lernen/integration/index.html?q=" + encodeURIComponent(raw);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      closeLang();
      closeNav();
      hits.hidden = true;
    });
    document.addEventListener("pointerdown", function (event) {
      if (!pick.contains(event.target)) closeLang();
      if (!form.contains(event.target)) hits.hidden = true;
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

  function apply() {
    applyText();
    applyGloss();
    applyPacks();
    applyLetters();
    applyPacksVisible();
    shell();
    visits();
    markFound();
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
