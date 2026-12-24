/*
 * Структура сайта. Единственное место, где она записана: SITE — весь сайт от главной,
 * COURSE — «Интеграционный курс» внутри него. Страница, которой здесь нет, публикацию остановит.
 *
 * SITE: h — адрес от корня; dir — это раздел, у него свой поиск (свои: он сам и всё ниже,
 *       чужие: всё остальное); d, keys, bits — что ещё видит поиск; more — адреса раздела вне его папки;
 *       act (тренажёр или схема) и game (игра) — для счёта на странице «О сайте».
 * Отсюда строятся карточки грамматики, крошки, карта, «Дальше», «Таблицы»,
 * «Тренажёры и схемы» и «Случайная статья».
 * Новая страница добавляется сюда одной записью внутрь своего раздела (COURSE)
 * или своей темы грамматики (GRAMMAR).
 *
 * Раздел: h, t, sub; hub (страница-раздел: в «Дальше» есть, в «Случайной статье» нет),
 *         tool (инструмент: показывает тот же материал по-другому, в «Дальше» не стоит).
 * Ссылка: ref (лист живёт в другом разделе, здесь только виден; крошки ведут к основному месту).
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

  var GRAMMAR = [
    { id: "g-laut", t: "lang.g.laut", sub: [
      { h: "regeln/alphabet.html", t: "rule.ab.t", k: "rule.ab.k", d: "rule.ab.d", lv: "a1",
        parts: [["#ab.main", "ab.main"], ["#ab.extra", "ab.extra"], ["#ab.vow", "ab.vow"], ["#ab.comb", "ab.comb"], ["#ab.spell", "ab.spell"]] }
    ] },
    { id: "g-wort", t: "bg.h", sub: [
      idea("nomen", "das Nomen", "a1", [
        { h: "regeln/genus.html", tab: 1, t: "rule.ge.t", k: "rule.ks.k", d: "rule.ge.d",
          parts: [["#ge.end", "ge.end"], ["#ge.der", "ge.der"], ["#ge.die", "ge.die"], ["#ge.das", "ge.das"], ["#ge.tip", "ge.tip"]] }
      ]),
      idea("artikel", "der Artikel", "a1", [
        { h: "regeln/kasus.html", tab: 1, t: "rule.ks.t", k: "rule.ks.k", d: "rule.ks.d", lv: "a1",
          parts: [["#ks.der", "ks.der"], ["#ks.ein", "ks.ein"], ["#ks.kein", "ks.kein"], ["#ks.null", "ks.null"], ["#ks.noun", "ks.noun"], ["#ks.err", "sz.err"]] },
        { h: "regeln/artikel-trainer.html", act: 1, t: "at.h", k: "rule.ks.k", d: "at.card", lv: "a1" }
      ]),
      { h: "regeln/pronomen.html", tab: 1, t: "rule.pr.t", de: "das Pronomen", d: "rule.pr.d", lv: "a1",
        parts: [["#pr.per", "pr.per"], ["#pr.pos", "pr.pos"], ["#pr.dem", "pr.dem", [["#pr.dem.cases", "pr.dem.cases"]]], ["#pr.other", "pr.other"], ["#pr.it", "pr.it"]], sub: [
          { h: "regeln/alle.html", tab: 1, t: "rule.al.t", de: "das Pronomen", d: "rule.al.d",
            parts: [["#al.cmp", "al.cmp"], ["#al.all", "al.all"], ["#al.ganz", "al.ganz"], ["#al.jed", "al.jed"], ["#al.err", "fo.err"]] }
        ] },
      idea("adjektiv", "das Adjektiv", "a1", [
        { h: "regeln/adjektiv.html", tab: 1, t: "rule.aj.t", k: "pos.adjektiv", d: "rule.aj.d",
          parts: [["#aj.order", "aj.order"], ["#aj.der", "aj.der"], ["#aj.ein", "aj.ein"], ["#aj.null", "aj.null"], ["#aj.how", "aj.how"], ["#aj.err", "sz.err"]] },
        { h: "regeln/vergleich.html", tab: 1, t: "rule.vg.t", k: "rule.vg.k", d: "rule.vg.d", lv: "a2",
          parts: [["#vg.forms", "vg.forms"], ["#vg.als", "vg.als"], ["#vg.wie", "vg.wie"], ["#vg.cmp", "vg.cmp"], ["#vg.am", "vg.am"], ["#vg.err", "vg.err"]] }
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
            parts: [["?rx=1", "vb.card.rx"]] },
          { h: "regeln/konjugation/trainer.html", act: 1, t: "kt.h", k: "rule.kon.t", d: "kt.card", lv: "a1" }
        ] },
        { h: "regeln/modalverben.html", tab: 1, t: "rule.mv.t", k: "rule.mv.k", d: "rule.mv.d", lv: "a1",
          parts: [["#mv.mean", "mv.mean"], ["#mv.form", "mv.form"], ["#mv.sb", "mv.sb"], ["#mv.neg", "mv.neg"], ["#mv.pol", "mv.pol"], ["#mv.err", "mv.err"]] },
        { h: "regeln/imperativ.html", tab: 1, t: "rule.im.t", k: "rule.im.k", d: "rule.im.d", lv: "a1",
          parts: [["#im.du", "im.du"], ["#im.ihr", "im.ihr"], ["#im.sie", "im.sie"], ["#im.sep", "im.sep"], ["#im.sein", "im.sein"], ["#im.soft", "im.soft"], ["#im.err", "im.err"]] },
        { h: "trennbare/index.html", t: "int.tr.t", k: "lang.verb", d: "int.tr.d", lv: "a2",
          parts: [["#tr.short", "tr.short"], ["#tr.h1", "tr.h1"], ["#tr.h2", "tr.h2"], ["#tr.h3", "tr.h3"], ["#tr.err", "sz.err"]] },
        { h: "perfekt/index.html", t: "int.pf.t", k: "lang.verb", d: "int.pf.d", lv: "a2",
          parts: [["#pf.short", "pf.short"], ["#pf.h1", "pf.h1"], ["#pf.h2", "pf.h2"], ["#pf.h3", "pf.h3"], ["#pf.err", "sz.err"]] },
        { h: "regeln/konjunktiv.html", tab: 1, t: "rule.kj.t", k: "lang.verb", d: "rule.kj.d",
          parts: [["#kj.which", "kj.which"], ["#kj.form", "kj.form"], ["#kj.wish", "kj.wish"], ["#kj.ask", "kj.ask"], ["#kj.pos", "kj.pos"], ["#kj.err", "sz.err"]] },
        { h: "regeln/reflexiv.html", tab: 1, t: "rule.rx.t", k: "lang.verb", d: "rule.rx.d",
          parts: [["#rx.pron", "rx.pron"], ["#rx.prep", "rx.prep"], ["#rx.ask", "rx.ask"], ["#rx.pos", "rx.pos"], ["#rx.dat", "rx.dat"], ["#rx.err", "sz.err"]] },
        { h: "regeln/tun-machen.html", tab: 1, t: "rule.tm.t", k: "lang.verb", d: "rule.tm.d",
          parts: [["#tm.main", "tm.main"], ["#tm.mach", "tm.mach"], ["#tm.tun", "tm.tun"], ["#tm.err", "sz.err"]] },
        { h: "regeln/nehmen.html", tab: 1, t: "rule.nh.t", k: "lang.verb", d: "rule.nh.d",
          parts: [["#nh.all", "nh.all"], ["#nh.fix", "nh.fix"], ["#nh.err", "sz.err"]] }
      ], "lang.verb"),
      idea("adverb", "das Adverb", "a1", [
        { h: "regeln/zeit.html", tab: 1, t: "rule.zt.t", k: "rule.zt.k", d: "rule.zt.d", lv: "a1",
          parts: [["#zt.days", "zt.days"], ["#zt.rel", "zt.rel"], ["#zt.parts", "zt.parts"], ["#zt.freq", "zt.freq"], ["#zt.err", "sz.err"]] }
      ]),
      { h: "regeln/praepositionen.html", tab: 1, t: "rule.pp.t", de: "die Präposition", d: "rule.pp.d", lv: "a1",
        parts: [["#pp.time", "pp.time"], ["#pp.place", "pp.place"], ["#pp.dat", "pp.dat"], ["#pp.acc", "pp.acc"], ["#pp.adv", "pp.adv"], ["#pp.two", "pp.two"], ["#pp.con", "pp.con"], ["#pp.err", "sz.err"]], sub: [
          { h: "regeln/raum-trainer.html", act: 1, t: "rm.h", k: "rule.pp.k", d: "rm.card", lv: "a1" },
          { h: "regeln/weg-trainer.html", act: 1, t: "wg.h", k: "rule.pp.k", d: "wg.card" }
        ] },
      idea("konjunktion", "die Konjunktion", "a2"),
      idea("numerale", "das Numerale", "a1", [
        { h: "regeln/zahlen.html", tab: 1, t: "rule.zl.t", k: "pos.numerale", d: "rule.zl.d", lv: "a1",
          parts: [["#zl.base", "zl.base"], ["#zl.build", "zl.build"], ["#zl.say", "zl.say"], ["#zl.read", "zl.read"], ["#zl.ord", "zl.ord"], ["#zl.am", "zl.am"], ["#zl.big", "zl.big"]], sub: [
            { h: "regeln/zahlen-trainer.html", act: 1, t: "zl.tr.h", k: "rule.zl.k", d: "zl.tr.card", lv: "a1" },
            { h: "regeln/zahlen-schreiben.html", act: 1, t: "zw.h", k: "rule.zl.k", d: "zw.card", lv: "a1" }
          ] },
        { h: "regeln/masse.html", tab: 1, t: "rule.ms.t", k: "pos.numerale", d: "rule.ms.d",
          parts: [["#ms.len", "ms.len"], ["#ms.vol", "ms.vol"], ["#ms.time", "ms.time"], ["#ms.cook", "ms.cook"], ["#ms.say", "ms.say"]] }
      ]),
      idea("interjektion", "die Interjektion", "a1")
    ] },
    { id: "g-satz", t: "lang.g.satz", sub: [
      { h: "regeln/wortstellung.html", tab: 1, t: "rule.ws.t", k: "rule.ws.k", d: "rule.ws.d", lv: "a1",
        parts: [["#ws.map", "ws.map"], ["#ws.v2", "ws.v2"], ["#ws.kl", "ws.kl"], ["#ws.q", "ws.q"], ["#ws.n", "ws.n"], ["#ws.k", "ws.k"], ["#ws.el", "ws.el"], ["#ws.err", "ws.err"]] },
      { h: "regeln/fragen.html", tab: 1, t: "rule.qw.t", k: "rule.qw.k", d: "rule.qw.d", lv: "a1",
        parts: [["#qw.w", "qw.w"], ["#qw.not", "qw.not"]] },
      { h: "regeln/folge.html", tab: 1, t: "rule.fo.t", k: "rule.fo.k", d: "rule.fo.d", lv: "b1",
        parts: [["#fo.so", "fo.so"], ["#fo.des", "fo.des"], ["#fo.cmp", "fo.cmp"], ["#fo.err", "fo.err"]] },
      { h: "regeln/ziel.html", tab: 1, t: "rule.zi.t", k: "rule.fo.k", d: "rule.zi.d",
        parts: [["#zi.um", "zi.um"], ["#zi.damit", "zi.damit"], ["#zi.cmp", "zi.cmp"], ["#zi.err", "fo.err"]] },
      { h: "regeln/grund.html", tab: 1, t: "rule.gr.t", k: "rule.fo.k", d: "rule.gr.d", lv: "a2",
        parts: [["#gr.weil", "gr.weil"], ["#gr.denn", "gr.denn"], ["#gr.cmp", "gr.cmp"], ["#gr.err", "sz.err"]] },
      { h: "regeln/sonst.html", tab: 1, t: "rule.sn.t", k: "rule.fo.k", d: "rule.sn.d",
        parts: [["#sn.sonst", "sn.sonst"], ["#sn.trotz", "sn.trotz"], ["#sn.more", "sn.more"], ["#sn.err", "sz.err"]] },
      { h: "regeln/satzzeichen.html", tab: 1, t: "sz.h", k: "rule.ws.k", d: "rule.sz.d",
        parts: [["#sz.names", "sz.names"], ["#sz.end", "sz.end"], ["#sz.yes", "sz.yes"], ["#sz.no", "sz.no"], ["#sz.inf", "sz.inf"], ["#sz.rede", "sz.rede"], ["#sz.num", "sz.num"], ["#sz.bind", "sz.bind"], ["#sz.brief", "sz.brief"], ["#sz.err", "sz.err"]] }
    ] }
  ];

  var COURSE = [
    { h: "regeln/index.html", t: "int.rule.t", hub: 1, sub: GRAMMAR },
    { h: "zahlen-zeit/index.html", t: "int.zz.t", hub: 1, sub: [
      { h: "regeln/zahlen.html", ref: 1, t: "rule.zl.t", k: "kind.rule", d: "rule.zl.d", lv: "a1" },
      { h: "regeln/zahlen-trainer.html", ref: 1, t: "zl.tr.h", k: "kind.trainer", d: "zl.tr.card", lv: "a1" },
      { h: "regeln/zahlen-schreiben.html", ref: 1, t: "zw.h", k: "kind.trainer", d: "zw.card", lv: "a1" },
      { h: "uhr/index.html", tab: 1, t: "int.uhr.t", k: "kind.rule", d: "int.uhr.d", lv: "a1",
        parts: [["#uh.main", "uh.main", [["#uh.ask", "uh.ask"], ["#uh.two", "uh.two"], ["#uh.halb", "uh.halb"], ["#uh.uhr", "uh.uhr"], ["#uh.dur", "uh.dur"], ["#uh.prep", "uh.prep"]]],
          ["#uh.off", "uh.off"], ["#uh.col", "uh.col"], ["#uh.day", "uh.day"], ["#uh.reg", "uh.reg"]], sub: [
          { h: "uhr/trainer.html", act: 1, t: "uh.tr.h", k: "uh.h", d: "uh.tr.card", lv: "a1" }
        ] },
      { h: "regeln/zeit.html", ref: 1, t: "rule.zt.t", k: "kind.rule", d: "rule.zt.d", lv: "a1" },
      { h: "regeln/masse.html", ref: 1, t: "rule.ms.t", k: "kind.rule", d: "rule.ms.d" }
    ] },
    { h: "lexikon/index.html", t: "int.lex.t", hub: 1,
      parts: [["#abbr-fold", "lx.abbr"], ["#dk-fr", "dk.fr"], ["#dk-ba", "dk.ba"]], sub: [
        { h: "lexikon/trainer.html", act: 1, t: "lt.h", k: "ug.k", d: "lt.card" },
        { h: "lexikon/familie.html", act: 1, t: "vw.h", k: "vw.k", d: "vw.card", lv: "a1" },
        { h: "lexikon/umgang.html", tab: 1, t: "ug.h", k: "ug.k", d: "ug.card",
          parts: [["#ug.mal", "ug.mal"], ["#ug.ton", "ug.ton"], ["#ug.antw", "ug.antw"], ["#ug.alltag", "ug.alltag"], ["#ug.kurz", "ug.kurz"], ["#ug.err", "sz.err"]] }
      ] },
    { h: "rede/index.html", t: "int.rede.t",
      parts: [["#rd.sol", "rd.sol", [["#rd.make", "rd.make"], ["#rd.yes", "rd.yes"], ["#rd.no", "rd.no"]]],
        ["#rd.edu", "rd.edu", [["#rd.ask", "rd.ask"], ["#rd.want", "rd.want"], ["#rd.need", "rd.need"]]],
        ["#rd.shop", "rd.shop"], ["#rd.arzt", "rd.arzt"],
        ["#rd.tel", "rd.tel", [["#rd.tel1", "rd.tel1"], ["#rd.tel4", "rd.tel4"], ["#rd.tel5", "rd.tel5"], ["#rd.tel2", "rd.tel2"], ["#rd.tel3", "rd.tel3"]]],
        ["#rd.small", "rd.small", [["#rd.small1", "rd.small1"], ["#rd.small2", "rd.small2"], ["#rd.small3", "rd.small3"], ["#rd.small4", "rd.small4"]]]] },
    { h: "interview/index.html", t: "int.iv.t",
      parts: [["#iv.qa.a1", "iv.qa.a1"], ["#iv.mono.a1", "iv.mono.a1"], ["#iv.qa", "iv.qa"], ["#iv.mono", "iv.mono"], ["#iv.qa.b1", "iv.qa.b1"], ["#iv.mono.b1", "iv.mono.b1"]] },
    { h: "briefe/index.html", t: "int.let.t", hub: 1, sub: [
      { h: "briefe/umschlag.html", t: "um.h",
        parts: [["#um.map", "um.map"], ["#um.adr", "um.adr"], ["#um.how", "um.how"], ["#um.win", "um.win"], ["#um.aus", "um.aus"], ["#um.w", "um.w"]] },
      { h: "briefe/aufbau.html", t: "au.h",
        parts: [["#au.map", "au.map"], ["#au.parts", "au.parts"], ["#au.bet", "au.bet"], ["#au.anr", "au.anr"], ["#au.txt", "au.txt"], ["#au.mail", "au.mail"]] },
      { h: "briefe/proben/index.html", t: "let.samples.t" },
      { h: "briefe/proben/b1.html", t: "let.b1.t" },
      { h: "briefe/aufgaben/index.html", t: "let.tasks.t" }
    ] },
    { h: "praxis/index.html", t: "px.h", hub: 1, sub: [
      { h: "praxis/folge.html", t: "fx.h", k: "px.k", d: "fx.card", lv: "b1",
        parts: [["#fx.des", "fx.des"], ["#fx.dar", "fx.dar"], ["#fx.dew", "fx.dew"], ["#fx.sod", "fx.sod"], ["#fx.so", "fx.so"]] },
      { h: "briefe/aufgaben/index.html", ref: 1, t: "px.let.t", k: "let.tasks.k", d: "px.let.d", lv: "a2" },
      { h: "regeln/zahlen-schreiben.html", ref: 1, t: "zw.h", k: "kind.trainer", d: "zw.card", lv: "a1" },
      { h: "uhr/trainer.html", ref: 1, t: "uh.tr.h", k: "kind.trainer", d: "uh.tr.card", lv: "a1" },
      { h: "regeln/raum-trainer.html", ref: 1, t: "rm.h", k: "kind.trainer", d: "rm.card", lv: "a1" },
      { h: "regeln/weg-trainer.html", ref: 1, t: "wg.h", k: "kind.trainer", d: "wg.card" },
      { h: "regeln/artikel-trainer.html", ref: 1, t: "at.h", k: "kind.trainer", d: "at.card", lv: "a1" },
      { h: "regeln/konjugation/trainer.html", ref: 1, t: "kt.h", k: "kind.trainer", d: "kt.card", lv: "a1" }
    ] },
    { h: "tabellen/index.html", t: "tb.h", tool: 1 },
    { h: "trainer/index.html", t: "ia.h", tool: 1 },
    { h: "karte.html", t: "menu.map", tool: 1, off: true }
  ];

  // Листы английского берутся из js/englisch.js (на странице структуры он подключён).
  function english() {
    var out = [];
    ((window.ENGLISCH_PLAN || {}).plan || []).forEach(function (c) {
      c.s.forEach(function (row) { out.push({ h: "/lernen/englisch/" + row[0] + ".html", t: "en:" + row[1] }); });
    });
    return out;
  }

  var SITE = { h: "/index.html", t: "crumb.home", dir: "/", sub: [
    { h: "/lernen/index.html", t: "learn.h", d: "learn.lead", dir: "/lernen/", open: 1, sub: [
      { h: "/lernen/integration/index.html", t: "int.h", d: "learn.int.d", keys: ["learn.int.k"], dir: BASE, sub: COURSE },
      { h: "/lernen/englisch/index.html", t: "eng.h", d: "eng.card", dir: "/lernen/englisch/", sub: english },
      { h: "/lernen/russisch/index.html", t: "rs.h", d: "rs.lead", dir: "/lernen/russisch/", sub: [
        { h: "/lernen/russisch/zdes.html", t: "rs.zd.h", d: "rs.zd.d", keys: ["rs.zd.lead", "rs.zd.rule.p"] },
        { h: "/lernen/russisch/sdelal.html", t: "rs.sd.h", d: "rs.sd.d", keys: ["rs.sd.lead", "rs.sd.rule.p"] }
      ] },
      { h: "/lernen/ukrainisch/index.html", t: "us.h", d: "us.lead", dir: "/lernen/ukrainisch/", sub: [
        { h: "/lernen/ukrainisch/z-chy-s.html", t: "us.zs.h", d: "us.zs.d", keys: ["us.zs.lead", "us.zs.rule.p"] }
      ] },
      { h: "/lernen/grundschule/index.html", t: "gs.h", d: "gs.lead", keys: ["learn.gs.k", "gs.t", "gs.d"], dir: "/lernen/grundschule/", sub: [
        { h: "/lernen/grundschule/sonnensystem.html", act: 1, t: "sol.card", d: "sol.cardd", keys: ["sol.h", "sol.lead"],
          bits: ["Sonne Merkur Venus Erde Mars Jupiter Saturn Uranus Neptun Planet Planeten Sonnensystem"] }
      ] },
      { h: "/lernen/gymnasium/index.html", t: "gym.h", d: "learn.gym.d", keys: ["learn.gym.k"], dir: "/lernen/gymnasium/", sub: [
        { h: "/lernen/gymnasium/mathe/index.html", act: 1, t: "gym.math.t", d: "gym.math.d", bits: ["Mathematik Betrag Potenzen Runden Verschieben"] },
        { h: "/lernen/gymnasium/teilbarkeit.html", t: "gym.div.t", d: "gym.div.d", bits: ["Teilbarkeit Teilbarkeitsregeln"] },
        { h: "/lernen/englisch/index.html", t: "eng.h", ref: 1 }
      ] }
    ] },
    { h: "/spiele/index.html", t: "sp.h", d: "sp.lead", dir: "/spiele/", more: ["/bulls_cows"], open: 1, sub: [
      { h: "/bulls_cows_strategic.html", game: 1, t: "sp.t", d: "sp.d", bits: ["Bulls and Cows"] }
    ] },
    { h: "/about.html", t: "about.h", d: "about.lead" },
    { h: "/neu.html", t: "neu.h", d: "neu.lead" },
    { h: "/feedback.html", t: "fb.h", d: "fb.lead" },
    { h: "/datenschutz.html", t: "dp.h" },
    { h: "/impressum.html", t: "imp.h" },
    { h: "/karte.html", t: "site.map", d: "site.map.d", off: true }
  ] };

  function subs(node) { return typeof node.sub === "function" ? node.sub() : node.sub || []; }
  function url(h) { return h.charAt(0) === "/" ? h : BASE + h; }

  // Разделы сайта (узлы с dir).
  var SECTIONS = [];
  (function walk(node) {
    if (node.ref) return;
    if (node.dir) SECTIONS.push(node);
    if (Array.isArray(node.sub) && node.sub !== COURSE) node.sub.forEach(walk);
  })(SITE);
  function section(dir) { return SECTIONS.filter(function (n) { return n.dir === dir; })[0] || null; }
  // Раздел, в котором лежит страница: самый глубокий подходящий.
  function scope(path) {
    path = path.replace(/^\/[a-z]{2}(?=\/lernen\/integration(\/|$))/, "");
    var best = "/";
    SECTIONS.forEach(function (n) {
      if ([n.dir].concat(n.more || []).some(function (p) { return (path + "/").indexOf(p) === 0; }) && n.dir.length > best.length) best = n.dir;
    });
    return best;
  }
  // Все страницы вне курса — для поиска: [узел, родитель].
  function pages() {
    var out = [];
    (function walk(node, up) {
      if (node.ref) return;
      out.push([node, up]);
      if (Array.isArray(node.sub) && node.sub !== COURSE) node.sub.forEach(function (x) { walk(x, node); });
    })(SITE, null);
    return out;
  }
  // Все адреса сайта: ими проверяется полнота (.github/struktur.js).
  function files() {
    var out = [];
    (function walk(list) {
      list.forEach(function (n) { if (n.h) out.push(url(n.h).split("#")[0]); walk(subs(n)); });
    })([SITE]);
    return out;
  }

  // Перекрёстные ссылки «По теме». Тема: ключ заголовка и список листов.
  // Лист: [адрес от /lernen/integration/, ключ названия, ключ надписи над ним].
  // Лист с якорем привязывает к теме и свою страницу; адрес с «?» — только ссылка.
  var TOPICS = [
    ["rule.pr.t", [
      ["regeln/pronomen.html", "rule.pr.t"], ["regeln/alle.html", "rule.al.t"], ["regeln/adjektiv.html", "rule.aj.t"]]],
    ["pp.time", [
      ["regeln/zeit.html", "rule.zt.t"], ["uhr/index.html", "int.uhr.t"], ["uhr/trainer.html", "uh.tr.h"],
      ["regeln/praepositionen.html#pp.time", "pp.time", "rule.pp.t"], ["regeln/zahlen.html", "rule.zl.t"]]],
    ["rule.zl.t", [
      ["regeln/zahlen.html", "rule.zl.t"], ["regeln/zahlen-trainer.html", "zl.tr.h"], ["regeln/zahlen-schreiben.html", "zw.h"], ["regeln/masse.html", "rule.ms.t"],
      ["uhr/index.html", "int.uhr.t"], ["regeln/satzzeichen.html#sz.num", "sz.num", "sz.h"]]],
    ["ab.spell", [
      ["regeln/alphabet.html#ab.spell", "ab.spell", "rule.ab.t"], ["interview/index.html", "iv.h"]]],
    ["pp.two", [
      ["regeln/praepositionen.html", "rule.pp.t"], ["regeln/raum-trainer.html", "rm.h"], ["regeln/weg-trainer.html", "wg.h"], ["regeln/kasus.html", "rule.ks.t"],
      ["regeln/pronomen.html", "rule.pr.t"], ["regeln/reflexiv.html#rx.prep", "rx.prep", "rule.rx.t"]]],
    ["see.verb", [
      ["regeln/konjugation/index.html", "rule.kon.t"], ["regeln/konjugation/tafeln.html", "vb.nav.sheet", "rule.kon.t"],
      ["regeln/konjugation/lexikon.html", "vb.nav.dict"], ["regeln/konjugation/trainer.html", "kt.h"], ["regeln/modalverben.html", "rule.mv.t"], ["regeln/imperativ.html", "rule.im.t"],
      ["perfekt/index.html", "int.pf.t"], ["regeln/konjunktiv.html", "rule.kj.t"], ["regeln/reflexiv.html", "rule.rx.t"], ["regeln/tun-machen.html", "rule.tm.t"], ["regeln/nehmen.html", "rule.nh.t"]]],
    ["rule.kon.t", [
      ["regeln/konjugation/index.html", "rule.kon.t"], ["regeln/konjugation/regelmaessig.html", "vb.reg.h"],
      ["regeln/konjugation/unregelmaessig.html", "vb.irr.h"], ["regeln/konjugation/schemen.html", "vb.rules"],
      ["regeln/konjugation/tafeln.html", "vb.nav.sheet", "rule.kon.t"], ["regeln/konjugation/lexikon.html", "vb.nav.dict"], ["regeln/konjugation/trainer.html", "kt.h"],
      ["perfekt/index.html", "int.pf.t"]]],
    ["see.satz", [
      ["regeln/wortstellung.html", "rule.ws.t"], ["trennbare/index.html", "int.tr.t"], ["regeln/modalverben.html#mv.sb", "mv.sb", "rule.mv.t"],
      ["perfekt/index.html", "int.pf.t"], ["regeln/folge.html", "rule.fo.t"], ["regeln/ziel.html", "rule.zi.t"], ["regeln/grund.html", "rule.gr.t"], ["regeln/sonst.html", "rule.sn.t"], ["regeln/satzzeichen.html", "sz.h"]]],
    ["gr.cmp", [
      ["regeln/grund.html", "rule.gr.t"], ["regeln/folge.html", "rule.fo.t"], ["regeln/ziel.html", "rule.zi.t"], ["regeln/sonst.html", "rule.sn.t"], ["praxis/folge.html", "fx.h"]]],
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
      ["regeln/zahlen.html", "rule.zl.t"]]],
    ["rd.tel", [
      ["rede/index.html#rd.tel", "rd.tel", "rd.h"], ["lexikon/index.html?f=medien", "lx.f.medien", "lx.h"],
      ["uhr/index.html", "uh.h"]]]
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

  // Все страницы курса подряд в порядке чтения: [адрес, ключ названия, раздел ли это].
  // Ссылки и инструменты в цепочку не входят: у каждой страницы одно место.
  function chain() {
    var out = [];
    (function walk(list) {
      list.forEach(function (node) {
        if (node.ref || node.tool) return;
        if (node.h && !node.off) out.push([BASE + node.h, node.t, !!node.hub]);
        walk(node.sub || []);
      });
    })(COURSE);
    return out;
  }

  // Обход всех настоящих мест страниц (без ссылок).
  function each(fn) {
    (function walk(list) {
      list.forEach(function (node) {
        if (node.ref) return;
        fn(node);
        walk(node.sub || []);
      });
    })(COURSE);
  }

  // Листы с таблицами в порядке чтения (отметка tab).
  function tables() {
    var out = [];
    each(function (node) {
      if (node.tab) out.push({ href: BASE + node.h, t: node.tab === 1 ? node.t : node.tab, lv: node.lv });
    });
    return out;
  }

  // Тренажёры и схемы со всего курса (отметка act).
  function acts() {
    var out = [];
    each(function (node) { if (node.act) out.push(node); });
    return out;
  }

  function bare(path) {
    return path.replace(/index\.html$/, "").replace(/\/$/, "");
  }

  // Предки страницы от раздела курса до неё самой. Группа в путь не входит,
  // ссылки (ref) не считаются: крошки ведут к основному месту страницы.
  function trail(path) {
    // У /uk/… и других языков структура та же.
    var want = bare(path.replace(/^\/[a-z]{2}(?=\/lernen\/integration\/)/, ""));
    var found = null;
    (function walk(list, up) {
      list.forEach(function (node) {
        if (found || node.ref) return;
        var line = node.h ? up.concat(node) : up;
        if (node.h && node.h.indexOf("#") < 0 && bare(BASE + node.h) === want) { found = line; return; }
        walk(node.sub || [], line);
      });
    })(COURSE, []);
    return found;
  }

  function text(key) {
    if (key.indexOf("en:") === 0) return " lang=\"en\" dir=\"ltr\">" + key.slice(3);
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

  var TOG = "<button type=\"button\" class=\"map-tog\" aria-expanded=\"false\" data-i18n=\"map.tog\" data-i18n-aria><span aria-hidden=\"true\">▸</span></button>";

  function mapParts(href, list) {
    return (list || []).map(function (part) {
      var sub = mapParts(href, part[2]);
      return "<li>" + (sub ? TOG : "") + "<a href=\"" + BASE + href + part[0] + "\"" + text(part[1]) + "</a>" + (sub ? "<ul hidden>" + sub + "</ul>" : "") + "</li>";
    }).join("");
  }

  // /lernen/englisch/ -> lernen-englisch: якорь раздела на странице структуры.
  function mapId(dir) { return dir.replace(/^\/|\/$/g, "").replace(/\//g, "-"); }

  function map(list) {
    return list.map(function (node) {
      if (node.off) return "";
      var sub = (node.h ? mapParts(node.h, node.parts) : "") + map(node.ref ? [] : subs(node));
      return "<li" + (node.dir ? " id=\"" + mapId(node.dir) + "\"" : "") + (node.open ? " data-open" : "") + ">" + (sub ? TOG : "") + "<a href=\"" + url(node.h || HOME + "#" + node.id) + "\"" + text(node.t) + "</a>" + (sub ? "<ul hidden>" + sub + "</ul>" : "") + "</li>";
    }).join("");
  }

  // Крошки: всё между «Интеграционный курс» и названием страницы строится по дереву.
  function crumb() {
    var line = trail(location.pathname);
    var box = document.querySelector(".crumb");
    if (!line || !box) return;
    var course = box.querySelector("[data-i18n=\"crumb.course\"]");
    var last = box.lastElementChild;
    if (!course || !last || course === last) return;
    while (course.nextSibling && course.nextSibling !== last) box.removeChild(course.nextSibling);
    var gap = "<span aria-hidden=\"true\">/</span>";
    last.insertAdjacentHTML("beforebegin", gap + line.slice(0, -1).map(function (node) {
      return "<a href=\"" + BASE + node.h + "\"" + text(node.t) + "</a>" + gap;
    }).join(""));
  }

  // Карта свёрнута; стрелка раскрывает ветку, «Развернуть всё» — все сразу (запоминается).
  function foldMap(box) {
    function open(li, on) {
      var btn = li.querySelector(":scope > .map-tog");
      var ul = li.querySelector(":scope > ul");
      if (!btn || !ul) return;
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      ul.hidden = !on;
    }
    function all(on) {
      box.querySelectorAll("li").forEach(function (li) { open(li, on); });
    }
    box.addEventListener("click", function (e) {
      var btn = e.target.closest(".map-tog");
      if (!btn) return;
      open(btn.parentNode, btn.getAttribute("aria-expanded") !== "true");
    });
    var check = document.getElementById("map-all");
    var on = false;
    try { on = localStorage.getItem("jasem-map-open") === "1"; } catch (err) {}
    // Пришли из поиска с подсветкой — найденное не должно прятаться.
    if (/[?&](hl|hv)=/.test(location.search)) on = true;
    if (check) {
      check.checked = on;
      check.addEventListener("change", function () {
        all(check.checked);
        try { localStorage.setItem("jasem-map-open", check.checked ? "1" : "0"); } catch (err) {}
      });
    }
    all(on);
    if (!on) box.querySelectorAll("li[data-open]").forEach(function (li) { open(li, true); });
    // Пришли из меню раздела: раскрыть его и показать.
    var at = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (at && box.contains(at)) {
      for (var li = at; li && li !== box; li = li.parentNode) if (li.tagName === "LI") open(li, true);
      at.classList.add("map-here");
      setTimeout(function () { at.scrollIntoView({ block: "start" }); }, 300);
    }
  }

  // Места на страницах: data-struktur="cards" — весь раздел, "map" — карта,
  // "sub" — листы, вложенные в открытую страницу.
  function fill() {
    document.querySelectorAll("[data-struktur]").forEach(function (box) {
      var kind = box.getAttribute("data-struktur");
      if (kind === "cards") {
        box.innerHTML = GRAMMAR.map(function (group) {
          return "<h2 id=\"" + group.id + "\"" + text(group.t) + "</h2><nav class=\"cards lang-pos\">" + cards(group.sub) + "</nav>";
        }).join("");
      } else if (kind === "acts") {
        box.innerHTML = acts().map(card).join("");
      } else if (kind === "map") {
        box.innerHTML = map(COURSE);
        foldMap(box);
      } else if (kind === "site") {
        box.innerHTML = map(SITE.sub);
        foldMap(box);
      } else if (kind === "sub") {
        var line = trail(location.pathname);
        if (line) box.insertAdjacentHTML("afterbegin", cards(line[line.length - 1].sub || []));
      }
    });
    crumb();
  }

  window.STRUKTUR = { site: SITE, scope: scope, section: section, pages: pages, files: files, mapId: mapId, course: COURSE, grammar: GRAMMAR, chain: chain, trail: trail, tables: tables, related: related };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill);
  else fill();
})();
