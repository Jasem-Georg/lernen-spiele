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
  var ENG = "/lernen/englisch/";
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

  // Английский язык. Те же разделы, что у курса; lv — класс, с которого тема идёт по программе.
  // Лист лежит в /lernen/englisch/<id>.html (содержание — js/englisch-<класс>.js), страницы собирает .github/englisch.js.
  // Тема слов — часть общего тренажёра, отдельной страницы у неё нет (word).
  function en(id, name, lv, more, sub) {
    var node = { h: ENG + id + ".html", id: id, t: "en:" + name, d: "en.d." + id, lv: String(lv), sub: sub || [] };
    for (var k in more || {}) node[k] = more[k];
    return node;
  }
  function field(id, lv) { return { h: ENG + "words.html?f=" + id, word: id, t: "eng.f." + id, lv: String(lv) }; }
  function box(file, t, d, more) {
    var node = { h: ENG + file + ".html", t: t, d: d };
    for (var k in more) node[k] = more[k];
    return node;
  }
  var ENGLISH = [
    box("grammatik", "int.rule.t", "eng.s.gram", { hub: 1, sub: [
      { id: "e-wort", t: "bg.h", sub: [
        { id: "e-noun", t: "eng.t.noun", sub: [
          en("nouns", "Nouns and articles", 5, null, [
            en("articles-2", "the or no the?", 8)
          ]),
          en("genitive", "Tom’s bike: ’s and of", 5),
          en("some-any", "much, many, some, any", 5, null, [
            en("indefinites", "every, each, both, another", 6)
          ]),
          en("a-an", "a or an? one or two?", 5, { act: 1 })
        ] },
        { id: "e-prep", t: "rule.pp.t", sub: [
          en("places", "Where is the cat? Prepositions", 5, { act: 1 })
        ] },
        { id: "e-pron", t: "eng.t.pron", sub: [
          en("pronouns", "Pronouns: I, me, my", 5),
          en("reflexive", "myself, yourself, each other", 7),
          en("ones-mine", "one, ones; mine, yours", 7)
        ] },
        { id: "e-adj", t: "eng.t.adj", sub: [
          en("comparison", "Comparison: bigger, the best", 6),
          en("adverbs", "Adverbs: quickly, well", 7),
          en("adjective-adverb", "Adjective or adverb?", 7, null, [
            en("adjective-adverb-2", "hard or hardly?", 10)
          ]),
          en("adverb-position", "Where do adverbs go?", 8)
        ] },
        { id: "e-tense", t: "eng.t.tense", sub: [
          en("be-have", "be and have got", 5),
          en("simple-present", "Simple present", 5),
          en("present-progressive", "Present progressive", 5),
          en("simple-past", "Simple past", 5),
          en("past-progressive", "Past progressive", 6),
          en("present-perfect", "Present perfect", 6),
          en("present-perfect-progressive", "Present perfect progressive", 7),
          en("past-perfect", "Past perfect", 7),
          en("used-to", "used to, would", 9),
          en("future", "Future: going to and will", 6, null, [
            en("future-2", "Talking about the future", 9)
          ]),
          en("tenses", "All tenses: overview", 9, null, [
            en("tenses-2", "Tenses in a story", 10)
          ]),
          en("aspect", "Simple or progressive: aspect", 11),
          en("irregular", "Irregular verbs", 5, { act: 1 }, [
            en("irregular-6", "Irregular verbs: go, went, gone", 6, { act: 1 })
          ]),
          en("verb-forms", "Verb forms: she goes, she went", 5, { act: 1 })
        ] },
        { id: "e-verb", t: "eng.t.verb", sub: [
          en("modals", "can, must, needn’t, mustn’t", 5, null, [
            en("modals-2", "should, could, may, might", 6)
          ]),
          en("imperative", "Imperatives: Sit down!", 5),
          en("two-objects", "Give me the book, give it to me", 8),
          en("passive", "Passive: is made, was built", 8, null, [
            en("passive-2", "Passive: all tenses", 8),
            en("passive-3", "He is said to be rich", 10)
          ]),
          en("gerund", "Gerund: Swimming is fun", 8, null, [
            en("gerund-2", "I don’t mind you singing", 11)
          ]),
          en("infinitive", "Infinitive: to, in order to", 8),
          en("gerund-infinitive", "stop doing or stop to do?", 8, null, [
            en("ing-or-to", "-ing or to: overview", 9)
          ]),
          en("participles", "Walking home, I met Tom", 9, null, [
            en("participles-2", "With his eyes closed", 11)
          ])
        ] }
      ] },
      { id: "e-satz", t: "lang.g.satz", sub: [
        { id: "e-order", t: "eng.t.order", sub: [
          en("word-order", "Word order", 5),
          en("questions", "Questions and short answers", 5),
          en("question-tags", "Question tags: isn’t it?", 6),
          en("question-prepositions", "Who are you waiting for?", 6),
          en("emphasis", "I do like it!", 9, null, [
            en("cleft", "It was Tom who called", 11)
          ])
        ] },
        { id: "e-clause", t: "eng.t.clause", sub: [
          en("conjunctions", "although, so that, while", 6),
          en("relative", "Relative clauses: who, which, that", 6, null, [
            en("relative-2", "My uncle, who lives in York", 9),
            en("relative-3", "He was late, which annoyed us", 11)
          ])
        ] },
        { id: "e-if", t: "eng.t.if", sub: [
          en("if-1", "If-clauses, type 1", 6, null, [
            en("if-2", "If-clauses, type 2", 7),
            en("if-3", "If-clauses, type 3", 7),
            en("if-mixed", "If-clauses: all types, unless", 10)
          ]),
          en("wishes", "I wish, if only", 7)
        ] },
        { id: "e-rep", t: "eng.t.rep", sub: [
          en("reported-speech", "She said she was tired", 9, null, [
            en("reported-questions", "She asked if I was ready", 9),
            en("reporting-verbs", "He promised to call", 10)
          ])
        ] }
      ] }
    ] }),
    box("wortschatz", "eng.s.words.t", "eng.s.words", { hub: 1, sub: [
      { h: ENG + "words.html", id: "words", t: "en:Word trainer", d: "eng.s.trainer", act: 1, sub: [] },
      { id: "e-num", t: "int.zz.t", sub: [
        en("numbers", "Numbers in words", 5, { act: 1 }),
        en("number-writing", "Write the number", 5, { act: 1 }),
        en("clock", "What time is it?", 5, { act: 1 })
      ] },
      { id: "e-me", t: "eng.w.me", sub: [en("family-tree", "Family tree: who is who?", 5, { act: 1 }), field("family", 5), field("home", 5), field("food", 5), field("body", 5), field("clothes", 5), field("time", 5), field("hobbies", 5), field("sport", 6), field("health", 6), field("feelings", 7), field("youth", 10), field("consumer", 9)] },
      { id: "e-school", t: "eng.w.school", sub: [field("school", 5), field("usschool", 7), field("education", 9), field("job", 9), field("chart", 8)] },
      { id: "e-town", t: "eng.w.town", sub: [field("town", 5), field("way", 6), field("travel", 6), field("country", 6), field("london", 8), field("metropolis", 11)] },
      { id: "e-nature", t: "eng.w.nature", sub: [field("weather", 5), field("animals", 5), field("desert", 7), field("green", 9)] },
      { id: "e-lands", t: "eng.w.lands", sub: [field("land", 6), field("usa", 7), field("canada", 8), field("australia", 9), field("scotland", 10), field("colonial", 11)] },
      { id: "e-soc", t: "eng.w.soc", sub: [field("history", 6), field("past", 7), field("west2", 8), field("politics", 8), field("identity", 9), field("civilrights", 10), field("values", 10), field("globalisation", 11), field("news-politics", 11), field("future", 11)] },
      { id: "e-media", t: "eng.w.media", sub: [field("culture", 6), field("feast", 6), field("media", 7), field("digital", 8), field("literature", 9), field("musicians", 10), field("filming", 10), field("text-analysis", 11)] },
      { id: "e-lang", t: "eng.w.lang", sub: [field("verbs", 5), field("describe", 5), field("phrasal", 6), field("phrasal2", 7), field("how", 7), field("strong", 8), field("preps", 8), field("report", 9), field("phrasal3", 10), field("trap", 10), field("language", 11), field("linking", 11)] },
      { id: "e-trap", t: "eng.t.trap", sub: [
        en("phrasal-verbs", "call off, put up with", 10),
        en("false-friends", "False friends", 5),
        en("false-friends-2", "actually, eventually", 10)
      ] },
      { id: "e-var", t: "eng.t.var", sub: [
        en("british-american", "British and American English", 8),
        en("australian-english", "Australian English", 9),
        en("scottish-english", "Scottish English", 10),
        en("world-englishes", "World Englishes", 11)
      ] }
    ] }),
    box("sprechen", "eng.s.speak.t", "eng.s.speak", { hub: 1, sub: [
      en("phrases", "Classroom phrases", 5),
      en("travel-phrases", "On the move: useful phrases", 6),
      en("directions", "Asking the way", 6, { act: 1 }),
      en("pictures", "Describing a picture", 6),
      en("work-phrases", "Applying for a job", 9),
      en("discussion", "Discussing and arguing", 10),
      en("small-talk", "Small talk and online meetings", 11)
    ] }),
    box("texte", "eng.s.text.t", "eng.s.text", { hub: 1, sub: [
      en("linking", "however, therefore: linking ideas", 7, null, [
        en("linking-2", "moreover, frankly, all in all", 8)
      ]),
      en("formal-informal", "Formal and informal English", 8, null, [
        en("register", "Formal or informal?", 10)
      ]),
      en("text-talk", "Talking about stories and poems", 9),
      en("novel-film", "Talking about novels and films", 10),
      en("analysis", "Analysing a text, writing a comment", 11),
      en("mediation", "Mediation: from German into English", 11)
    ] }),
    box("praxis", "px.h", "eng.s.px", { hub: 1, sub: [
      { h: ENG + "words.html", ref: 1, t: "en:Word trainer", d: "eng.s.trainer" },
      { h: ENG + "irregular.html", ref: 1, t: "en:Irregular verbs", d: "en.d.irregular", lv: "5" },
      { h: ENG + "irregular-6.html", ref: 1, t: "en:Irregular verbs: go, went, gone", d: "en.d.irregular-6", lv: "6" },
      { h: ENG + "verb-forms.html", ref: 1, t: "en:Verb forms: she goes, she went", d: "en.d.verb-forms", lv: "5" },
      { h: ENG + "a-an.html", ref: 1, t: "en:a or an? one or two?", d: "en.d.a-an", lv: "5" },
      { h: ENG + "places.html", ref: 1, t: "en:Where is the cat? Prepositions", d: "en.d.places", lv: "5" },
      { h: ENG + "directions.html", ref: 1, t: "en:Asking the way", d: "en.d.directions", lv: "6" },
      { h: ENG + "number-writing.html", ref: 1, t: "en:Write the number", d: "en.d.number-writing", lv: "5" },
      { h: ENG + "clock.html", ref: 1, t: "en:What time is it?", d: "en.d.clock", lv: "5" }
    ] }),
    box("tabellen", "tb.h", "eng.s.tb", { tool: 1 }),
    box("trainer", "ia.h", "ia.d", { tool: 1 }),
    box("karte", "menu.map", "eng.s.map", { tool: 1 })
  ].concat([6, 7, 8, 9].map(function (g) {
    // Старые адреса тренажёров по классам: ведут в общий.
    return { h: ENG + "words-" + g + ".html", t: "en:Word trainer", off: true };
  }));

  var SITE = { h: "/index.html", t: "crumb.home", dir: "/", sub: [
    { h: "/lernen/index.html", t: "learn.h", d: "learn.lead", dir: "/lernen/", open: 1, sub: [
      { h: "/lernen/integration/index.html", t: "int.h", d: "learn.int.d", keys: ["learn.int.k"], dir: BASE, sub: COURSE },
      { h: "/lernen/englisch/index.html", t: "eng.h", d: "eng.card", dir: "/lernen/englisch/", sub: ENGLISH },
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
      { h: "/spiele/bergwerk.html", game: 1, t: "bw.h", d: "bw.d", keys: ["bw.lead"], bits: ["Bergwerk Kristalle Steine Fledermaus Labyrinth"] },
      { h: "/spiele/wort.html", game: 1, t: "wt.h", d: "wt.d", keys: ["wt.lead"], bits: ["Wort Wörter erraten Buchstaben Rätsel"] },
      { h: "/spiele/bloecke.html", game: 1, t: "bk.h", d: "bk.d", keys: ["bk.lead", "bk.m.a", "kr.h", "kr.lead"], bits: ["Blöcke Blocks Block Puzzle Kran Container fallende Blöcke"] },
      { h: "/spiele/mahjong.html", game: 1, t: "mj.h", d: "mj.d", keys: ["mj.lead"], bits: ["Mahjong Mahjongg Solitaire"] },
      { h: "/bulls_cows_strategic.html", game: 1, t: "sp.t", d: "sp.d", bits: ["Bulls and Cows"] }
    ] },
    { h: "/about.html", t: "about.h", d: "about.lead" },
    { h: "/neu.html", t: "neu.h", d: "neu.lead" },
    { h: "/feedback.html", t: "fb.h", d: "fb.lead" },
    { h: "/datenschutz.html", t: "dp.h" },
    { h: "/impressum.html", t: "imp.h" },
    { h: "/karte.html", t: "site.map", d: "site.map.d", off: true }
  ] };

  function subs(node) { return node.sub || []; }

  // Большие разделы, у которых есть ступени: уровни курса и классы гимназии. Дерево одно,
  // ступень только отбирает из него: своё сверху, остальное ниже. Без ступени (lv нет) — общее, видно всегда.
  var STUFEN = {};
  STUFEN[BASE] = { tree: COURSE, all: ["a1", "a2", "b1"], by: "st.by.lv", rest: "st.rest.lv" };
  STUFEN[ENG] = { tree: ENGLISH, all: ["5", "6", "7", "8", "9", "10", "11"], by: "st.by.g", rest: "st.rest.g" };
  function branchOf(path) {
    path = path.replace(/^\/[a-z]{2}(?=\/lernen\/(integration|englisch)(\/|$))/, "");
    return Object.keys(STUFEN).filter(function (d) { return (path + "/").indexOf(d) === 0; })[0] || "";
  }
  function saved() { try { return JSON.parse(localStorage.getItem("jasem-stufe") || "{}") || {}; } catch (e) { return {}; } }
  // Выбранная ступень раздела; "" — язык в целом.
  function focus(dir) {
    var v = STUFEN[dir] && saved()[dir];
    return v && STUFEN[dir].all.indexOf(v) >= 0 ? v : "";
  }
  function setFocus(dir, v) {
    var all = saved();
    if (STUFEN[dir].all.indexOf(v) >= 0) all[dir] = v; else delete all[dir];
    try { localStorage.setItem("jasem-stufe", JSON.stringify(all)); } catch (e) {}
  }
  function say(key, vars) { return typeof window.tr === "function" ? window.tr(key, vars) : key; }
  function lvName(v) { return /^\d/.test(v) ? say("eng.class", { n: v }) : v.toUpperCase(); }
  // Название узла словами: ключ надписи, английский текст (en:) или ступень (lv:).
  function label(key) { return key.indexOf("en:") === 0 ? key.slice(3) : key.indexOf("lv:") === 0 ? lvName(key.slice(3)) : say(key); }
  function copy(node, sub) { var out = {}; for (var k in node) out[k] = node[k]; out.sub = sub; return out; }
  // Отбор из дерева: подходящий лист остаётся на своём месте, листы неподходящего поднимаются на его место.
  function pick(list, test) {
    var out = [];
    list.forEach(function (node) {
      if (node.off || node.tool) return;
      var sub = pick(subs(node), test);
      if (!node.h || node.hub) { if (sub.length) out.push(copy(node, sub)); }
      else if (test(node)) out.push(copy(node, sub));
      else out = out.concat(sub);
    });
    return out;
  }
  function split(list, dir) {
    var v = focus(dir);
    if (!v) return { own: list, rest: [] };
    return { own: pick(list, function (n) { return !n.lv || n.lv === v; }), rest: pick(list, function (n) { return n.lv && n.lv !== v; }) };
  }
  // Ступень страницы сайта: { адрес: ступень }.
  var LVS = null;
  function levelOf(path) {
    if (!LVS) {
      LVS = {};
      [COURSE, ENGLISH].forEach(function walk(list) {
        list.forEach(function (n) { if (n.h && !n.ref && n.lv && !/[?#]/.test(n.h)) LVS[bare(url(n.h))] = n.lv; walk(subs(n)); });
      });
    }
    return LVS[bare(path)] || "";
  }
  function url(h) { return h.charAt(0) === "/" ? h : BASE + h; }
  // Адрес для ссылки: без index.html, иначе у страницы для поиска два адреса.
  function link(h) { return url(h).replace(/\/index\.html(?=[?#]|$)/, "/"); }

  // Разделы сайта (узлы с dir).
  var SECTIONS = [];
  (function walk(node) {
    if (node.ref) return;
    if (node.dir) SECTIONS.push(node);
    if (Array.isArray(node.sub) && node.sub !== COURSE && node.sub !== ENGLISH) node.sub.forEach(walk);
  })(SITE);
  function section(dir) { return SECTIONS.filter(function (n) { return n.dir === dir; })[0] || null; }
  // Раздел, в котором лежит страница: самый глубокий подходящий.
  function scope(path) {
    path = path.replace(/^\/[a-z]{2}(?=\/lernen\/((integration|englisch)(\/|$)|grundschule\/))/, "");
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
      if (Array.isArray(node.sub) && node.sub !== COURSE && node.sub !== ENGLISH) node.sub.forEach(function (x) { walk(x, node); });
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
    if (branchOf(path) === ENG) return kin(path);
    var here = bare(path.replace(/^\/[a-z]{2}(?=\/lernen\/(integration|englisch)\/)/, ""));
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

  // Английский: связаны листы одной темы (группы дерева).
  function kin(path) {
    var want = bare(path), out = [];
    (function walk(list, up) {
      list.forEach(function (n) {
        if (out.length || n.ref || n.word) return;
        if (n.h && !n.hub && bare(url(n.h)) === want && up) {
          var links = [];
          (function all(l) { l.forEach(function (x) { if (x.h && !x.word && !x.off && bare(url(x.h)) !== want) links.push({ href: url(x.h), t: x.t, k: x.lv && "lv:" + x.lv }); all(subs(x)); }); })(subs(up));
          if (links.length) out.push({ t: up.t, links: links });
          return;
        }
        walk(subs(n), n.h && !n.hub ? up : n);
      });
    })(ENGLISH, null);
    return out;
  }

  // Все страницы курса подряд в порядке чтения: [адрес, ключ названия, раздел ли это].
  // Ссылки и инструменты в цепочку не входят: у каждой страницы одно место.
  // Если выбрана ступень и открытая страница к ней относится, цепочка идёт по этой ступени.
  function chain() {
    var dir = branchOf(location.pathname) || BASE, v = focus(dir), lv = levelOf(location.pathname);
    var out = [], only = v && (!lv || lv === v);
    (function walk(list) {
      list.forEach(function (node) {
        if (node.ref || node.tool || node.word) return;
        if (node.h && !node.off && !(only && node.lv && node.lv !== v)) out.push([url(node.h), node.t, !!node.hub]);
        walk(subs(node));
      });
    })(STUFEN[dir].tree);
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

  // Тренажёры и схемы раздела (отметка act).
  function acts(dir) {
    var out = [];
    (function walk(list) {
      list.forEach(function (node) { if (node.ref) return; if (node.act) out.push(copy(node, [])); walk(subs(node)); });
    })(STUFEN[dir].tree);
    return out;
  }

  function bare(path) {
    return path.replace(/index\.html$/, "").replace(/\/$/, "");
  }

  // Предки страницы от раздела курса до неё самой. Группа в путь не входит,
  // ссылки (ref) не считаются: крошки ведут к основному месту страницы.
  function trail(path) {
    // У /uk/… и других языков структура та же.
    var want = bare(path.replace(/^\/[a-z]{2}(?=\/lernen\/(integration|englisch)\/)/, ""));
    var found = null;
    (function walk(list, up) {
      list.forEach(function (node) {
        if (found || node.ref) return;
        var line = node.h ? up.concat(node) : up;
        if (node.h && node.h.indexOf("#") < 0 && bare(url(node.h)) === want) { found = line; return; }
        walk(node.sub || [], line);
      });
    })(COURSE.concat(ENGLISH), []);
    return found;
  }

  function text(key) {
    if (key.indexOf("en:") === 0) return " lang=\"en\" dir=\"ltr\">" + key.slice(3);
    if (key.indexOf("lv:") === 0) return ">" + lvName(key.slice(3));
    return key.charAt(0) === ":" ? " lang=\"de\">" + key.slice(1) : " data-i18n=\"" + key + "\">";
  }

  // Лучший результат заданий листа (английский): его пишет js/englisch.js.
  function star(node) {
    if (!node.id) return "";
    try { var p = (JSON.parse(localStorage.getItem("jasem-english") || "{}") || {})["q." + node.id]; } catch (e) {}
    return p == null ? "" : " <i class=\"st-star\">" + (p >= 90 ? "★ " : "") + p + " %</i>";
  }

  function card(node) {
    var up = node.de ? " lang=\"de\">" + node.de : node.k ? text(node.k) : node.lv ? text("lv:" + node.lv) : "";
    return "<a class=\"card learn" + (node.de ? " is-idea" : "") + (node.lv ? " lv-" + node.lv : "") + "\" href=\"" + link(node.h) + "\">" +
      (up ? "<span class=\"kicker\"" + up + "</span>" : "") +
      "<span class=\"title\"" + text(node.t) + star(node) + "</span>" + (node.d ? "<span class=\"text\"" + text(node.d) + "</span>" : "") + "</a>";
  }

  function cards(list) {
    return list.map(function (node) {
      if (node.off) return "";
      var sub = node.sub && node.sub.length ? cards(node.sub) : "";
      return sub ? "<div class=\"branch\">" + card(node) + "<div class=\"branch-next\"><nav class=\"cards\">" + sub + "</nav></div></div>" : card(node);
    }).join("");
  }

  // Содержание раздела: темы — заголовки, листы — карточки, темы слов — короткие ссылки.
  function blocks(list, depth, id) {
    var html = "", run = [];
    function flush() {
      if (!run.length) return;
      html += run[0].word ? "<nav class=\"st-chips\">" + run.map(function (n) {
        return "<a href=\"" + link(n.h) + "\"><span" + text(n.t) + "</span><small>" + lvName(n.lv) + "</small></a>";
      }).join("") + "</nav>" : "<nav class=\"cards lang-pos\">" + cards(run) + "</nav>";
      run = [];
    }
    list.forEach(function (node) {
      if (node.h) { if (run.length && !run[0].word !== !node.word) flush(); run.push(node); return; }
      flush();
      html += "<h" + depth + (id ? " id=\"" + node.id + "\"" : "") + text(node.t) + "</h" + depth + ">" + blocks(node.sub, depth + 1, id);
    });
    flush();
    return html;
  }

  // Своё сверху, остальные ступени — ниже, свёрнуто.
  function rest(dir, html) {
    return html && "<details class=\"st-rest\"><summary data-i18n=\"" + STUFEN[dir].rest + "\"></summary>" + html + "</details>";
  }
  function none(dir) { return "<p class=\"hint\" data-i18n=\"st.none\"></p>"; }

  var TOG = "<button type=\"button\" class=\"map-tog\" aria-expanded=\"false\" data-i18n=\"map.tog\" data-i18n-aria><span aria-hidden=\"true\">▸</span></button>";

  function mapParts(href, list) {
    return (list || []).map(function (part) {
      var sub = mapParts(href, part[2]);
      return "<li>" + (sub ? TOG : "") + "<a href=\"" + link(href + part[0]) + "\"" + text(part[1]) + "</a>" + (sub ? "<ul hidden>" + sub + "</ul>" : "") + "</li>";
    }).join("");
  }

  // /lernen/englisch/ -> lernen-englisch: якорь раздела на странице структуры.
  function mapId(dir) { return dir.replace(/^\/|\/$/g, "").replace(/\//g, "-"); }

  // k — ступень: ссылки ведут на страницы уже с этим отбором; home — страница, где стоят заголовки тем.
  function withK(href, k) {
    if (!k) return href;
    var p = href.split("#");
    return p[0] + (p[0].indexOf("?") < 0 ? "?" : "&") + "k=" + k + (p[1] ? "#" + p[1] : "");
  }
  function map(list, k, home) {
    return list.map(function (node) {
      if (node.off) return "";
      var at = node.hub ? url(node.h) : home || BASE + HOME;
      var sub = (node.h && !k ? mapParts(node.h, node.parts) : "") + map(node.ref ? [] : subs(node), k, at) + (node.dir && STUFEN[node.dir] ? steps(node.dir) : "");
      return "<li" + (node.dir ? " id=\"" + mapId(node.dir) + "\"" : "") + (node.open ? " data-open" : "") + ">" + (sub ? TOG : "") + "<a href=\"" + withK(link(node.h || at + "#" + node.id), k) + "\"" + text(node.t) + "</a>" + (sub ? "<ul hidden>" + sub + "</ul>" : "") + "</li>";
    }).join("");
  }
  // Второй вид того же дерева: по классам или уровням, внутри — те же разделы.
  function steps(dir) {
    var S = STUFEN[dir];
    return "<li class=\"map-by\">" + TOG + "<a href=\"" + dir + "\"" + text(S.by) + "</a><ul hidden>" + S.all.map(function (v) {
      return "<li>" + TOG + "<a href=\"" + dir + "?k=" + v + "\"" + text("lv:" + v) + "</a><ul hidden>" + map(pick(S.tree, function (n) { return !n.lv || n.lv === v; }), v) + "</ul></li>";
    }).join("") + "</ul></li>";
  }

  // Крошки: всё между «Интеграционный курс» и названием страницы строится по дереву.
  function crumb() {
    var line = trail(location.pathname);
    var box = document.querySelector(".crumb");
    if (!line || !box) return;
    var course = box.querySelector("[data-i18n=\"crumb.course\"], [data-i18n=\"crumb.eng\"]");
    var last = box.lastElementChild;
    if (!course || !last || course === last) return;
    while (course.nextSibling && course.nextSibling !== last) box.removeChild(course.nextSibling);
    var gap = "<span aria-hidden=\"true\">/</span>";
    last.insertAdjacentHTML("beforebegin", gap + line.slice(0, -1).map(function (node) {
      return "<a href=\"" + link(node.h) + "\"" + text(node.t) + "</a>" + gap;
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
    // Список и свёрнутый остаток под ним живут в одной обёртке.
    box = box.parentNode;
    function all(on) {
      box.querySelectorAll("li").forEach(function (li) { open(li, on); });
    }
    var first = !box.dataset.fold;
    box.dataset.fold = "1";
    if (first) box.addEventListener("click", function (e) {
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
      if (first) check.addEventListener("change", function () {
        all(check.checked);
        try { localStorage.setItem("jasem-map-open", check.checked ? "1" : "0"); } catch (err) {}
      });
    }
    all(on);
    if (!on) box.querySelectorAll("li[data-open]").forEach(function (li) { open(li, true); });
    // Пришли из меню раздела: раскрыть его и показать.
    var at = first && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (at && box.contains(at)) {
      for (var li = at; li && li !== box; li = li.parentNode) if (li.tagName === "LI") open(li, true);
      at.classList.add("map-here");
      setTimeout(function () { at.scrollIntoView({ block: "start" }); }, 300);
    }
  }

  // Места на страницах: data-struktur="cards" — грамматика курса, "part" — содержание открытого раздела,
  // "acts" — тренажёры курса, "map" — карта раздела, "site" — структура сайта,
  // "step" — всё для выбранной ступени (на главной раздела), "sub" — листы, вложенные в открытую страницу.
  function fill() {
    var dir = branchOf(location.pathname), line = trail(location.pathname), node = line && line[line.length - 1];
    document.querySelectorAll("[data-struktur]").forEach(function (box) {
      var kind = box.getAttribute("data-struktur"), s;
      if (kind === "cards" || kind === "part") {
        s = split(kind === "cards" ? GRAMMAR : subs(node || {}), dir);
        box.innerHTML = (blocks(s.own, 2, true) || none()) + rest(dir, blocks(s.rest, 2, false));
      } else if (kind === "acts") {
        s = split(acts(dir), dir);
        box.innerHTML = cards(s.own) + rest(dir, s.rest.length ? "<nav class=\"cards\">" + cards(s.rest) + "</nav>" : "");
      } else if (kind === "map" || kind === "site") {
        var old = box.parentNode.querySelector(".st-rest");
        if (old) old.remove();
        if (kind === "site") box.innerHTML = map(SITE.sub);
        else {
          var v = focus(dir);
          s = split(STUFEN[dir].tree, dir);
          box.innerHTML = map(s.own, v) + (v ? "" : steps(dir));
          if (v) box.insertAdjacentHTML("afterend", rest(dir, "<ul>" + map(s.rest) + "</ul>"));
        }
        foldMap(box);
        if (kind === "map" && focus(dir)) box.querySelectorAll(":scope > li > .map-tog[aria-expanded=false]").forEach(function (b) { b.click(); });
      } else if (kind === "step") {
        var k = focus(dir);
        box.innerHTML = k ? "<h2" + text("lv:" + k) + "</h2><p class=\"hint\" data-i18n=\"st.step\"></p>" + pick(STUFEN[dir].tree, function (n) { return n.lv === k; }).map(function (part) {
          return "<details class=\"st-part\" open><summary" + text(part.t) + "</summary>" + (part.hub ? blocks(part.sub, 3, false) : "<nav class=\"cards\">" + card(part) + "</nav>") + "</details>";
        }).join("") : "";
      } else if (kind === "sub") {
        box.querySelectorAll("[data-st]").forEach(function (x) { x.remove(); });
        if (node) box.insertAdjacentHTML("afterbegin", cards(node.sub || []));
      }
    });
  }
  // Готовые карточки в самой странице (Числа и время, Практика): свои вперёд, чужие ступени ниже и тише.
  function sortReady(dir) {
    var v = focus(dir);
    document.querySelectorAll("main nav.cards:not([data-struktur])").forEach(function (nav) {
      if (nav.closest("[data-struktur], .su-hits")) return;
      Array.prototype.forEach.call(nav.children, function (c, i) { if (!c.dataset.nr) c.dataset.nr = i + 1; });
      Array.prototype.slice.call(nav.children).map(function (c) {
        var lv = (/(?:^| )lv-(\w+)/.exec(c.className) || [])[1];
        c.classList.toggle("st-off", !!(v && lv && lv !== v));
        return c;
      }).sort(function (a, b) { return a.classList.contains("st-off") - b.classList.contains("st-off") || a.dataset.nr - b.dataset.nr; }).forEach(function (c) { nav.appendChild(c); });
    });
  }
  // Полоса выбора: язык в целом или одна ступень. Стоит на главной раздела, на его разделах и инструментах
  // и там, где страница просит сама (data-stufe).
  function bar(dir) {
    var line = trail(location.pathname), node = line && line[line.length - 1];
    var top = bare(location.pathname.replace(/^\/[a-z]{2}(?=\/lernen\/(integration|englisch)\/)/, "")) === bare(dir);
    var main = document.querySelector("main");
    if (!main) return;
    var want = top || document.querySelector("[data-stufe]") || (node && (node.hub || node.tool) && (document.querySelector("[data-struktur], #tb-host") || main.querySelector(".card[class*=\" lv-\"]")));
    if (!want) {
      // Лист английского: его класс, ссылка на раздел с этим отбором.
      if (dir === ENG && node && node.lv && line.length > 1) {
        var lead = main.querySelector(".lead");
        if (lead) lead.insertAdjacentHTML("beforebegin", "<p class=\"st-at\"><a href=\"" + withK(url(line[0].h), node.lv) + "\"" + text("lv:" + node.lv) + "</a></p>");
      }
      return;
    }
    var S = STUFEN[dir], nav = document.createElement("div");
    nav.className = "st-bar"; nav.setAttribute("role", "group"); nav.setAttribute("aria-label", say("st.l"));
    [""].concat(S.all).forEach(function (v) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = v ? (dir === ENG ? v : lvName(v)) : say("st.all"); b.dataset.v = v;
      if (v) b.setAttribute("aria-label", lvName(v));
      b.addEventListener("click", function () {
        setFocus(dir, v); press(); refresh(dir);
        document.dispatchEvent(new CustomEvent("stufe", { detail: v }));
      });
      nav.appendChild(b);
      if (!v && dir === ENG) { var w = document.createElement("span"); w.textContent = say("st.class"); nav.appendChild(w); }
    });
    function press() { nav.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === focus(dir) ? "true" : "false"); }); }
    press();
    var after = main.querySelector(".lead") || main.querySelector("h1");
    if (after) after.after(nav); else main.prepend(nav);
  }
  // Надписи после перерисовки ставим сами: общий проход i18n.js уже был.
  function refresh(dir) {
    fill();
    sortReady(dir);
    document.querySelectorAll("[data-struktur] [data-i18n], .st-rest [data-i18n]").forEach(function (el) {
      var value = say(el.getAttribute("data-i18n"));
      if (el.hasAttribute("data-i18n-aria")) el.setAttribute("aria-label", value); else el.textContent = value;
    });
  }
  // Вход со ступени: ?k=6 или старый якорь #g6; ?k=all — язык в целом. Из адреса убираем, чтобы выбор можно было сменить.
  function enter(dir) {
    var k = "", hash = location.hash;
    try { k = new URLSearchParams(location.search).get("k") || ""; } catch (e) {}
    var g = dir === ENG && /^#g(\d+)$/.exec(hash);
    if (g) { k = g[1]; hash = ""; }
    if (!k) return;
    setFocus(dir, k);
    var q = new URLSearchParams(location.search);
    q.delete("k");
    try { history.replaceState(history.state, "", location.pathname + (q.toString() ? "?" + q : "") + hash); } catch (e) {}
  }
  // То же содержание строкой, для готового HTML (.github/baum.js): без скриптов в странице должны быть ссылки.
  function html(kind, path) {
    var dir = branchOf(path), line = trail(path), node = line && line[line.length - 1];
    return kind === "cards" ? blocks(GRAMMAR, 2, true) : kind === "part" ? blocks(subs(node || {}), 2, true) : kind === "acts" ? cards(acts(dir)) :
      kind === "map" ? map(STUFEN[dir].tree) : kind === "sub" && node ? cards(subs(node)) : "";
  }
  function start() {
    var dir = branchOf(location.pathname);
    if (dir) bar(dir);
    if (dir) refresh(dir); else fill();
    crumb();
  }

  // Листы английского по классам: для сборки страниц и счёта. Вид: g — грамматика, w — остальное, a — тренажёр.
  function plan() {
    var by = {};
    STUFEN[ENG].all.forEach(function (g) { by[g] = { g: +g, s: [] }; });
    (function walk(list, gram) {
      list.forEach(function (n) {
        if (n.id && n.h && n.lv && !n.ref) by[n.lv].s.push([n.id, n.t.slice(3), n.act ? "a" : gram ? "g" : "w"]);
        walk(subs(n), gram || n.h === ENG + "grammatik.html");
      });
    })(ENGLISH, false);
    return STUFEN[ENG].all.map(function (g) { return by[g]; });
  }
  // Тема листа английского — ключ надписи группы, где он стоит: поиск находит лист и по ней.
  function topicOf(path) {
    var want = bare(path), found = "";
    (function walk(list, up) { list.forEach(function (n) { if (n.id && n.h && !n.word && bare(url(n.h)) === want) found = up; walk(subs(n), n.h && !n.hub ? up : n.t); }); })(ENGLISH, "");
    return found;
  }
  // Темы слов английского: [тема, класс, название группы].
  function fields() {
    var out = [];
    (function walk(list, up) { list.forEach(function (n) { if (n.word) out.push([n.word, n.lv, up]); walk(subs(n), n.h ? up : n.t); }); })(ENGLISH, "");
    return out;
  }

  window.STRUKTUR = { html: html, site: SITE, scope: scope, section: section, pages: pages, files: files, mapId: mapId, course: COURSE, grammar: GRAMMAR, chain: chain, trail: trail, tables: tables, related: related,
    english: ENGLISH, plan: plan, fields: fields, topic: topicOf, focus: focus, branch: branchOf, level: levelOf, lvName: lvName, label: label };
  var dirNow = branchOf(location.pathname);
  if (dirNow) enter(dirNow);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
