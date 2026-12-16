/*
 * Проверка числа, написанного словом. Нужен ZahlText (js/zahl-text.js). Без DOM.
 *
 *   ZahlPruef.words(digits, kind)        -> варианты записи, первый — основной
 *   ZahlPruef.check(text, digits, kind)  -> { ok, notes: ["order", …], words }
 *   ZahlPruef.ord(word)                  -> "drei" -> "dritte"
 *   ZahlPruef.split(word)                -> [[кусок, "u" | "t" | "h" | ""], …] для подсветки
 *
 * kind: "card" — сколько, "jahr" — год, "ord" — порядковое.
 * notes — ключи объяснений zw.e.*. Ошибка узнаётся так: правило исправляет ответ,
 * и если после исправлений он совпал с верным, значит нарушены именно эти правила.
 */
(function (root) {
  "use strict";
  var ZT = typeof require === "function" && typeof module === "object" ? require("./zahl-text.js") : root.ZahlText;

  var UNIT = "(eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun)";
  var TEN = "(zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig)";
  var ORD = { eins: "erste", drei: "dritte", sieben: "siebte", acht: "achte" };

  function ord(word) {
    var m = /(eins|drei|sieben|acht)$/.exec(word);
    if (m) return word.slice(0, -m[1].length) + ORD[m[1]];
    return word + (/(zig|ßig|hundert|tausend)$/.test(word) ? "ste" : "te");
  }

  function words(d, kind) {
    var out;
    if (kind === "jahr" && +d >= 1100 && +d <= 1999) {
      var rest = +d % 100;
      out = [ZT.de(String(Math.floor(d / 100)))[0].de + "hundert" + (rest ? ZT.de(String(rest))[0].de : "")];
    } else {
      out = ZT.de(d).map(function (x) { return x.de; });
    }
    return kind === "ord" ? out.map(ord) : out;
  }

  // Равноправные записи сводятся к одной: (ein)hundert, (ein)tausend, hundert(und)eins, siebente.
  function canon(s) {
    return s
      .replace(/(^|\s|tausend)ein(?=hundert|tausend)/g, "$1")
      .replace(/(hundert|tausend)und(?=(?:eins?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|erste|zweite|dritte|siebte|achte)(?:te)?$)/, "$1")
      .replace(/siebente$/, "siebte");
  }

  function umlaut(s) {
    return s.replace(/fuenf/gi, "fünf").replace(/zwoelf/gi, "zwölf").replace(/dreissig/gi, "dreißig");
  }

  var FIX = [
    ["uml", function (s) { return s.replace(/funf/gi, "fünf").replace(/zwolf/gi, "zwölf"); }],
    ["case", function (s) {
      return s.toLowerCase().replace(/milli(?=on|arde)/g, "Milli");
    }],
    ["mil", function (s) {
      return s.replace(/\beins?\s*(?=Milli)/, "eine ")
        .replace(/Million(?!en)/g, function (w, i, all) { return /(^|\s)eine\s*$/.test(all.slice(0, i)) ? w : "Millionen"; })
        .replace(/Milliarde(?!n)/g, function (w, i, all) { return /(^|\s)eine\s*$/.test(all.slice(0, i)) ? w : "Milliarden"; })
        .replace(/((?:^|\s)eine\s*)(Million|Milliarde)(?:en|n)/g, "$1$2");
    }],
    ["space", function (s) {
      if (!/Milli/.test(s)) return s.replace(/[\s-]+/g, "");
      return s;
    }],
    ["mspace", function (s) {
      if (!/Milli/.test(s)) return s;
      return s.replace(/[\s-]+/g, "").replace(/(Million(?:en)?|Milliarden?)/g, " $1 ").trim().replace(/\s+/g, " ");
    }],
    ["v", function (s) { return s.replace(/fier/g, "vier"); }],
    ["ig", function (s) { return s.replace(/(z|ß|s)(?:ich|ik|isch|ieg)(?=$|ste$)/g, "$1ig"); }],
    ["drei", function (s) { return s.replace(/drei(?:z|s|ßz)ig/g, "dreißig"); }],
    ["zwan", function (s) { return s.replace(/(?:zwei|zwan|zwanz|zwen)(?:z|s|t)ig/g, "zwanzig"); }],
    ["zehn", function (s) { return s.replace(/(?:zehen|zeen|zen)/g, "zehn"); }],
    ["sechs", function (s) { return s.replace(/sechs(?=zehn|zig)/g, "sech"); }],
    ["sieb", function (s) { return s.replace(/sieben(?=zehn|zig)/g, "sieb"); }],
    ["eins", function (s) { return s.replace(/eins(?=und|hundert|tausend)/g, "ein"); }],
    ["order", function (s) {
      return s.replace(new RegExp(TEN + "(?:und)?" + UNIT + "(?!und|hundert|zehn|zig)", "g"), function (m, t, u) {
        return (u === "eins" ? "ein" : u) + "und" + t;
      });
    }],
    ["und", function (s) {
      return s.replace(new RegExp(UNIT + TEN, "g"), function (m, u, t) { return (u === "eins" ? "ein" : u) + "und" + t; });
    }],
    ["eins2", function (s) { return s.replace(/ein$/, "eins"); }]
  ];

  // Порядковые: сначала артикль и точка долой, потом четыре особых, потом окончание.
  var FIX_ORD = [
    ["ordx", function (s) {
      return s.replace(/(?:einste|einste|einte|eintste)$/, "erste").replace(/(?:dreite|dreiste|dritte?)$/, "dritte")
        .replace(/(?:siebenste|siebste)$/, "siebte").replace(/(?:achtte|achtste)$/, "achte");
    }],
    ["ord", function (s) {
      var base = s.replace(/(?:ste|te|st|t)$/, "");
      var both = [s, base].filter(function (x) {
        return /(?:eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|zig|ßig|hundert|tausend)$/.test(x);
      });
      if (!both.length) return s;
      return ord(both[0].replace(/ein$/, "eins"));
    }]
  ];

  function check(text, d, kind) {
    var want = words(d, kind);
    var good = want.map(canon);
    var s = String(text == null ? "" : text).trim().replace(/\s+/g, " ").replace(/[.!]+$/, "");
    if (kind === "ord") s = s.replace(/^(der|die|das)\s+/i, "");
    function hit() { return good.indexOf(canon(s)) >= 0; }
    var res = { ok: false, notes: [], words: want };
    var plain = umlaut(s);
    if (plain !== s) { s = plain; res.notes.push("uml"); }
    if (hit()) { res.ok = true; return res; }
    if (kind === "jahr" && ZT.de(d).some(function (x) { return canon(x.de) === canon(s.toLowerCase()); })) {
      res.notes.push("jahr");
      return res;
    }
    (kind === "ord" ? FIX.concat(FIX_ORD) : FIX).some(function (rule) {
      var next = rule[1](s);
      if (next === s) return false;
      s = next;
      if (res.notes.indexOf(rule[0]) < 0) res.notes.push(rule[0]);
      return hit();
    });
    if (!hit()) res.notes = ["gen"];
    return res;
  }

  function split(word) {
    var out = [];
    var re = /Million(?:en)?|Milliarden?|hundert(?:ste)?|tausend(?:ste)?|und(?=zwan|drei|vier|fünf|sech|sieb|acht|neun)|(?:zwan|vier|fünf|sech|sieb|acht|neun)zig(?:ste)?|dreißig(?:ste)?/g;
    var at = 0, m;
    while ((m = re.exec(word))) {
      if (m.index > at) out.push([word.slice(at, m.index), "u"]);
      out.push([m[0], /^und$/.test(m[0]) ? "" : /ig(ste)?$/.test(m[0]) ? "t" : "h"]);
      at = m.index + m[0].length;
    }
    if (at < word.length) out.push([word.slice(at), "u"]);
    return out;
  }

  var api = { words: words, check: check, ord: ord, split: split };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ZahlPruef = api;
})(typeof window !== "undefined" ? window : this);
