/*
 * Как сказать время по-немецки. Без DOM: работает и в браузере, и в node.
 *
 *   UhrText.say(h, m) -> [{de, kind, rule}, ...]
 *     h 0..23, m 0..59
 *     kind: "col"   — разговорно, основной вариант
 *           "alt"   — разговорно, тоже говорят
 *           "exact" — разговорно, точно по минутам
 *           "reg"   — регионально (восток и юг)
 *           "day"   — разговорно, с частью суток
 *           "off"   — официально, 24 часа
 *     off: true — эта же строка и официальный вариант (3:00 — drei Uhr)
 *     rule: id раздела на листе «Часы» (uh.col, uh.halb, uh.reg, uh.day, uh.off)
 *   UhrText.word(n)      число словом: 21 -> "einundzwanzig"
 *   UhrText.official(h, m) -> "vierzehn Uhr dreißig"
 *
 * Правила здесь те же, что на листе lernen/integration/uhr/index.html.
 * Каждая фраза таблиц листа должна получаться отсюда для своего времени:
 * правишь круг здесь — правь и таблицу на листе.
 */
(function (root) {
  "use strict";

  var UNITS = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun",
    "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  var TENS = {20: "zwanzig", 30: "dreißig", 40: "vierzig", 50: "fünfzig"};

  // часть суток по часу 0..23
  var DAY_PARTS = [
    [0, 5, "nachts"], [5, 10, "morgens"], [10, 12, "vormittags"], [12, 14, "mittags"],
    [14, 18, "nachmittags"], [18, 22, "abends"], [22, 24, "nachts"]
  ];

  function word(n) {
    if (n < 20) return UNITS[n];
    var u = n % 10, t = n - u;
    if (!u) return TENS[t];
    return (u === 1 ? "ein" : UNITS[u]) + "und" + TENS[t];
  }

  // число перед «Uhr»: 1 -> "ein"
  function uhrWord(n) {
    return n === 1 ? "ein" : word(n);
  }

  function minutes(n) {
    return n === 1 ? "eine Minute" : word(n) + " Minuten";
  }

  // час на циферблате 1..12 словом
  function dial(h) {
    var x = h % 12;
    return word(x === 0 ? 12 : x);
  }

  function dialUhr(h) {
    var x = h % 12;
    return uhrWord(x === 0 ? 12 : x) + " Uhr";
  }

  function official(h, m) {
    return uhrWord(h) + " Uhr" + (m ? " " + word(m) : "");
  }

  function dayPart(h) {
    for (var i = 0; i < DAY_PARTS.length; i++) {
      if (h >= DAY_PARTS[i][0] && h < DAY_PARTS[i][1]) return DAY_PARTS[i][2];
    }
    return "";
  }

  /*
   * Разговорный круг по минутам. Каждая строка — минута или диапазон [from, to]
   * и фразы: H — этот час, N — следующий, {n} — минуты от якоря.
   * kind первой фразы — "col", дальше как указано.
   */
  var CIRCLE = [
    [0, 0, [["col", "H Uhr"], ["alt", "H"], ["alt", "genau H"], ["alt", "Punkt H"]]],
    [1, 4, [["col", "kurz nach H"], ["exact", "{m} nach H"]]],
    [5, 5, [["col", "fünf nach H"]]],
    [6, 9, [["exact", "{m} nach H"]]],
    [10, 10, [["col", "zehn nach H"]]],
    [11, 14, [["exact", "{m} nach H"]]],
    [15, 15, [["col", "Viertel nach H"], ["reg", "viertel N"]]],
    [16, 19, [["exact", "{m} nach H"]]],
    [20, 20, [["col", "zwanzig nach H"], ["alt", "zehn vor halb N"]]],
    [21, 24, [["exact", "{m} nach H"], ["exact", "{30-m} vor halb N"]]],
    [25, 25, [["col", "fünf vor halb N"]]],
    [26, 29, [["col", "kurz vor halb N"], ["exact", "{30-m} vor halb N"]]],
    [30, 30, [["col", "halb N"]]],
    [31, 34, [["col", "kurz nach halb N"], ["exact", "{m-30} nach halb N"]]],
    [35, 35, [["col", "fünf nach halb N"]]],
    [36, 39, [["exact", "{m-30} nach halb N"], ["exact", "{60-m} vor N"]]],
    [40, 40, [["col", "zwanzig vor N"], ["alt", "zehn nach halb N"]]],
    [41, 44, [["exact", "{60-m} vor N"], ["exact", "{m-30} nach halb N"]]],
    [45, 45, [["col", "Viertel vor N"], ["reg", "dreiviertel N"]]],
    [46, 49, [["exact", "{60-m} vor N"]]],
    [50, 50, [["col", "zehn vor N"]]],
    [51, 54, [["exact", "{60-m} vor N"]]],
    [55, 55, [["col", "fünf vor N"]]],
    [56, 59, [["col", "kurz vor N"], ["exact", "{60-m} vor N"]]]
  ];

  function fill(tpl, h, m) {
    var amount = null;
    var text = tpl.replace(/\{(m|30-m|m-30|60-m)\}/, function (all, k) {
      amount = k === "m" ? m : k === "30-m" ? 30 - m : k === "m-30" ? m - 30 : 60 - m;
      return "\u0000";
    });
    text = text.replace(/\bH Uhr\b/, dialUhr(h))
      .replace(/\bH\b/, dial(h))
      .replace(/\bN\b/, dial(h + 1));
    if (amount == null) return [text];
    // короткая форма «sieben nach drei» и полная «sieben Minuten nach drei»
    var out = [];
    if (amount > 1) out.push(text.replace("\u0000", word(amount)));
    out.push(text.replace("\u0000", minutes(amount)));
    return out;
  }

  function ruleOf(kind, de) {
    if (kind === "reg") return "uh.reg";
    if (kind === "off") return "uh.off";
    if (kind === "day") return "uh.day";
    return /\bhalb\b/.test(de) ? "uh.halb" : "uh.col";
  }

  function say(h, m) {
    h = ((+h % 24) + 24) % 24;
    m = ((+m % 60) + 60) % 60;
    var list = [];
    var seen = {};
    function add(kind, de) {
      if (seen[de]) {
        // «drei Uhr» в 3:00 — и разговорно, и официально: одна строка с пометкой
        if (kind === "off") seen[de].off = true;
        return;
      }
      var item = {de: de, kind: kind, rule: ruleOf(kind, de)};
      if (kind === "off") item.off = true;
      seen[de] = item;
      list.push(item);
    }
    var row = null;
    for (var i = 0; i < CIRCLE.length; i++) {
      if (m >= CIRCLE[i][0] && m <= CIRCLE[i][1]) { row = CIRCLE[i]; break; }
    }
    var main = null;
    row[2].forEach(function (pair) {
      fill(pair[1], h, m).forEach(function (de) {
        add(pair[0], de);
        if (!main && pair[0] !== "reg") main = de;
      });
    });
    // с частью суток: к основному варианту
    if (h === 0 && m === 0) add("day", "Mitternacht");
    else if (h === 12 && m === 0) add("day", "zwölf Uhr mittags");
    else add("day", main + " " + dayPart(h));
    add("off", official(h, m));
    return list;
  }

  var api = {say: say, word: word, official: official, dayPart: dayPart, circle: CIRCLE};
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.UhrText = api;
})(typeof window !== "undefined" ? window : this);
