/*
 * Числа словами: по-немецки и на языках интерфейса. Диапазон 0 … 10^100 (гугол).
 * Без DOM: window.ZahlText или require().
 *
 *   ZahlText.parse("1 000", "10^6", "1e9", "1.000.000") -> "1000" | null
 *   ZahlText.de(digits)          -> [{de, kind: "main" | "alt" | "name"}]
 *   ZahlText.say(lang, digits)   -> строка на ru / uk / ar / sy / ku / tr / en (sy — литературный арабский), иначе null
 *   ZahlText.deScale(g)          -> "tausend", "Million", "Milliarde" … для 10^(3g)
 *   ZahlText.scale(lang, g)      -> то же на языке интерфейса
 *   ZahlText.group(digits, sep)  -> "1 000 000"
 *   ZahlText.MAX_G = 33          -> старший разряд 10^99; гугол = 10^100
 *
 * Немецкий счёт длинный: Million 10^6, Milliarde 10^9, Billion 10^12, Billiarde 10^15 …
 * Русский, украинский, арабский, курдский, английский — короткий: миллиард 10^9, триллион 10^12 …
 */
(function (root) {
  "use strict";

  var MAX_G = 33;
  var GOOGOL = "1" + new Array(101).join("0");

  // ---------- разбор ввода ----------
  function strip(d) {
    d = d.replace(/^0+/, "");
    return d || "0";
  }

  function tooBig(d) {
    return d.length > 101 || (d.length === 101 && d !== GOOGOL);
  }

  function parse(s) {
    s = String(s == null ? "" : s).trim().replace(/[\s  .,'’_]/g, "");
    if (!s) return null;
    var m = /^10(?:\^|\*\*)(\d{1,3})$/.exec(s) || /^1e(\d{1,3})$/i.exec(s);
    if (m) {
      var k = +m[1];
      if (k > 100) return null;
      return "1" + new Array(k + 1).join("0");
    }
    if (!/^\d+$/.test(s)) return null;
    var d = strip(s);
    return tooBig(d) ? null : d;
  }

  // Группы по три цифры, младшая первая: "1234567" -> [567, 234, 1]
  function groups(d) {
    var out = [];
    for (var i = d.length; i > 0; i -= 3) out.push(+d.slice(Math.max(0, i - 3), i));
    return out;
  }

  function group(d, sep) {
    sep = sep == null ? " " : sep;
    var out = [];
    for (var i = d.length; i > 0; i -= 3) out.unshift(d.slice(Math.max(0, i - 3), i));
    return out.join(sep);
  }

  // ---------- немецкий ----------
  var DE1 = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun",
    "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  var DE10 = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
  var DE_PRE = ["M", "B", "Tr", "Quadr", "Quint", "Sext", "Sept", "Okt", "Non", "Dez",
    "Undez", "Duodez", "Tredez", "Quattuordez", "Quindez", "Sedez"];

  function deScale(g) {
    if (g === 1) return "tausend";
    var p = DE_PRE[Math.floor((g - 2) / 2)];
    return p + (g % 2 === 0 ? "illion" : "illiarde");
  }

  function dePlural(name) {
    return /e$/.test(name) ? name + "n" : name + "en";
  }

  // 1…99 внутри слова: "ein" вместо "eins" перед следующей частью.
  function de99(n, tail) {
    if (n < 20) return n === 1 ? (tail ? "ein" : "eins") : DE1[n];
    var u = n % 10, t = Math.floor(n / 10);
    if (!u) return DE10[t];
    return (u === 1 ? "ein" : DE1[u]) + "und" + DE10[t];
  }

  // 1…999. long — «einhundert» вместо «hundert». tail — дальше что-то пристыкуется.
  function de999(n, long, tail) {
    var h = Math.floor(n / 100), r = n % 100, out = "";
    if (h) out = (h === 1 ? (long ? "ein" : "") : DE1[h]) + "hundert";
    if (r) out += de99(r, tail);
    return out;
  }

  // 1…999999 одним словом. long — «ein» перед hundert/tausend (и всегда, если что-то стоит раньше).
  function deWord(n, long) {
    var th = Math.floor(n / 1000), r = n % 1000, out = "";
    if (th) out = (th === 1 ? (long ? "ein" : "") : de999(th, long, true)) + "tausend";
    if (r) out += de999(r, long || th > 0, false);
    return out;
  }

  // Коэффициент перед Million/Milliarde: 1 -> eine, 101 -> hundertundeine.
  function deCoef(c, long) {
    if (c === 1) return "eine";
    if (c % 100 === 1 && c > 100) return de999(c - 1, long, false) + "undeine";
    return de999(c, long, false);
  }

  function deSay(d, long) {
    if (d === "0") return "null";
    if (d === GOOGOL) return "zehn " + dePlural(deScale(MAX_G));
    var gs = groups(d), parts = [];
    var low = gs[0] + (gs[1] || 0) * 1000;
    for (var g = gs.length - 1; g >= 2; g--) {
      var c = gs[g];
      if (!c) continue;
      var name = deScale(g);
      parts.push(deCoef(c, long) + " " + (c === 1 || (c % 100 === 1 && c > 100) ? name : dePlural(name)));
      long = false;
    }
    if (low) parts.push(deWord(low, long || parts.length > 0));
    return parts.join(" ");
  }

  function de(d) {
    var out = [];
    var main = deSay(d, false);
    out.push({de: main, kind: "main"});
    var alt = deSay(d, true);
    if (alt !== main) out.push({de: alt, kind: "alt"});
    if (d === GOOGOL) out.push({de: "ein Googol", kind: "name"});
    return out;
  }

  // ---------- русский и украинский ----------
  var SLAV = {
    ru: {
      u: ["ноль", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять", "десять",
        "одиннадцать", "двенадцать", "тринадцать", "четырнадцать", "пятнадцать", "шестнадцать", "семнадцать",
        "восемнадцать", "девятнадцать"],
      f: ["", "одна", "две"],
      t: ["", "", "двадцать", "тридцать", "сорок", "пятьдесят", "шестьдесят", "семьдесят", "восемьдесят", "девяносто"],
      h: ["", "сто", "двести", "триста", "четыреста", "пятьсот", "шестьсот", "семьсот", "восемьсот", "девятьсот"],
      th: ["тысяча", "тысячи", "тысяч"],
      big: ["миллион", "миллиард", "триллион", "квадриллион", "квинтиллион", "секстиллион", "септиллион",
        "октиллион", "нониллион", "дециллион", "ундециллион", "дуодециллион", "тредециллион",
        "кваттуордециллион", "квиндециллион", "сексдециллион", "септендециллион", "октодециллион",
        "новемдециллион", "вигинтиллион", "анвигинтиллион", "дуовигинтиллион", "тревигинтиллион",
        "кваттуорвигинтиллион", "квинвигинтиллион", "сексвигинтиллион", "септенвигинтиллион",
        "октовигинтиллион", "новемвигинтиллион", "тригинтиллион", "антригинтиллион", "дуотригинтиллион"],
      few: "а", many: "ов", googol: "гугол"
    },
    uk: {
      u: ["нуль", "один", "два", "три", "чотири", "п’ять", "шість", "сім", "вісім", "дев’ять", "десять",
        "одинадцять", "дванадцять", "тринадцять", "чотирнадцять", "п’ятнадцять", "шістнадцять", "сімнадцять",
        "вісімнадцять", "дев’ятнадцять"],
      f: ["", "одна", "дві"],
      t: ["", "", "двадцять", "тридцять", "сорок", "п’ятдесят", "шістдесят", "сімдесят", "вісімдесят", "дев’яносто"],
      h: ["", "сто", "двісті", "триста", "чотириста", "п’ятсот", "шістсот", "сімсот", "вісімсот", "дев’ятсот"],
      th: ["тисяча", "тисячі", "тисяч"],
      big: ["мільйон", "мільярд", "трильйон", "квадрильйон", "квінтильйон", "секстильйон", "септильйон",
        "октильйон", "нонільйон", "децильйон", "ундецильйон", "дуодецильйон", "тредецильйон",
        "кваттуордецильйон", "квіндецильйон", "сексдецильйон", "септендецильйон", "октодецильйон",
        "новемдецильйон", "вігінтильйон", "анвігінтильйон", "дуовігінтильйон", "тревігінтильйон",
        "кваттуорвігінтильйон", "квінвігінтильйон", "сексвігінтильйон", "септенвігінтильйон",
        "октовігінтильйон", "новемвігінтильйон", "тригінтильйон", "антригінтильйон", "дуотригінтильйон"],
      few: "и", many: "ів", googol: "гугол"
    }
  };

  function slavForm(n) {
    var a = n % 100, b = n % 10;
    if (a >= 11 && a <= 14) return 2;
    if (b === 1) return 0;
    if (b >= 2 && b <= 4) return 1;
    return 2;
  }

  function slav999(L, n, fem) {
    var out = [], h = Math.floor(n / 100), r = n % 100;
    if (h) out.push(L.h[h]);
    if (r >= 20) {
      out.push(L.t[Math.floor(r / 10)]);
      r %= 10;
    }
    if (r) out.push(fem && r <= 2 ? L.f[r] : L.u[r]);
    return out.join(" ");
  }

  function slavScale(L, g, c) {
    var f = slavForm(c);
    if (g === 1) return L.th[f];
    var base = L.big[g - 2];
    return f === 0 ? base : base + (f === 1 ? L.few : L.many);
  }

  function slavSay(L, d) {
    if (d === "0") return L.u[0];
    if (d === GOOGOL) return L.u[10] + " " + slavScale(L, MAX_G, 10);
    var gs = groups(d), parts = [];
    for (var g = gs.length - 1; g >= 0; g--) {
      var c = gs[g];
      if (!c) continue;
      if (g === 0) { parts.push(slav999(L, c, false)); continue; }
      var word = c === 1 ? "" : slav999(L, c, g === 1);
      parts.push((word ? word + " " : "") + slavScale(L, g, c));
    }
    return parts.join(" ");
  }

  // ---------- арабский (литературный) ----------
  var AR = {
    u: ["صفر", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة"],
    teen: ["", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"],
    t: ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"],
    h: ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"],
    // [один, два, 3–10]
    th: ["ألف", "ألفان", "آلاف"],
    big: ["مليون", "مليار", "تريليون", "كوادريليون", "كوينتليون", "سكستليون", "سبتليون", "أوكتليون",
      "نونليون", "ديسليون", "أنديسليون", "دوديسليون", "تريديسليون", "كواتورديسليون", "كوينديسليون",
      "سيكسديسليون", "سبتنديسليون", "أوكتوديسليون", "نوفمديسليون", "فيجينتليون", "أنفيجينتليون",
      "دوفيجينتليون", "تريفيجينتليون", "كواتورفيجينتليون", "كوينفيجينتليون", "سيكسفيجينتليون",
      "سبتنفيجينتليون", "أوكتوفيجينتليون", "نوفمفيجينتليون", "تريجينتليون", "أنتريجينتليون", "دوتريجينتليون"],
    googol: "غوغول"
  };

  function ar99(n) {
    if (n <= 10) return AR.u[n];
    if (n < 20) return AR.teen[n - 10];
    var u = n % 10, t = Math.floor(n / 10);
    return u ? AR.u[u] + " و" + AR.t[t] : AR.t[t];
  }

  function ar999(n) {
    var h = Math.floor(n / 100), r = n % 100, out = [];
    if (h) out.push(AR.h[h]);
    if (r) out.push(ar99(r));
    return out.join(" و");
  }

  function arForms(g) {
    if (g === 1) return AR.th;
    var b = AR.big[g - 2];
    var pl = b === "مليون" ? "ملايين" : b + "ات";
    return [b, b + "ان", pl];
  }

  // Число + разряд: 1 ألف, 2 ألفان, 3–10 ثلاثة آلاف, 11–99 أحد عشر ألف, 100 مئة ألف, 101 مئة وألف.
  function arScaled(c, g) {
    var F = arForms(g);
    if (c === 1) return F[0];
    if (c === 2) return F[1];
    if (c <= 10) return ar99(c) + " " + F[2];
    if (c < 100) return ar99(c) + " " + F[0];
    var hw = AR.h[Math.floor(c / 100)], r = c % 100;
    if (!r) return hw + " " + F[0];
    if (r === 1) return hw + " و" + F[0];
    if (r === 2) return hw + " و" + F[1];
    if (r <= 10) return hw + " و" + ar99(r) + " " + F[2];
    return ar999(c) + " " + F[0];
  }

  function arSay(d) {
    if (d === "0") return AR.u[0];
    if (d === GOOGOL) return AR.u[10] + " " + arForms(MAX_G)[2];
    var gs = groups(d), parts = [];
    for (var g = gs.length - 1; g >= 0; g--) {
      var c = gs[g];
      if (!c) continue;
      parts.push(g === 0 ? ar999(c) : arScaled(c, g));
    }
    return parts.join(" و");
  }

  // ---------- курдский (сорани) ----------
  var KU = {
    u: ["سفر", "یەک", "دوو", "سێ", "چوار", "پێنج", "شەش", "حەوت", "هەشت", "نۆ", "دە",
      "یازدە", "دوازدە", "سێزدە", "چواردە", "پازدە", "شازدە", "حەڤدە", "هەژدە", "نۆزدە"],
    t: ["", "", "بیست", "سی", "چل", "پەنجا", "شەست", "حەفتا", "هەشتا", "نەوەد"],
    th: "هەزار",
    big: ["ملیۆن", "ملیار", "تریلیۆن", "کوادریلیۆن", "کوینتیلیۆن", "سێکستیلیۆن", "سێپتیلیۆن", "ئۆکتیلیۆن",
      "نۆنیلیۆن", "دێسیلیۆن", "ئەندێسیلیۆن", "دوودێسیلیۆن", "تریدێسیلیۆن", "کواتۆردێسیلیۆن", "کویندێسیلیۆن",
      "سێکسدێسیلیۆن", "سێپتێندێسیلیۆن", "ئۆکتۆدێسیلیۆن", "نۆڤێمدێسیلیۆن", "ڤیجینتیلیۆن", "ئەنڤیجینتیلیۆن",
      "دووڤیجینتیلیۆن", "تریڤیجینتیلیۆن", "کواتۆرڤیجینتیلیۆن", "کوینڤیجینتیلیۆن", "سێکسڤیجینتیلیۆن",
      "سێپتێنڤیجینتیلیۆن", "ئۆکتۆڤیجینتیلیۆن", "نۆڤێمڤیجینتیلیۆن", "تریجینتیلیۆن", "ئەنتریجینتیلیۆن",
      "دووتریجینتیلیۆن"],
    googol: "گووگۆل"
  };

  function ku999(n) {
    var h = Math.floor(n / 100), r = n % 100, out = [];
    if (h) out.push(h === 1 ? "سەد" : KU.u[h] + " سەد");
    if (r) {
      if (r < 20) out.push(KU.u[r]);
      else {
        var u = r % 10, t = Math.floor(r / 10);
        out.push(u ? KU.t[t] + " و " + KU.u[u] : KU.t[t]);
      }
    }
    return out.join(" و ");
  }

  function kuScale(g) {
    return g === 1 ? KU.th : KU.big[g - 2];
  }

  function kuSay(d) {
    if (d === "0") return KU.u[0];
    if (d === GOOGOL) return KU.u[10] + " " + kuScale(MAX_G);
    var gs = groups(d), parts = [];
    for (var g = gs.length - 1; g >= 0; g--) {
      var c = gs[g];
      if (!c) continue;
      if (g === 0) parts.push(ku999(c));
      else if (c === 1 && g === 1) parts.push(KU.th);
      else parts.push(ku999(c) + " " + kuScale(g));
    }
    return parts.join(" و ");
  }

  // ---------- турецкий ----------
  var TR = {
    u: ["sıfır", "bir", "iki", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz"],
    t: ["", "on", "yirmi", "otuz", "kırk", "elli", "altmış", "yetmiş", "seksen", "doksan"],
    th: "bin",
    big: ["milyon", "milyar", "trilyon", "katrilyon", "kentilyon", "sekstilyon", "septilyon", "oktilyon",
      "nonilyon", "desilyon", "undesilyon", "dodesilyon", "tredesilyon", "katordesilyon", "kendesilyon",
      "seksdesilyon", "septendesilyon", "oktodesilyon", "novemdesilyon", "vigintilyon", "unvigintilyon",
      "dovigintilyon", "trevigintilyon", "katorvigintilyon", "kenvigintilyon", "seksvigintilyon",
      "septenvigintilyon", "oktovigintilyon", "novemvigintilyon", "trigintilyon", "untrigintilyon", "dotrigintilyon"],
    googol: "googol"
  };

  function tr999(n) {
    var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, u = n % 10, out = [];
    if (h) out.push(h === 1 ? "yüz" : TR.u[h] + " yüz");
    if (t) out.push(TR.t[t]);
    if (u) out.push(TR.u[u]);
    return out.join(" ");
  }

  function trScale(g) {
    return g === 1 ? TR.th : TR.big[g - 2];
  }

  // 1000 — bin, не «bir bin»; но 1 000 000 — bir milyon.
  function trSay(d) {
    if (d === "0") return TR.u[0];
    if (d === GOOGOL) return "on " + trScale(MAX_G);
    var gs = groups(d), parts = [];
    for (var g = gs.length - 1; g >= 0; g--) {
      var c = gs[g];
      if (!c) continue;
      if (g === 0) parts.push(tr999(c));
      else if (c === 1 && g === 1) parts.push(TR.th);
      else parts.push(tr999(c) + " " + trScale(g));
    }
    return parts.join(" ");
  }

  // ---------- английский ----------
  // Короткий счёт: billion 10^9. По-британски: one hundred and one.
  var EN = {
    u: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve",
      "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"],
    t: ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"],
    th: "thousand",
    big: ["million", "billion", "trillion", "quadrillion", "quintillion", "sextillion", "septillion", "octillion",
      "nonillion", "decillion", "undecillion", "duodecillion", "tredecillion", "quattuordecillion", "quindecillion",
      "sexdecillion", "septendecillion", "octodecillion", "novemdecillion", "vigintillion", "unvigintillion",
      "duovigintillion", "tresvigintillion", "quattuorvigintillion", "quinvigintillion", "sesvigintillion",
      "septemvigintillion", "octovigintillion", "novemvigintillion", "trigintillion", "untrigintillion", "duotrigintillion"],
    googol: "googol"
  };

  function en999(n) {
    var h = Math.floor(n / 100), r = n % 100, out = [];
    if (h) out.push(EN.u[h] + " hundred");
    if (r) out.push(r < 20 ? EN.u[r] : EN.t[Math.floor(r / 10)] + (r % 10 ? "-" + EN.u[r % 10] : ""));
    return out.join(" and ");
  }

  function enScale(g) {
    return g === 1 ? EN.th : EN.big[g - 2];
  }

  function enSay(d) {
    if (d === "0") return EN.u[0];
    if (d === GOOGOL) return "ten " + enScale(MAX_G);
    var gs = groups(d), parts = [];
    for (var g = gs.length - 1; g >= 0; g--) {
      var c = gs[g];
      if (!c) continue;
      if (g === 0) parts.push((parts.length && c < 100 ? "and " : "") + en999(c));
      else parts.push(en999(c) + " " + enScale(g));
    }
    return parts.join(" ");
  }

  // ---------- общее ----------
  function say(lang, d) {
    if (lang === "ru" || lang === "uk") return slavSay(SLAV[lang], d);
    if (lang === "ar" || lang === "sy") return arSay(d);
    if (lang === "ku") return kuSay(d);
    if (lang === "tr") return trSay(d);
    if (lang === "en") return enSay(d);
    return null;
  }

  function scale(lang, g) {
    if (g === "googol") {
      if (lang === "ru" || lang === "uk") return SLAV[lang].googol;
      if (lang === "ar" || lang === "sy") return AR.googol;
      if (lang === "ku") return KU.googol;
      if (lang === "tr") return TR.googol;
      if (lang === "en") return EN.googol;
      return "Googol";
    }
    if (lang === "ru" || lang === "uk") return g === 1 ? SLAV[lang].th[0] : SLAV[lang].big[g - 2];
    if (lang === "ar" || lang === "sy") return arForms(g)[0];
    if (lang === "ku") return kuScale(g);
    if (lang === "tr") return trScale(g);
    if (lang === "en") return enScale(g);
    return deScale(g);
  }

  // Таблица больших чисел (.zl-pow): названия разрядов на языке интерфейса.
  function rows() {
    var lang = document.documentElement.lang;
    var tag = lang === "sy" ? "ar" : lang;
    document.querySelectorAll(".zl-pow tbody tr").forEach(function (tr) {
      var g = tr.getAttribute("data-g");
      var name = scale(lang, g === "googol" ? g : +g);
      tr.querySelectorAll(".nat, .nat-in").forEach(function (el) {
        el.textContent = name;
        el.lang = tag;
      });
      // Узкий экран: строка по нажатию показывает название на своём языке.
      tr.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        tr.classList.toggle("open");
      });
    });
  }

  var api = {
    parse: parse, de: de, say: say, deScale: deScale, scale: scale, group: group, rows: rows,
    MAX_G: MAX_G, GOOGOL: GOOGOL
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.ZahlText = api;
})(typeof window !== "undefined" ? window : this);
