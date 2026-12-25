(function (root) {
  var LANGS = ["ru", "uk", "de", "ar", "sy", "ku", "tr", "en"];
  var SKIP = { der: 1, die: 1, das: 1, ein: 1, eine: 1, und: 1, oder: 1 };
  var STOP = {
    der: 1, die: 1, das: 1, den: 1, dem: 1, des: 1, ein: 1, eine: 1, einen: 1, einem: 1, einer: 1,
    und: 1, oder: 1, aber: 1, ich: 1, du: 1, sie: 1, wir: 1, ihr: 1, nicht: 1, mit: 1, von: 1,
    zum: 1, zur: 1, auf: 1, fur: 1, ist: 1, sind: 1, hat: 1, haben: 1, bin: 1, sein: 1, wird: 1,
    werden: 1, auch: 1, noch: 1, man: 1, aus: 1, bei: 1, nach: 1, vor: 1, uber: 1, unter: 1,
    ohne: 1, gegen: 1, durch: 1, kein: 1, keine: 1, einen: 1, sich: 1, dass: 1, wie: 1, was: 1
  };
  // Разделы сайта берутся из js/struktur.js. Свой раздел — он сам и всё, что ниже; остальное чужое.
  // Код "eng" у строк — английский текст как предмет, "en" — перевод на английский.
  var ENG = "/lernen/englisch/";
  var ALL = "/karte.html";
  function scopeOf(path) { return root.STRUKTUR ? STRUKTUR.scope(path) : "/"; }
  function here() { try { return scopeOf(location.pathname); } catch (e) { return "/"; } }
  var cards = null;
  var edges = null;

  function lang() {
    try {
      var l = document.documentElement.lang;
      if (LANGS.indexOf(l) >= 0) return l;
    } catch (e) {}
    return "ru";
  }

  function packText(key) {
    var ui = root.UI || {};
    var pack = ui[lang()] || {};
    if (pack[key] != null) return strip(pack[key]);
    if (ui.ru && ui.ru[key] != null) return strip(ui.ru[key]);
    return "";
  }

  function allPacks(key) {
    var ui = root.UI || {};
    var out = [];
    LANGS.forEach(function (code) {
      var pack = ui[code];
      if (pack && pack[key] != null) out.push({ text: strip(pack[key]), lang: code, role: "body" });
    });
    return out;
  }

  function glossLines(id) {
    var row = (root.GLOSS && GLOSS[id]) || {};
    var out = [];
    LANGS.forEach(function (code) {
      if (code === "de" || !row[code]) return;
      out.push({ text: String(row[code]), lang: code, role: "body" });
    });
    return out;
  }

  function strip(s) {
    return String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  }

  function fold(s) {
    return String(s || "").toLowerCase()
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/\u0307/g, "").replace(/ё/g, "е")
      // Арабское письмо: без огласовок, один алеф, одна йа и один каф — как набирают на телефоне.
      .replace(/[\u0640\u064b-\u065f\u0670]/g, "").replace(/[أإآٱ]/g, "ا").replace(/[ىي]/g, "ی").replace(/ك/g, "ک").replace(/ة/g, "ه");
  }

  // Арабский артикль ال не мешает: «جد» находит «الجد».
  function words(s) {
    return fold(s).split(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff\u0750-\u077f]+/).filter(Boolean).map(function (word) {
      return word.length > 3 ? word.replace(/^و?ال(?=..)/, "") : word;
    });
  }

  // Слова строки разбираются один раз, повторный поиск берёт готовое.
  function wordsOf(item) {
    return item.w || (item.w = words(item.text));
  }

  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 3;
    var prev = [];
    for (var j = 0; j <= b.length; j++) prev[j] = j;
    for (var i = 1; i <= a.length; i++) {
      var cur = [i];
      var low = i;
      for (j = 1; j <= b.length; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(cur[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
        if (cur[j] < low) low = cur[j];
      }
      if (low > 2) return 3;
      prev = cur;
    }
    return prev[b.length];
  }

  function link(a, b, w) {
    if (!a || !b || a === b) return;
    w = w || 1;
    function put(x, y) {
      var bag = edges[x] || (edges[x] = {});
      if (!bag[y] || bag[y] < w) bag[y] = w;
    }
    put(a, b);
    put(b, a);
  }

  function addCard(card) {
    var path = card.href.split(/[?#]/)[0];
    card.scope = scopeOf(path);
    // Класс или уровень: у слова свой, у листа — из структуры.
    if (!card.lv && root.STRUKTUR) card.lv = STRUKTUR.level(path);
    cards.push(card);
  }

  function line(text, role, code) {
    text = strip(text);
    if (!text) return null;
    return { text: text, role: role || "body", lang: code || "" };
  }

  function buildKarten() {
    (root.KARTEN || []).forEach(function (row) {
      var lines = [];
      var headRole = row.title && row.title === row.page ? "section" : "title";
      var own = row.href.indexOf(ENG) === 0 ? "eng" : "de";
      if (row.titleText) lines.push(line(row.titleText, headRole, own));
      else if (row.title) allPacks(row.title).forEach(function (item) {
        item.role = headRole;
        lines.push(item);
      });
      (row.keys || []).forEach(function (key) {
        allPacks(key).forEach(function (item) { lines.push(item); });
      });
      var topic = own === "eng" && root.STRUKTUR ? STRUKTUR.topic(row.href) : "";
      if (topic) allPacks(topic).forEach(function (item) { lines.push(item); });
      (row.gloss || []).forEach(function (id) {
        glossLines(id).forEach(function (item) { lines.push(item); });
      });
      (row.bits || []).forEach(function (bit) {
        var de = line(bit[0], "body", own);
        if (de) lines.push(de);
        for (var i = 1; i < bit.length; i++) glossLines(bit[i]).forEach(function (item) { lines.push(item); });
      });
      addCard({
        id: row.id,
        href: row.href,
        kind: row.kind || "rule",
        titleKey: row.title || "",
        titleText: row.titleText || "",
        page: row.page || "",
        lines: lines,
        field: ""
      });
      (row.near || []).forEach(function (id) { link(row.id, id, 2); });
    });
  }

  function buildLex() {
    var abbr = (root.LEX && LEX.abbr) || [];
    (root.LEX || []).forEach(function (row) {
      if (!row || !row.id) return;
      var de = String(row.de || "");
      abbr.forEach(function (a) { de = de.split(a.mark).join(a.mark + " " + a.de); });
      var lines = [line(de, "title", "de")];
      var many = row.pl && line(row.pl, "body", "de");
      if (many) lines.push(many);
      LANGS.forEach(function (code) {
        if (code === "de" || !row[code]) return;
        var text = String(row[code]);
        abbr.forEach(function (a) {
          if (de.indexOf(a.mark) >= 0 && a[code]) text += " " + a[code];
        });
        var item = line(text, "body", code);
        if (item) lines.push(item);
      });
      addCard({
        id: row.id,
        href: "/lernen/integration/lexikon/index.html?q=" + encodeURIComponent(row.de) + "#" + row.id,
        kind: "lex",
        titleKey: "",
        titleText: row.de,
        page: "lx.h",
        lv: String(row.lv || "").toLowerCase(),
        lines: lines,
        field: row.field || ""
      });
    });
  }

  function buildBegriffe() {
    (root.BEGRIFFE || []).forEach(function (row) {
      if (!row || !row.id) return;
      var lines = [line(row.de, "title", "de")];
      LANGS.forEach(function (code) {
        if (code === "de" || !row[code]) return;
        var term = line(row[code], "title", code);
        if (term) lines.push(term);
      });
      [row.text || {}, row.easy || {}, row.ask || {}].forEach(function (bag) {
        LANGS.forEach(function (code) {
          var item = line(bag[code], "body", code);
          if (item) lines.push(item);
        });
      });
      (row.ex || []).forEach(function (ex) {
        LANGS.forEach(function (code) {
          var item = line(ex[code], "body", code);
          if (item) lines.push(item);
        });
      });
      addCard({
        id: row.id,
        href: "/lernen/integration/begriffe/index.html#" + row.id,
        kind: "begriff",
        titleKey: "",
        titleText: row.de,
        page: "bg.h",
        lines: lines,
        field: ""
      });
    });
    link("pronomen", "pr.per", 2);
    link("praeposition", "pp.place", 2);
    link("verb", "vb.reg", 2);
  }

  function buildRede() {
    (root.REDE || []).forEach(function (row) {
      if (!row || !row.id) return;
      var lines = [line(row.de, "title", "de")];
      LANGS.forEach(function (code) {
        if (code === "de" || !row[code]) return;
        var item = line(row[code], "body", code);
        if (item) lines.push(item);
      });
      addCard({
        id: row.id,
        href: "/lernen/integration/rede/index.html#" + row.id,
        kind: "rede",
        titleKey: "",
        titleText: row.de,
        page: "rd.h",
        lines: lines,
        field: row.field || ""
      });
    });
  }

  // Слова и неправильные глаголы раздела «Английский язык».
  function buildEnglisch() {
    var L = ["ru", "uk", "de", "ar", "sy", "ku", "tr"];
    function put(id, title, forms, mean, href, page, lv) {
      var lines = [line(title, "title", "eng")];
      forms.forEach(function (f) { lines.push(line(f, "body", "eng")); });
      L.forEach(function (code, i) { var item = line(mean[i], "body", code); if (item) lines.push(item); });
      addCard({ id: id, href: href, kind: "lex", titleKey: "", titleText: title, page: page, lv: lv, lines: lines, field: "" });
    }
    var grade = {};
    if (root.STRUKTUR) STRUKTUR.fields().forEach(function (f) { grade[f[0]] = f[1]; });
    ["", "_6", "_7", "_8", "_9", "_10", "_11"].forEach(function (x) {
      (root["ENGLISCH_WOERTER" + x] || []).forEach(function (group) {
        group[1].forEach(function (row) {
          put("ew-" + row[0], row[0], [], row.slice(1), ENG + "words.html#" + encodeURIComponent("w-" + row[0]), "eng.f." + group[0], grade[group[0]]);
        });
      });
    });
    (root.ENGLISCH_VERBEN || []).forEach(function (row) {
      var f = row[0];
      put("ev-" + f[0], f.join(", ").replace(/\//g, " / "), [], row[1], ENG + "irregular.html#" + encodeURIComponent("v-" + f[0]), "en.d.irregular");
    });
  }

  function buildVerbs() {
    var book = root.VERBEN;
    if (!book || !book.list) return;
    book.list.forEach(function (v) {
      var lines = [line(v.inf, "title", "de")];
      var forms = [];
      try {
        var c = book.conjugate(v);
        ["pres", "praet", "perf", "k2", "imp"].forEach(function (key) {
          (c[key] || []).forEach(function (form) {
            var text = strip(form);
            if (text && forms.indexOf(text) < 0) forms.push(text);
          });
        });
      } catch (e) {}
      if (v.part) forms.push(v.part);
      if (v.praet) forms.push(v.praet);
      forms.forEach(function (form) {
        var item = line(form, "body", "de");
        if (item) lines.push(item);
      });
      try {
        book.examples(v).forEach(function (ex) {
          var item = line(ex, "body", "de");
          if (item) lines.push(item);
        });
      } catch (e) {}
      LANGS.forEach(function (code) {
        if (code === "de") return;
        var text = book.meaning(v.inf, code);
        var item = line(text, "body", code);
        if (item) lines.push(item);
      });
      addCard({
        id: "v-" + v.inf,
        href: "/lernen/integration/regeln/konjugation/lexikon.html?q=" + encodeURIComponent(v.inf) + "#" + encodeURIComponent("v-" + v.inf),
        kind: "verb",
        titleKey: "",
        titleText: v.inf,
        page: "vb.h",
        lines: lines,
        field: ""
      });
      link("v-" + v.inf, "sch" + v.sch, 2);
      try {
        var fam = book.family(v.inf) || [];
        var n = 0;
        fam.forEach(function (other) {
          if (!other || other.inf === v.inf || n >= 6) return;
          link("v-" + v.inf, "v-" + other.inf, 2);
          n++;
        });
      } catch (e) {}
    });
  }

  function buildLetters() {
    var i;
    for (i = 1; i <= 20; i++) {
      var key = "b" + i + ".h";
      addCard({
        id: "b" + i,
        href: "/lernen/integration/briefe/proben/index.html#b" + i,
        kind: "letter",
        titleKey: key,
        titleText: "",
        page: "samples.h",
        lines: allPacks(key).map(function (item) { item.role = "title"; return item; }),
        field: ""
      });
    }
    for (i = 1; i <= 18; i++) {
      var task = "z" + i + ".h";
      addCard({
        id: "z" + i,
        href: "/lernen/integration/briefe/aufgaben/index.html#z" + i,
        kind: "letter",
        titleKey: task,
        titleText: "",
        page: "tasks.h",
        lines: allPacks(task).map(function (item) { item.role = "title"; return item; }),
        field: ""
      });
    }
    for (i = 1; i <= 6; i++) {
      var b1 = "c" + i + ".h";
      addCard({
        id: "c" + i,
        href: "/lernen/integration/briefe/proben/b1.html#c" + i,
        kind: "letter",
        titleKey: b1,
        titleText: "",
        page: "samples.b1.h",
        lines: allPacks(b1).map(function (item) { item.role = "title"; return item; }),
        field: ""
      });
    }
    [["iv.qa", "qa"], ["iv.mono", "mono"], ["iv.qa.b1", "qa-b1"], ["iv.mono.b1", "mono-b1"]].forEach(function (row) {
      addCard({
        id: row[0],
        href: "/lernen/integration/interview/index.html#" + row[1],
        kind: "letter",
        titleKey: row[0],
        titleText: "",
        page: "iv.h",
        lines: allPacks(row[0]).map(function (item) { item.role = "title"; return item; }),
        field: ""
      });
    });
  }

  // Разделы курса и их темы: страница находится по своему названию.
  // Темы лексики берутся из словаря сами; новый раздел другой страницы добавляется сюда.
  function buildTopics() {
    var base = "/lernen/integration/";
    function put(key, href, page, role) {
      var lines = allPacks(key).map(function (item) { item.role = role || "title"; return item; });
      if (lines.length) addCard({ id: "topic-" + key, href: base + href, kind: "rule", titleKey: key, titleText: "", page: page || key, lines: lines, field: "" });
    }
    [["int.h", "index.html"], ["rule.h", "regeln/index.html"], ["bg.h", "begriffe/index.html"], ["lx.h", "lexikon/index.html"],
      ["rd.h", "rede/index.html"], ["let.h", "briefe/index.html"], ["um.h", "briefe/umschlag.html"], ["au.h", "briefe/aufbau.html"], ["samples.h", "briefe/proben/index.html"],
      ["samples.b1.h", "briefe/proben/b1.html"], ["tasks.h", "briefe/aufgaben/index.html"], ["iv.h", "interview/index.html"],
      ["menu.map", "karte.html"]].forEach(function (row) { put(row[0], row[1], "", "section"); });
    [["iv.qa.a1", "iv.qa.a1"], ["iv.mono.a1", "iv.mono.a1"]].forEach(function (row) { put(row[0], "interview/index.html#" + row[1], "iv.h"); });
    [["dk.fr", "dk-fr"], ["dk.ba", "dk-ba"]].forEach(function (row) { put(row[0], "lexikon/index.html#" + row[1], "lx.h"); });
    ["rd.sol", "rd.make", "rd.yes", "rd.no", "rd.edu", "rd.ask", "rd.want", "rd.need", "rd.shop",
      "rd.tel", "rd.arzt", "rd.arzt1", "rd.arzt2", "rd.arzt3", "rd.arzt4"].forEach(function (key) { put(key, "rede/index.html#" + key, "rd.h"); });
    var seen = {};
    (root.LEX || []).forEach(function (row) {
      if (!row || !row.field || seen[row.field]) return;
      seen[row.field] = 1;
      put("lx.f." + row.field, "lexikon/index.html?f=" + row.field, "lx.h");
    });
  }

  // Разделы и страницы вне курса и английского: по дереву сайта.
  function buildSite() {
    if (!root.STRUKTUR) return;
    STRUKTUR.pages().forEach(function (pair) {
      var node = pair[0];
      if (node.dir === "/") return;
      var lines = allPacks(node.t).map(function (item) { item.role = node.dir ? "section" : "title"; return item; });
      [node.d].concat(node.keys || []).forEach(function (key) { if (key) lines = lines.concat(allPacks(key)); });
      (node.bits || []).forEach(function (bit) { lines.push(line(bit, "body", "de")); });
      addCard({ id: "site-" + node.h, href: node.h, kind: "rule", titleKey: node.t, titleText: "", page: pair[1] && pair[1].dir !== "/" ? pair[1].t : "", lines: lines, field: "" });
    });
  }

  function buildPages() {
    var home = { "vb.h": "/lernen/integration/regeln/konjugation/index.html", "eng.h": ENG + "index.html" };
    var titled = {};
    cards.forEach(function (card) {
      if (card.titleKey) titled[card.titleKey] = 1;
    });
    var seen = {};
    (root.KARTEN || []).forEach(function (row) {
      if (!row || !row.page || seen[row.page]) return;
      seen[row.page] = row;
    });
    Object.keys(seen).forEach(function (key) {
      if (titled[key]) return;
      var row = seen[key];
      var href = home[key] || String(row.href || "").split("#")[0];
      var lines = allPacks(key).map(function (item) {
        item.role = "section";
        return item;
      });
      if (!lines.length || !href) return;
      addCard({
        id: "page-" + key,
        href: href,
        kind: "rule",
        titleKey: key,
        titleText: "",
        page: key,
        lines: lines,
        field: ""
      });
    });
  }

  function fieldLinks() {
    var lex = {};
    var rede = {};
    cards.forEach(function (card) {
      if (!card.field) return;
      var bag = card.kind === "lex" ? lex : card.kind === "rede" ? rede : null;
      if (!bag) return;
      (bag[card.field] || (bag[card.field] = [])).push(card.id);
    });
    Object.keys(lex).forEach(function (field) {
      (lex[field] || []).forEach(function (a) {
        (rede[field] || []).forEach(function (b) { link(a, b, 2); });
      });
    });
  }

  function wordLinks() {
    var bag = {};
    cards.forEach(function (card) {
      if (card.kind === "verb" || card.kind === "letter" || card.kind === "dialekt") return;
      var seen = {};
      card.lines.forEach(function (item) {
        if (item.lang && item.lang !== "de") return;
        wordsOf(item).forEach(function (word) {
          if (word.length < 5 || STOP[word] || seen[word]) return;
          seen[word] = 1;
          (bag[word] || (bag[word] = [])).push(card.id);
        });
      });
    });
    Object.keys(bag).forEach(function (word) {
      var ids = bag[word];
      if (ids.length < 2 || ids.length > 4) return;
      for (var i = 0; i < ids.length; i++) {
        for (var j = i + 1; j < ids.length; j++) link(ids[i], ids[j]);
      }
    });
  }

  function ensure() {
    if (cards) return;
    cards = [];
    edges = {};
    buildKarten();
    buildLex();
    buildDialekt();
    buildRede();
    buildBegriffe();
    buildVerbs();
    buildEnglisch();
    buildSite();
    buildLetters();
    buildTopics();
    buildPages();
    fieldLinks();
    wordLinks();
  }

  function scoreWord(token, word, role, fit) {
    if (!word) return 0;
    fit = fit || "typo";
    var head = role === "title" || role === "section";
    var n = 0;
    if (token === word) n = head ? 120 : 80;
    else if (fit !== "word") {
      // Арабское слово пишется короче: без артикля от «الجملة» после трёх букв остаётся две.
      var prefix = token.length >= (/[\u0600-\u06ff]/.test(token) ? 2 : 3) && word.indexOf(token) === 0;
      var inside = word.indexOf(token) >= 0;
      if (fit === "start") {
        if (prefix) n = head ? 64 : 50;
      } else if (fit === "part") {
        if (prefix) n = head ? 64 : 50;
        else if (token.length >= 4 && inside) n = 40;
      } else {
        if (prefix) n = token.length < 3 ? 40 : head ? 64 : 50;
        else if (token.length >= 4 && inside) n = 40;
        else if (token.length >= 4 && token.charAt(0) === word.charAt(0) && Math.abs(token.length - word.length) <= 1) {
          var limit = token.length >= 8 && token.length === word.length ? 2 : 1;
          if (dist(token, word) <= limit) n = head ? 36 : 28;
        }
      }
    }
    if (!n) return 0;
    var place = role === "section" ? 3000 : role === "title" ? 2000 : 1000;
    return n + place;
  }

  function scoreLine(token, item, fit) {
    var best = 0;
    wordsOf(item).forEach(function (word) {
      var n = scoreWord(token, word, item.role, fit);
      if (n > best) best = n;
    });
    return best;
  }

  // Близость к запросу: 1 — само слово, 2 — почти, 3 — часть слова, 4 — похоже с опечаткой.
  function gradeLine(token, item, fit, need) {
    var best = 5;
    var list = wordsOf(item);
    var only = list.every(function (word) { return need.indexOf(word) >= 0 || SKIP[word]; });
    var head = item.role === "title" || item.role === "section";
    list.forEach(function (word) {
      var n = scoreWord(token, word, "body", fit) % 1000;
      if (!n) return;
      var g = n >= 80 ? (head || only ? 1 : 2) : n >= 50 ? (head ? 2 : 3) : n >= 40 ? 3 : 4;
      if (g < best) best = g;
    });
    return best;
  }

  function clip(text, tokens) {
    if (!text) return "";
    if (text.length <= 180) return text;
    var low = fold(text);
    if (low.length !== text.length) return text.slice(0, 177) + "…";
    var at = -1;
    (tokens || []).some(function (token) {
      at = low.indexOf(token);
      return at >= 0;
    });
    if (at < 0) at = 0;
    var start = Math.max(0, at - 42);
    var end = Math.min(text.length, at + 96);
    var slice = text.slice(start, end).trim();
    if (start > 0) slice = "…" + slice;
    if (end < text.length) slice += "…";
    return slice;
  }

  function titleOf(card) {
    if (card.titleText) return card.titleText;
    return packText(card.titleKey) || card.titleKey;
  }

  function pageOf(card) {
    return packText(card.page) || "";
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

  function lineOn(item, opt) {
    if (item.lang === "eng") return true;
    if (!item.lang || item.lang === "de") return opt.de;
    return opt.tr;
  }

  function buildDialekt() {
    var book = root.DIALEKT;
    if (!book) return;
    function put(row, page) {
      if (!row || !row.id) return;
      var lines = [];
      ["de", "ex", "hd"].forEach(function (key) {
        var item = line(row[key], key === "de" ? "title" : "body", "de");
        if (item) lines.push(item);
      });
      if (row.sit) LANGS.forEach(function (code) {
        var item = line(row.sit[code], "body", code);
        if (item) lines.push(item);
      });
      LANGS.forEach(function (code) {
        if (code === "de" || !row[code]) return;
        var item = line(row[code], "body", code);
        if (item) lines.push(item);
      });
      addCard({
        id: row.id,
        href: "/lernen/integration/lexikon/index.html#" + row.id,
        kind: "dialekt",
        titleKey: "",
        titleText: row.de,
        page: page,
        lines: lines,
        field: ""
      });
    }
    // Строка общей таблицы — две карточки: у каждого диалекта своя.
    function pair(row) {
      [["fr", ""], ["ba", "-ba"]].forEach(function (side) {
        var own = row[side[0] + "M"] || row;
        var copy = { id: row.id + side[1], de: row[side[0]], sit: row.sit, hd: own.hd || own.de };
        LANGS.forEach(function (code) { if (code !== "de") copy[code] = own[code]; });
        put(copy, "dk." + side[0]);
      });
    }
    (book.rows || []).forEach(pair);
    (book.fr || []).forEach(function (row) { put(row, "dk.fr"); });
    (book.ba || []).forEach(function (row) { put(row, "dk.ba"); });
    (book.know || []).forEach(pair);
  }

  // Ответ: сначала своё, потом чужое (hit.far), если оно включено в настройках.
  // out.scope — раздел, где искали; out.rest — сколько нашлось в чужих, когда они выключены.
  function search(raw, scope) {
    ensure();
    var mine = scope || here();
    function own(card) { return card.scope.indexOf(mine) === 0; }
    // Выбранный класс или уровень раздела. На общих страницах и при «Весь язык» не учитывается.
    var dir = root.STRUKTUR ? STRUKTUR.branch(mine) : "", step = dir ? STRUKTUR.focus(dir) : "";
    var out = find(raw, own, step);
    var far = mine === "/" ? [] : find(raw, function (card) { return !own(card); }).filter(function (hit) { return hit.via !== "graph"; });
    out.scope = mine;
    out.restKey = dir === ENG ? "st.rest.g" : "st.rest.lv";
    out.rest = 0;
    if (findOpt().side) far.slice(0, 10).forEach(function (hit) { hit.far = true; out.push(hit); });
    else out.rest = far.length;
    // Откуда находка — если она не из самого открытого раздела.
    out.forEach(function (hit) {
      var name = hit.scope === mine ? "" : sideName(hit.scope);
      if (hit.lv) hit.page = (hit.page ? hit.page + " · " : "") + STRUKTUR.lvName(hit.lv);
      if (name && name !== hit.title && name !== hit.page) hit.page = hit.page ? name + " · " + hit.page : name;
    });
    return out;
  }

  function find(raw, mine, step) {
    var opt = findOpt();
    var tokens = words(raw).filter(function (token) { return token.length >= 2; });
    var content = tokens.filter(function (token) { return !SKIP[token]; });
    var need = content.length ? content : tokens;
    if (!need.length) return [];
    var direct = [];
    function mentionsOf(token, item, fit) {
      if (item.lang && item.lang !== "de" && item.lang !== "eng" && item.lang !== lang()) return 0;
      var n = 0;
      wordsOf(item).forEach(function (word) {
        if (scoreWord(token, word, "body", fit)) n += 1;
      });
      return n;
    }
    cards.forEach(function (card) {
      if (!mine(card)) return;
      var sum = 0;
      var hits = 0;
      var bestLine = null;
      var bestN = 0;
      var ok = true;
      var grade = 1;
      need.forEach(function (token) {
        var local = 0;
        var near = 5;
        var localLine = null;
        card.lines.forEach(function (item) {
          if (!lineOn(item, opt)) return;
          hits += mentionsOf(token, item, opt.fit);
          near = Math.min(near, gradeLine(token, item, opt.fit, need));
          var n = scoreLine(token, item, opt.fit);
          if (n > local) {
            local = n;
            localLine = item;
          }
        });
        if (!local) ok = false;
        sum += local;
        if (near > grade) grade = near;
        if (local > bestN && localLine) {
          bestN = local;
          bestLine = localLine;
        }
      });
      if (!ok || !sum) return;
      direct.push({ card: card, score: sum, line: bestLine, hits: hits, grade: Math.min(grade, 4) });
    });
    direct = direct.filter(function (hit) {
      if (hit.card.kind !== "verb" || !hit.line || hit.line.role !== "title") return true;
      return !direct.some(function (other) {
        return other !== hit && other.card.kind !== "verb" && fold(titleOf(other.card)) === fold(hit.card.titleText || "");
      });
    });
    function own(hit) {
      var code = hit.line && hit.line.lang;
      return !code || code === "de" || code === "eng" || code === lang() ? 1 : 0;
    }
    // Похожее слово (опечатка) из своего класса не важнее точного из чужого.
    direct.forEach(function (hit) { hit.step = !!step && hit.card.lv === step && hit.grade < 4; });
    direct.sort(function (a, b) {
      if (a.step !== b.step) return a.step ? -1 : 1;
      if (opt.order === "mentions" && b.hits !== a.hits) return b.hits - a.hits;
      if (opt.order !== "mentions" && a.grade !== b.grade) return a.grade - b.grade;
      // Совпадение на выбранном языке или по-немецки выше, чем на чужом.
      if (own(a) !== own(b)) return own(b) - own(a);
      if (b.score !== a.score) return b.score - a.score;
      var la = a.line ? words(a.line.text).length : 99;
      var lb = b.line ? words(b.line.text).length : 99;
      return la - lb;
    });
    var shown = {};
    var out = [];
    direct.slice(0, 20).forEach(function (hit) {
      shown[hit.card.id] = 1;
      out.push(packHit(hit.card, hit.line, hit.score, "", need, hit.grade));
      out[out.length - 1].step = hit.step;
    });
    if (direct.length) {
      var near = [];
      var seed = direct[0].card.id;
      var bag = edges[seed] || {};
      Object.keys(bag).forEach(function (id) {
        if (shown[id] || bag[id] < 2) return;
        var card = null;
        cards.some(function (item) { if (item.id === id) { card = item; return true; } });
        if (!card || !mine(card)) return;
        near.push(card);
      });
      near.sort(function (a, b) {
        var bag = edges[seed] || {};
        var wa = bag[a.id] || 0;
        var wb = bag[b.id] || 0;
        if (wa !== wb) return wb - wa;
        var rank = { table: 0, rule: 1, lex: 2, dialekt: 2, rede: 3, verb: 4, letter: 5 };
        return (rank[a.kind] || 9) - (rank[b.kind] || 9);
      });
      near.slice(0, 4).forEach(function (card) {
        var body = null;
        card.lines.some(function (item) {
          if (item.role !== "title" && (item.lang === lang() || item.lang === "de")) { body = item; return item.lang === lang(); }
        });
        out.push(packHit(card, body, 16, "graph", need, 4, titleOf(direct[0].card)));
      });
    }
    return out;
  }

  function packHit(card, lineItem, score, via, tokens, grade, from) {
    var title = titleOf(card);
    var snippet = "";
    if (lineItem && fold(lineItem.text) !== fold(title)) snippet = clip(lineItem.text, tokens);
    if (!snippet) {
      card.lines.some(function (item) {
        if (item.role === "title") return false;
        if (item.lang !== lang() && item.lang !== "de") return false;
        if (fold(item.text) === fold(title)) return false;
        snippet = clip(item.text, tokens);
        return item.lang === lang();
      });
    }
    if (via === "graph" && lang() !== "de") {
      card.lines.some(function (item) {
        if (item.lang === lang() && item.role !== "title") { snippet = clip(item.text, tokens); return true; }
      });
    }
    return {
      id: card.id,
      href: card.href,
      title: title,
      snippet: snippet,
      page: pageOf(card),
      scope: card.scope,
      lv: card.lv || "",
      via: via,
      from: from || "",
      score: score,
      grade: grade
    };
  }

  function sideName(dir) { var node = dir !== "/" && STRUKTUR.section(dir); return node ? packText(node.t) : ""; }
  // Страница результатов: у курса и английского своя, у остальных разделов общая.
  function sideHref(dir, raw) {
    var q = "?q=" + encodeURIComponent(raw);
    if (dir === "/lernen/integration/" || dir === ENG) return dir + "index.html" + q;
    return ALL + q + (dir === "/" ? "" : "&s=" + encodeURIComponent(dir));
  }

  root.SUCHE = { search: search, name: sideName, home: sideHref };
})(typeof window !== "undefined" ? window : globalThis);
