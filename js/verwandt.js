/*
 * Семья: кто кому кто. Люди, связи между ними и слова для каждой связи.
 *
 * Путь от человека к человеку записан буквами:
 *   P — родитель, C — ребёнок, B — брат или сестра, S — муж или жена.
 * «SB» — брат или сестра мужа (жены), «PBC» — двоюродные.
 *
 * Ключ слова: путь . пол того, о ком речь . пол посредника (первого человека на пути).
 * Посредник нужен другим языкам: свёкор и тесть по-немецки одно слово. Если он
 * ничего не меняет, строка записана без него.
 * Строка: de | ru | uk | ar | sy | ku | tr
 */
(function (root) {
  // a — место в ряду, g — поколение, f — ветка семьи (цвет карточки).
  var PEOPLE = {
    karl:   { n: "Karl",   s: "m", a: 0,   g: 0, f: 1 },
    peter:  { n: "Peter",  s: "m", a: 1,   g: 0, f: 1 },
    helga:  { n: "Helga",  s: "f", a: 2,   g: 0, f: 1 },
    hans:   { n: "Hans",   s: "m", a: 3,   g: 0, f: 2 },
    renate: { n: "Renate", s: "f", a: 4,   g: 0, f: 2 },
    dieter: { n: "Dieter", s: "m", a: 5,   g: 0, f: 2 },
    lina:   { n: "Lina",   s: "f", a: 1,   g: 1, f: 1 },
    markus: { n: "Markus", s: "m", a: 2,   g: 1, f: 1 },
    anna:   { n: "Anna",   s: "f", a: 3,   g: 1, f: 2 },
    julia:  { n: "Julia",  s: "f", a: 4,   g: 1, f: 2 },
    thomas: { n: "Thomas", s: "m", a: 5,   g: 1, f: 3 },
    leon:   { n: "Leon",   s: "m", a: 2.5, g: 2, f: 4 },
    mia:    { n: "Mia",    s: "f", a: 4.5, g: 2, f: 5 }
  };
  // Пары и их дети; последние две строки — братья и сёстры, чьих родителей на схеме нет.
  var COUPLES = [
    ["peter", "helga", ["lina", "markus"]],
    ["hans", "renate", ["anna", "julia"]],
    ["markus", "anna", ["leon"]],
    ["julia", "thomas", ["mia"]]
  ];
  var SIBS = [["karl", "peter"], ["renate", "dieter"]];

  var WORDS = {
    "S.m": "der Ehemann | муж | чоловік | الزوج | الجوز | مێرد | koca, eş",
    "S.f": "die Ehefrau | жена | дружина | الزوجة | المَرَة | ژن | karı, eş",
    "P.m": "der Vater | отец | батько | الأب | الأب | باوک | baba",
    "P.f": "die Mutter | мать | мати | الأم | الأم | دایک | anne",
    "C.m": "der Sohn | сын | син | الابن | الابن | کوڕ | oğul",
    "C.f": "die Tochter | дочь | донька | الابنة | البنت | کچ | kız",
    "B.m": "der Bruder | брат | брат | الأخ | الأخ | برا | erkek kardeş",
    "B.f": "die Schwester | сестра | сестра | الأخت | الأخت | خوشک | kız kardeş",

    "PP.m": "der Großvater | дедушка | дідусь | الجد | الجد | باپیر | dede",
    "PP.f.m": "die Großmutter | бабушка | бабуся | الجدة | الستّ | داپیر | babaanne",
    "PP.f.f": "die Großmutter | бабушка | бабуся | الجدة | الستّ | داپیر | anneanne",
    "CC.m.m": "der Enkel | внук | онук | الحفيد | الحفيد | کوڕەزا | torun",
    "CC.m.f": "der Enkel | внук | онук | الحفيد | الحفيد | کچەزا | torun",
    "CC.f.f": "die Enkelin | внучка | онучка | الحفيدة | الحفيدة | کچەزا | torun",
    "PB.m.m": "der Onkel | дядя | дядько | العم | العم | مام | amca",
    "PB.m.f": "der Onkel | дядя | дядько | الخال | الخال | خاڵ | dayı",
    "PB.f.m": "die Tante | тётя | тітка | العمة | العمة | پوور | hala",
    "PB.f.f": "die Tante | тётя | тітка | الخالة | الخالة | پوور | teyze",
    "BC.m.m": "der Neffe | племянник | племінник | ابن الأخ | ابن الأخ | برازا | yeğen",
    "BC.m.f": "der Neffe | племянник | племінник | ابن الأخت | ابن الأخت | خوشکەزا | yeğen",
    "BC.f.m": "die Nichte | племянница | племінниця | ابنة الأخ | بنت الأخ | برازا | yeğen",
    "BC.f.f": "die Nichte | племянница | племінниця | ابنة الأخت | بنت الأخت | خوشکەزا | yeğen",
    "PBC.m": "der Cousin | двоюродный брат | двоюрідний брат | ابن الخالة | ابن الخالة | پوورزا | kuzen",
    "PBC.f": "die Cousine | двоюродная сестра | двоюрідна сестра | ابنة الخالة | بنت الخالة | پوورزا | kuzen",
    "PPB.m.m": "der Großonkel | двоюродный дедушка | двоюрідний дідусь | عم الأب | عم الأب | مامی باوک | babanın amcası",
    "PPB.m.f": "der Großonkel | двоюродный дедушка | двоюрідний дідусь | خال الأم | خال الأم | خاڵی دایک | annenin dayısı",
    "BCC.m.m": "der Großneffe | внучатый племянник | внучатий племінник | حفيد الأخ | حفيد الأخ | نەوەی برا | yeğenin oğlu",
    "BCC.m.f": "der Großneffe | внучатый племянник | внучатий племінник | حفيد الأخت | حفيد الأخت | نەوەی خوشک | yeğenin oğlu",
    "BCC.f.f": "die Großnichte | внучатая племянница | внучата племінниця | حفيدة الأخت | حفيدة الأخت | نەوەی خوشک | yeğenin kızı",

    "SP.m.m": "der Schwiegervater | свёкор | свекор | والد الزوج، الحمو | الحما | خەزوور | kayınpeder",
    "SP.m.f": "der Schwiegervater | тесть | тесть | والد الزوجة، الحمو | الحما | خەزوور | kayınpeder",
    "SP.f.m": "die Schwiegermutter | свекровь | свекруха | والدة الزوج، الحماة | الحماية | خەسوو | kayınvalide",
    "SP.f.f": "die Schwiegermutter | тёща | теща | والدة الزوجة، الحماة | الحماية | خەسوو | kayınvalide",
    "CS.m": "der Schwiegersohn | зять | зять | الصهر | الصهر | زاوا | damat",
    "CS.f": "die Schwiegertochter | невестка, сноха | невістка | الكنّة | الكنّة | بووک | gelin",
    "SB.m.m": "der Schwager | деверь | дівер | أخو الزوج | أخو الجوز | هێوەر | kayınbirader",
    "SB.m.f": "der Schwager | шурин | шурин | أخو الزوجة | أخو المَرَة | ژنبرا | kayınbirader",
    "SB.f.m": "die Schwägerin | золовка | зовиця | أخت الزوج | أخت الجوز | دش | görümce",
    "SB.f.f": "die Schwägerin | свояченица | своячка | أخت الزوجة | أخت المَرَة | ژنخوشک | baldız",
    "BS.m": "der Schwager | зять | зять | زوج الأخت | جوز الأخت | مێردی خوشک | enişte",
    "BS.f": "die Schwägerin | невестка | невістка, братова | زوجة الأخ | مرت الأخ | براژن | yenge",
    "SBS.m": "der Schwippschwager | свояк | свояк | العديل | العديل | ئاوەڵزاوا | bacanak",
    "PBS.m": "der Onkel | дядя | дядько | زوج الخالة | جوز الخالة | مێردی پوور | enişte",
    "SBC.m": "der Neffe | племянник | племінник | ابن أخت الزوجة | ابن أخت المَرَة | کوڕی ژنخوشک | yeğen",
    "SBC.f": "die Nichte | племянница | племінниця | ابنة أخت الزوجة | بنت أخت المَرَة | کچی ژنخوشک | yeğen",

    "CSP.m.m": "der Vater der Schwiegertochter | сват | сват | والد الكنّة | أبو الكنّة | باوکی بووک | dünür",
    "CSP.m.f": "der Vater des Schwiegersohns | сват | сват | والد الصهر | أبو الصهر | باوکی زاوا | dünür",
    "CSP.f.m": "die Mutter der Schwiegertochter | сватья | сваха | والدة الكنّة | أم الكنّة | دایکی بووک | dünür",
    "CSP.f.f": "die Mutter des Schwiegersohns | сватья | сваха | والدة الصهر | أم الصهر | دایکی زاوا | dünür",
    "SPB.m.m": "der Onkel des Ehemanns | дядя мужа | дядько чоловіка | عم الزوج | عم الجوز | مامی مێرد | eşin amcası",
    "SPB.m.f": "der Onkel der Ehefrau | дядя жены | дядько дружини | خال الزوجة | خال المَرَة | خاڵی ژن | eşin dayısı",
    "BCS.f": "die Ehefrau des Neffen | жена племянника | дружина племінника | زوجة ابن الأخ | مرت ابن الأخ | ژنی برازا | yeğenin karısı",
    "BCS.m": "der Ehemann der Nichte | муж племянницы | чоловік племінниці | زوج ابنة الأخت | جوز بنت الأخت | مێردی خوشکەزا | yeğenin kocası"
  };

  // Уровни: 1 кровное, 2 супруги, 3 через брак, 4 немецкий говорит описательно.
  var LEVEL = {
    P: 1, C: 1, B: 1, PP: 1, CC: 1, PB: 1, BC: 1, PBC: 1, PPB: 1, BCC: 1,
    S: 2,
    SP: 3, CS: 3, SB: 3, BS: 3, SBS: 3, PBS: 3, SBC: 3,
    CSP: 4, SPB: 4, BCS: 4
  };
  var LANGS = ["de", "ru", "uk", "ar", "sy", "ku", "tr"];

  var next = {};
  Object.keys(PEOPLE).forEach(function (id) { next[id] = []; });
  function tie(a, b, there, back) {
    next[a].push([b, there]);
    next[b].push([a, back]);
  }
  COUPLES.forEach(function (c) {
    tie(c[0], c[1], "S", "S");
    c[2].forEach(function (kid, i) {
      tie(c[0], kid, "C", "P");
      tie(c[1], kid, "C", "P");
      c[2].slice(i + 1).forEach(function (other) { tie(kid, other, "B", "B"); });
    });
  });
  SIBS.forEach(function (p) { tie(p[0], p[1], "B", "B"); });

  // Кратчайший путь: [[кто, буква], …].
  function path(from, to) {
    var seen = {};
    var line = [[from, []]];
    seen[from] = 1;
    while (line.length) {
      var cur = line.shift();
      if (cur[0] === to) return cur[1];
      next[cur[0]].forEach(function (step) {
        if (seen[step[0]]) return;
        seen[step[0]] = 1;
        line.push([step[0], cur[1].concat([step])]);
      });
    }
    return [];
  }

  function word(code, sex, via) {
    var row = WORDS[code + "." + sex + "." + via] || WORDS[code + "." + sex];
    if (!row) return null;
    var out = {};
    row.split(" | ").forEach(function (text, i) { out[LANGS[i]] = text; });
    return out;
  }

  // Кто человек to для человека from.
  function kin(from, to) {
    var steps = path(from, to);
    var code = steps.map(function (s) { return s[1]; }).join("");
    var words = steps.length ? word(code, PEOPLE[to].s, PEOPLE[steps[0][0]].s) : null;
    return { code: code, steps: steps, words: words, level: words ? LEVEL[code] : 0 };
  }

  function of(name) {
    return /[sxzß]$/.test(name) ? name + "’" : name + "s";
  }

  // Готовое немецкое предложение: «Lina ist die Schwägerin von Anna.»
  function satz(from, to) {
    var k = kin(from, to);
    if (!k.words) return "";
    var me = PEOPLE[from].n;
    var he = PEOPLE[to].n + " ist ";
    var first = PEOPLE[k.steps[0][0]].s;
    var art = PEOPLE[to].s === "m";
    if (k.code === "SPB") return he + "der Onkel von " + of(me) + " " + (first === "m" ? "Ehemann" : "Ehefrau") + ".";
    if (k.code === "CSP") return he + (art ? "der Vater" : "die Mutter") + " von " + of(me) + " " + (first === "m" ? "Schwiegertochter" : "Schwiegersohn") + ".";
    if (k.code === "BCS") return he + (art ? "der Ehemann von " + of(me) + " Nichte." : "die Ehefrau von " + of(me) + " Neffen.");
    return he + k.words.de + " von " + me + ".";
  }

  var api = { people: PEOPLE, couples: COUPLES, sibs: SIBS, kin: kin, satz: satz, word: word, words: WORDS };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.VERWANDT = api;
})(typeof window !== "undefined" ? window : this);
