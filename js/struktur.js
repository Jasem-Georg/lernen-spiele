/*
 * Структура раздела «Язык». Единственное место, где она записана.
 * Отсюда строятся карточки, крошки, карта, «Дальше» и «Случайная статья».
 * Новый лист добавляется сюда одной записью внутрь своей темы.
 *
 * Группа: id, t (ключ названия), sub.
 * Лист:   h (адрес от /lernen/integration/), t (ключ названия), k (ключ надписи
 *         над названием) или de (немецкий термин вместо неё), d (ключ пояснения),
 *         lv (уровень; нет в немецкой программе — не ставить), sub (вложенные листы), parts (заголовки листа для карты),
 *         off (лист открывается по адресу, но в списках не стоит,
 *         act (тренажёр или схема: карточка повторяется в разделе «Тренажёры и схемы»),
 *         tab (на листе есть таблицы: они видны и в разделе «Таблицы»;
 *         вместо 1 можно дать ключ названия, если своё там непонятно).
 * Часть:  [якорь, ключ, вложенные части]; ключ с ":" впереди — немецкое слово как есть.
 * Порядок внутри темы: A1, потом A2, потом B1.
 */
(function () {
  var BASE = "/lernen/integration/";
  var HOME = "regeln/index.html";

  function idea(id, de, lv, sub, key) {
    return { h: "begriffe/index.html#" + id, t: key || "pos." + id, de: de, d: "lang.idea", lv: lv, sub: sub || [] };
  }

  var TREE = [
    { id: "g-laut", t: "lang.g.laut", sub: [
      { h: "regeln/alphabet.html", t: "rule.ab.t", k: "rule.ab.k", d: "rule.ab.d", lv: "a1",
        parts: [["#ab.main", "ab.main"], ["#ab.extra", "ab.extra"], ["#ab.spell", "ab.spell"]] }
    ] },
    { id: "g-wort", t: "bg.h", sub: [
      idea("nomen", "das Nomen", "a1"),
      idea("artikel", "der Artikel", "a1", [
        { h: "regeln/kasus.html", tab: 1, t: "rule.ks.t", k: "rule.ks.k", d: "rule.ks.d", lv: "a1",
          parts: [["#ks.der", "ks.der"], ["#ks.ein", "ks.ein"], ["#ks.kein", "ks.kein"], ["#ks.null", "ks.null"], ["#ks.noun", "ks.noun"]] }
      ]),
      { h: "regeln/pronomen.html", tab: 1, t: "rule.pr.t", de: "das Pronomen", d: "rule.pr.d", lv: "a1",
        parts: [["#pr.per", "pr.per"], ["#pr.pos", "pr.pos"], ["#pr.dem", "pr.dem", [["#pr.dem.cases", "pr.dem.cases"]]], ["#pr.other", "pr.other"]] },
      idea("adjektiv", "das Adjektiv", "a1", [
        { h: "regeln/vergleich.html", tab: 1, t: "rule.vg.t", k: "rule.vg.k", d: "rule.vg.d", lv: "a2",
          parts: [["#vg.forms", "vg.forms"], ["#vg.als", "vg.als"], ["#vg.wie", "vg.wie"], ["#vg.am", "vg.am"], ["#vg.err", "vg.err"]] }
      ]),
      idea("verb", "das Verb", "a1", [
        { h: "regeln/konjugation/index.html", t: "rule.kon.t", k: "rule.kon.k", d: "rule.kon.d", lv: "a1", sub: [
          { h: "regeln/konjugation/regeln.html", t: "vb.nav.rules", k: "rule.kon.t", d: "vb.card.rules", lv: "a1", off: true },
          { h: "regeln/konjugation/regelmaessig.html", t: "vb.reg.h", k: "rule.kon.t", d: "vb.card.reg", lv: "a1",
            parts: [["#vb.ex.reg", "vb.ex.reg"]] },
          { h: "regeln/konjugation/unregelmaessig.html", t: "vb.irr.h", k: "rule.kon.t", d: "vb.card.irr", lv: "a1",
            parts: [["#vb.ex.irr", "vb.ex.irr"]] },
          { h: "regeln/konjugation/schemen.html", t: "vb.rules", k: "rule.kon.t", d: "vb.card.sch", lv: "a1",
            parts: [["#sch-1", "sch1.n"], ["#sch-2", "sch2.n"], ["#sch-3", "sch3.n"], ["#sch-4", "sch4.n"], ["#sch-5", "sch5.n"], ["#sch-6", "sch6.n"], ["#sch-7", "sch7.n"], ["#sch-8", "sch8.n"]] },
          { h: "regeln/konjugation/tafeln.html", tab: "rule.kon.t", t: "vb.nav.sheet", k: "rule.kon.t", d: "vb.card.sheet", lv: "a1",
            parts: [["#vb.sheet.pres", "vb.sheet.pres"], ["#vb.sein", ":sein"], ["#vb.haben", ":haben"], ["#vb.sheet.mod", "vb.sheet.mod"]] },
          { h: "regeln/konjugation/lexikon.html", t: "vb.nav.dict", k: "rule.kon.t", d: "vb.card.dict", lv: "a1",
            parts: [["?rx=1", "vb.card.rx"]] }
        ] },
        { h: "regeln/modalverben.html", tab: 1, t: "rule.mv.t", k: "rule.mv.k", d: "rule.mv.d", lv: "a1",
          parts: [["#mv.mean", "mv.mean"], ["#mv.form", "mv.form"], ["#mv.sb", "mv.sb"], ["#mv.neg", "mv.neg"], ["#mv.pol", "mv.pol"], ["#mv.err", "mv.err"]] },
        { h: "regeln/imperativ.html", tab: 1, t: "rule.im.t", k: "rule.im.k", d: "rule.im.d", lv: "a1",
          parts: [["#im.du", "im.du"], ["#im.ihr", "im.ihr"], ["#im.sie", "im.sie"], ["#im.sep", "im.sep"], ["#im.sein", "im.sein"], ["#im.soft", "im.soft"], ["#im.err", "im.err"]] },
        { h: "trennbare/index.html", t: "int.tr.t", k: "lang.verb", d: "int.tr.d", lv: "a2",
          parts: [["#tr.short", "tr.short"], ["#tr.h1", "tr.h1"], ["#tr.h2", "tr.h2"], ["#tr.h3", "tr.h3"]] },
        { h: "perfekt/index.html", t: "int.pf.t", k: "lang.verb", d: "int.pf.d", lv: "a2",
          parts: [["#pf.short", "pf.short"], ["#pf.h1", "pf.h1"], ["#pf.h2", "pf.h2"], ["#pf.h3", "pf.h3"]] },
        { h: "regeln/konjunktiv.html", tab: 1, t: "rule.kj.t", k: "lang.verb", d: "rule.kj.d",
          parts: [["#kj.which", "kj.which"], ["#kj.form", "kj.form"], ["#kj.wish", "kj.wish"], ["#kj.ask", "kj.ask"], ["#kj.pos", "kj.pos"], ["#kj.err", "sz.err"]] },
        { h: "regeln/reflexiv.html", tab: 1, t: "rule.rx.t", k: "lang.verb", d: "rule.rx.d",
          parts: [["#rx.pron", "rx.pron"], ["#rx.prep", "rx.prep"], ["#rx.ask", "rx.ask"], ["#rx.pos", "rx.pos"], ["#rx.dat", "rx.dat"], ["#rx.err", "sz.err"]] }
      ], "lang.verb"),
      idea("adverb", "das Adverb", "a1", [
        { h: "regeln/zeit.html", tab: 1, t: "rule.zt.t", k: "rule.zt.k", d: "rule.zt.d", lv: "a1",
          parts: [["#zt.days", "zt.days"], ["#zt.rel", "zt.rel"], ["#zt.parts", "zt.parts"], ["#zt.freq", "zt.freq"]] }
      ]),
      { h: "regeln/praepositionen.html", tab: 1, t: "rule.pp.t", de: "die Präposition", d: "rule.pp.d", lv: "a1",
        parts: [["#pp.time", "pp.time"], ["#pp.place", "pp.place"], ["#pp.dat", "pp.dat"], ["#pp.acc", "pp.acc"], ["#pp.two", "pp.two"], ["#pp.con", "pp.con"]], sub: [
          { h: "regeln/raum-trainer.html", act: 1, t: "rm.h", k: "rule.pp.k", d: "rm.card", lv: "a1" }
        ] },
      idea("konjunktion", "die Konjunktion", "a2"),
      idea("numerale", "das Numerale", "a1", [
        { h: "regeln/zahlen.html", tab: 1, t: "rule.zl.t", k: "pos.numerale", d: "rule.zl.d", lv: "a1",
          parts: [["#zl.base", "zl.base"], ["#zl.build", "zl.build"], ["#zl.say", "zl.say"], ["#zl.read", "zl.read"], ["#zl.ord", "zl.ord"], ["#zl.big", "zl.big"]], sub: [
            { h: "regeln/zahlen-trainer.html", act: 1, t: "zl.tr.h", k: "rule.zl.k", d: "zl.tr.card", lv: "a1" },
            { h: "regeln/zahlen-schreiben.html", act: 1, t: "zw.h", k: "rule.zl.k", d: "zw.card", lv: "a1" }
          ] }
      ]),
      idea("interjektion", "die Interjektion", "a1")
    ] },
    { id: "g-satz", t: "lang.g.satz", sub: [
      { h: "regeln/wortstellung.html", tab: 1, t: "rule.ws.t", k: "rule.ws.k", d: "rule.ws.d", lv: "a1",
        parts: [["#ws.v2", "ws.v2"], ["#ws.kl", "ws.kl"], ["#ws.q", "ws.q"], ["#ws.n", "ws.n"], ["#ws.k", "ws.k"], ["#ws.err", "ws.err"]] },
      { h: "regeln/fragen.html", tab: 1, t: "rule.qw.t", k: "rule.qw.k", d: "rule.qw.d", lv: "a1",
        parts: [["#qw.w", "qw.w"], ["#qw.not", "qw.not"]] },
      { h: "regeln/folge.html", tab: 1, t: "rule.fo.t", k: "rule.fo.k", d: "rule.fo.d", lv: "b1",
        parts: [["#fo.so", "fo.so"], ["#fo.des", "fo.des"], ["#fo.cmp", "fo.cmp"], ["#fo.err", "fo.err"]] },
      { h: "regeln/satzzeichen.html", tab: 1, t: "sz.h", k: "rule.ws.k", d: "rule.sz.d",
        parts: [["#sz.names", "sz.names"], ["#sz.end", "sz.end"], ["#sz.yes", "sz.yes"], ["#sz.no", "sz.no"], ["#sz.inf", "sz.inf"], ["#sz.rede", "sz.rede"], ["#sz.num", "sz.num"], ["#sz.bind", "sz.bind"], ["#sz.brief", "sz.brief"], ["#sz.err", "sz.err"]] }
    ] }
  ];

  // Перекрёстные ссылки «По теме». Тема: ключ заголовка и список листов.
  // Лист: [адрес от /lernen/integration/, ключ названия, ключ надписи над ним].
  // Лист с якорем привязывает к теме и свою страницу; адрес с «?» — только ссылка.
  var TOPICS = [
    ["pp.time", [
      ["regeln/zeit.html", "rule.zt.t"], ["uhr/index.html", "int.uhr.t"], ["uhr/trainer.html", "uh.tr.h"],
      ["regeln/praepositionen.html#pp.time", "pp.time", "rule.pp.t"], ["regeln/zahlen.html", "rule.zl.t"]]],
    ["rule.zl.t", [
      ["regeln/zahlen.html", "rule.zl.t"], ["regeln/zahlen-trainer.html", "zl.tr.h"], ["regeln/zahlen-schreiben.html", "zw.h"],
      ["uhr/index.html", "int.uhr.t"], ["regeln/satzzeichen.html#sz.num", "sz.num", "sz.h"]]],
    ["ab.spell", [
      ["regeln/alphabet.html#ab.spell", "ab.spell", "rule.ab.t"], ["interview/index.html", "iv.h"]]],
    ["pp.two", [
      ["regeln/praepositionen.html", "rule.pp.t"], ["regeln/raum-trainer.html", "rm.h"], ["regeln/kasus.html", "rule.ks.t"],
      ["regeln/pronomen.html", "rule.pr.t"], ["regeln/reflexiv.html#rx.prep", "rx.prep", "rule.rx.t"]]],
    ["see.verb", [
      ["regeln/konjugation/index.html", "rule.kon.t"], ["regeln/konjugation/tafeln.html", "vb.nav.sheet", "rule.kon.t"],
      ["regeln/konjugation/lexikon.html", "vb.nav.dict"], ["regeln/modalverben.html", "rule.mv.t"], ["regeln/imperativ.html", "rule.im.t"],
      ["perfekt/index.html", "int.pf.t"], ["regeln/konjunktiv.html", "rule.kj.t"], ["regeln/reflexiv.html", "rule.rx.t"]]],
    ["rule.kon.t", [
      ["regeln/konjugation/index.html", "rule.kon.t"], ["regeln/konjugation/regelmaessig.html", "vb.reg.h"],
      ["regeln/konjugation/unregelmaessig.html", "vb.irr.h"], ["regeln/konjugation/schemen.html", "vb.rules"],
      ["regeln/konjugation/tafeln.html", "vb.nav.sheet", "rule.kon.t"], ["regeln/konjugation/lexikon.html", "vb.nav.dict"],
      ["perfekt/index.html", "int.pf.t"]]],
    ["see.satz", [
      ["regeln/wortstellung.html", "rule.ws.t"], ["trennbare/index.html", "int.tr.t"], ["regeln/modalverben.html#mv.sb", "mv.sb", "rule.mv.t"],
      ["perfekt/index.html", "int.pf.t"], ["regeln/folge.html", "rule.fo.t"], ["regeln/satzzeichen.html", "sz.h"]]],
    ["see.ask", [
      ["regeln/fragen.html", "rule.qw.t"], ["regeln/wortstellung.html#ws.q", "ws.q", "rule.ws.t"],
      ["interview/index.html", "iv.h"], ["rede/index.html#rd.ask", "rd.ask", "rd.h"]]],
    ["mv.pol", [
      ["regeln/konjunktiv.html#kj.ask", "kj.ask", "rule.kj.t"], ["regeln/modalverben.html#mv.pol", "mv.pol", "rule.mv.t"],
      ["regeln/imperativ.html#im.soft", "im.soft", "rule.im.t"], ["rede/index.html", "rd.h"], ["briefe/aufbau.html", "au.h"]]],
    ["let.h", [
      ["briefe/index.html", "let.h"], ["briefe/aufbau.html", "au.h"], ["briefe/umschlag.html", "um.h"],
      ["briefe/proben/index.html", "samples.h"], ["briefe/proben/b1.html", "samples.b1.h"], ["briefe/aufgaben/index.html", "tasks.h"],
      ["regeln/satzzeichen.html#sz.brief", "sz.brief", "sz.h"], ["lexikon/index.html?f=medien", "lx.f.medien", "lx.h"],
      ["lexikon/index.html?f=amt", "lx.f.amt", "lx.h"]]],
    ["lx.f.familie", [
      ["lexikon/familie.html", "vw.h"], ["lexikon/index.html?f=familie", "lx.f.familie", "lx.h"],
      ["regeln/pronomen.html#pr.pos", "pr.pos", "rule.pr.t"], ["interview/index.html", "iv.h"]]],
    ["rule.vg.t", [
      ["regeln/vergleich.html", "rule.vg.t"], ["lexikon/index.html?f=adjektive", "lx.f.adjektive", "lx.h"]]],
    ["rd.arzt", [
      ["rede/index.html#rd.arzt", "rd.arzt", "rd.h"], ["lexikon/index.html?f=arzt", "lx.f.arzt", "lx.h"],
      ["lexikon/index.html?f=krank", "lx.f.krank", "lx.h"], ["lexikon/index.html?f=koerper", "lx.f.koerper", "lx.h"]]],
    ["rd.shop", [
      ["rede/index.html#rd.shop", "rd.shop", "rd.h"], ["lexikon/index.html?f=einkauf", "lx.f.einkauf", "lx.h"],
      ["regeln/zahlen.html", "rule.zl.t"]]]
  ];

  // Темы, к которым относится страница, и ссылки из них на другие страницы.
  // Ссылка, что уже стоит в теме выше, второй раз не повторяется.
  function related(path) {
    var here = bare(path.replace(/^\/[a-z]{2}(?=\/lernen\/integration\/)/, ""));
    var seen = {};
    var out = [];
    TOPICS.forEach(function (topic) {
      var mine = topic[1].some(function (row) { return row[0].indexOf("?") < 0 && bare(BASE + row[0].split("#")[0]) === here; });
      if (!mine) return;
      var links = topic[1].filter(function (row) {
        if (bare(BASE + row[0].split(/[#?]/)[0]) === here && row[0].indexOf("?") < 0) return false;
        if (seen[row[0]]) return false;
        seen[row[0]] = 1;
        return true;
      }).map(function (row) { return { href: BASE + row[0], t: row[1], k: row[2] }; });
      if (links.length) out.push({ t: topic[0], links: links });
    });
    return out;
  }

  // Все листы подряд в порядке чтения: [адрес, ключ названия].
  function chain() {
    var out = [];
    (function walk(list) {
      list.forEach(function (node) {
        if (node.h && !node.off) out.push([BASE + node.h, node.t]);
        walk(node.sub || []);
      });
    })(TREE);
    return out;
  }

  // Листы с таблицами в порядке чтения. «Часы» стоят в курсе отдельным разделом.
  function tables() {
    var out = [];
    (function walk(list) {
      list.forEach(function (node) {
        if (node.tab) out.push({ href: BASE + node.h, t: node.tab === 1 ? node.t : node.tab, lv: node.lv });
        walk(node.sub || []);
      });
    })(TREE);
    out.push({ href: BASE + "uhr/index.html", t: "int.uhr.t", lv: "a1" });
    return out;
  }

  // Тренажёры и схемы: из «Языка» по отметке act, остальные разделы — списком здесь.
  function acts() {
    var out = [];
    (function walk(list) {
      list.forEach(function (node) {
        if (node.act) out.push(node);
        walk(node.sub || []);
      });
    })(TREE);
    return out.concat([
      { h: "uhr/trainer.html", t: "uh.tr.h", k: "uh.h", d: "uh.tr.card", lv: "a1" },
      { h: "lexikon/familie.html", t: "vw.h", k: "vw.k", d: "vw.card", lv: "a1" }
    ]);
  }

  function bare(path) {
    return path.replace(/index\.html$/, "").replace(/\/$/, "");
  }

  // Предки листа от темы до него самого. Группа в путь не входит.
  function trail(path) {
    // У /uk/… и других языков структура та же.
    var want = bare(path.replace(/^\/[a-z]{2}(?=\/lernen\/integration\/)/, ""));
    var found = null;
    (function walk(list, up) {
      list.forEach(function (node) {
        if (found) return;
        var line = node.h ? up.concat(node) : up;
        if (node.h && node.h.indexOf("#") < 0 && bare(BASE + node.h) === want) { found = line; return; }
        walk(node.sub || [], line);
      });
    })(TREE, []);
    return found;
  }

  function text(key) {
    return key.charAt(0) === ":" ? " lang=\"de\">" + key.slice(1) : " data-i18n=\"" + key + "\">";
  }

  function card(node) {
    return "<a class=\"card learn" + (node.de ? " is-idea" : "") + (node.lv ? " lv-" + node.lv : "") + "\" href=\"" + BASE + node.h + "\">" +
      "<span class=\"kicker\"" + (node.de ? " lang=\"de\">" + node.de : text(node.k)) + "</span>" +
      "<span class=\"title\"" + text(node.t) + "</span><span class=\"text\"" + text(node.d) + "</span></a>";
  }

  function cards(list) {
    return list.map(function (node) {
      if (node.off) return "";
      var sub = node.sub && node.sub.length ? cards(node.sub) : "";
      return sub ? "<div class=\"branch\">" + card(node) + "<div class=\"branch-next\"><nav class=\"cards\">" + sub + "</nav></div></div>" : card(node);
    }).join("");
  }

  function mapParts(href, list) {
    return (list || []).map(function (part) {
      var sub = mapParts(href, part[2]);
      return "<li><a href=\"" + BASE + href + part[0] + "\"" + text(part[1]) + "</a>" + (sub ? "<ul>" + sub + "</ul>" : "") + "</li>";
    }).join("");
  }

  function map(list) {
    return list.map(function (node) {
      if (node.off) return "";
      var sub = (node.h ? mapParts(node.h, node.parts) : "") + map(node.sub || []);
      return "<li><a href=\"" + BASE + (node.h || HOME + "#" + node.id) + "\"" + text(node.t) + "</a>" + (sub ? "<ul>" + sub + "</ul>" : "") + "</li>";
    }).join("");
  }

  function crumb() {
    var line = trail(location.pathname);
    var box = document.querySelector(".crumb");
    if (!line || !box) return;
    var rules = box.querySelector("[data-i18n=\"crumb.rules\"]");
    var last = box.lastElementChild;
    if (!rules || !last || rules === last) return;
    while (rules.nextSibling && rules.nextSibling !== last) box.removeChild(rules.nextSibling);
    var gap = "<span aria-hidden=\"true\">/</span>";
    last.insertAdjacentHTML("beforebegin", gap + line.slice(0, -1).map(function (node) {
      return "<a href=\"" + BASE + node.h + "\"" + text(node.t) + "</a>" + gap;
    }).join(""));
  }

  // Места на страницах: data-struktur="cards" — весь раздел, "map" — карта,
  // "sub" — листы, вложенные в открытую страницу.
  function fill() {
    document.querySelectorAll("[data-struktur]").forEach(function (box) {
      var kind = box.getAttribute("data-struktur");
      if (kind === "cards") {
        box.innerHTML = TREE.map(function (group) {
          return "<h2 id=\"" + group.id + "\"" + text(group.t) + "</h2><nav class=\"cards lang-pos\">" + cards(group.sub) + "</nav>";
        }).join("");
      } else if (kind === "acts") {
        box.innerHTML = acts().map(card).join("");
      } else if (kind === "map") {
        box.innerHTML = map(TREE);
      } else if (kind === "sub") {
        var line = trail(location.pathname);
        if (line) box.insertAdjacentHTML("afterbegin", cards(line[line.length - 1].sub || []));
      }
    });
    crumb();
  }

  window.STRUKTUR = { tree: TREE, chain: chain, trail: trail, tables: tables, related: related };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();
})();
