/*
 * Тренажёры раздела «Английский язык».
 * 1. Предлоги, «как пройти», семья и числа словами берут движок курса (raum.js, weg.js, verwandt.js, zahl-text.js):
 *    здесь только английские фразы. Разметку этих страниц .github/englisch.js снимает с немецких.
 * 2. Часы, числа письменно, a/an и формы глаголов — свои, на движке заданий js/englisch.js (ENGLISCH_SPIEL).
 * Переводы фраз для сайта на немецком и английском — немецкие.
 */
(function () {
  "use strict";
  var OWN = ["ru", "uk", "ar", "sy", "ku", "tr", "de"];
  function col(lang) { return OWN.indexOf(lang === "en" ? "de" : lang); }

  // ---------- Предлоги места ----------
  // {…} — предлог; lab — он же на кнопке, если в этой сцене другой.
  var PLACE = {
    "auf-wo": "The cat is sitting {on} the table.", "auf-wohin": "The cat is jumping {onto} the table.",
    "in-wo": "The cat is sitting {in} the box.", "in-wohin": "The cat is jumping {into} the box.",
    "unter-wo": "The cat is sitting {under} the table.", "unter-wohin": "The cat is running {under} the table.",
    "ueber-wo": "The bird is flying {above} the house.", "ueber-wohin": "The bird is flying {over} the house.", "ueber-move": "The cat is jumping {over} the fence.",
    "vor-wo": "The cat is sitting {in front of} the tree.",
    "hinter-wo": "The cat is sitting {behind} the tree.", "hinter-wohin": "The cat is running {behind} the tree.",
    "neben-wo": "The cat is sitting {next to} the box.", "neben-wohin": "The cat is sitting down {next to} the box.",
    "zwischen-wo": "The cat is sitting {between} the boxes.", "zwischen-wohin": "The cat is jumping {between} the boxes.",
    "an-wo": "The picture is hanging {on} the wall.",
    "links-wo": "The cat is sitting {to the left of} the box.", "links-wohin": "The cat is running {to the left}.",
    "rechts-wo": "The cat is sitting {to the right of} the box.", "rechts-wohin": "The cat is running {to the right}.",
    "durch-move": "The cat is running {through} the tunnel.", "um-move": "The cat is running {around} the tree.",
    "vorbei-move": "The cat is running {past} the tree.", "entlang-move": "The cat is running {along} the fence.",
    "aus-woher": "The cat is jumping {out of} the box.", "von-woher": "The cat is jumping {off} the table.",
    "zu-wohin": "The cat is running {to} the house.", "gegen-wohin": "The ball is flying {against} the wall."
  };
  if (window.Raum) {
    var PREP = { auf: "on, onto", "in": "in, into", unter: "under", ueber: "over, above", vor: "in front of", hinter: "behind", neben: "next to", zwischen: "between",
      links: "to the left", rechts: "to the right", durch: "through", um: "around", vorbei: "past", entlang: "along", aus: "out of", von: "off", zu: "to", gegen: "against" };
    Raum.WORDS = Raum.WORDS.filter(function (w) { return PREP[w.id]; });
    Raum.WORDS.forEach(function (w) { w.g = w.g.slice(0, 6).concat(w.de); w.de = PREP[w.id]; });
    Raum.STATES = Raum.STATES.filter(function (s) { return PLACE[s.id]; });
    Raum.STATES.forEach(function (s) {
      s.tr = s.tr.slice(0, 6).concat(s.de.replace(/[{}\[\]]/g, ""));
      s.de = PLACE[s.id]; s.lab = /\{(.*)\}/.exec(s.de)[1]; s.c = ""; s.alt = "";
      if (s.w === "an") s.w = "auf";
    });
    Raum.word = function (id) { return Raum.WORDS.filter(function (w) { return w.id === id; })[0]; };
    Raum.pick = function (list, lang) { return list[col(lang)] || ""; };
  }

  // ---------- Как пройти ----------
  if (window.Weg) (function () {
    var NAMES = { "Goethestraße": "King Street", "Schillerstraße": "Station Road", "Hauptbahnhof": "Central Station", "Südbahnhof": "South Station", "Kirchplatz": "Church Square",
      "Goetheplatz": "Queen’s Square", "Schillerplatz": "Victoria Square", "Marktplatz": "Market Square", "Sportplatz": "Sports Ground", "Universität": "University", "Klinikum": "City Hospital",
      "Theater": "Theatre", "Stadion": "Stadium", "Westend": "West End", "Rathaus": "Town Hall", "Ostpark": "East Park", "Nordheim": "Northfield", "Flughafen": "Airport",
      "Parkstraße": "Park Road", "Messe": "Trade Fair", "Gartenstadt": "Garden City", "Lindenweg": "Lime Street", "Sportpark": "Sports Park" };
    var SHOPS = { "Rathaus": "town hall", "Kirche": "church", "Apotheke": "chemist’s", "Bibliothek": "library", "Schule": "school", "Post": "post office", "Supermarkt": "supermarket", "Kino": "cinema",
      "Bäckerei": "bakery", "Krankenhaus": "hospital", "Schwimmbad": "pool", "Bahnhof": "station", "Museum": "museum", "Stadion": "stadium", "Theater": "theatre", "Universität": "university", "Zoo": "zoo", "Café": "café" };
    var RE = new RegExp(Object.keys(NAMES).join("|"), "g");
    function name(s) { return s.replace(RE, function (x) { return NAMES[x]; }); }
    var SAY = {
      "Entschuldigung, wo ist hier ein Café?": "Excuse me, is there a café near here?",
      "Wie komme ich zur Kirche am Kirchplatz?": "How do I get to the church in Kirchplatz?",
      "Wie komme ich von Westend zur Universität?": "How do I get from Westend to Universität?",
      "Wie komme ich vom Ostpark zur Messe?": "How do I get from Ostpark to Messe?",
      "Biegen Sie rechts ab und gehen Sie über die nächste Kreuzung.": "Turn right and go straight over the next crossroads.",
      "Gehen Sie geradeaus über die nächste Kreuzung.": "Go straight over the next crossroads.",
      "Gehen Sie geradeaus über die Kreuzung.": "Go straight over the crossroads.",
      "An der Apotheke biegen Sie rechts ab.": "Turn right at the chemist’s.",
      "Gehen Sie geradeaus bis zur Schule.": "Go straight on until you get to the school.",
      "Gehen Sie rechts bis zur Brücke.": "Turn right and walk to the bridge.",
      "Gehen Sie links über die Brücke.": "Turn left and go over the bridge.",
      "Gehen Sie geradeaus durch den Park.": "Go straight on through the park.",
      "Gehen Sie links am Fluss entlang bis zur Brücke.": "Turn left and walk along the river to the bridge.",
      "Gehen Sie rechts über die Brücke.": "Turn right and go over the bridge.",
      "Biegen Sie links ab und gehen Sie bis zum Fluss.": "Turn left and walk to the river.",
      "Gehen Sie links am Fluss entlang.": "Turn left and walk along the river.",
      "Fahren Sie drei Stationen bis zur Universität.": "Go three stops to Universität.",
      "Steigen Sie an der Universität in den Bus 12 Richtung Stadion um.": "At Universität, change to bus 12 towards Stadion.",
      "Steigen Sie aus und gehen Sie links.": "Get off and go left.",
      "Fahren Sie eine Station bis zur Universität.": "Go one stop to Universität.",
      "Dann sind Sie an der Universität.": "You are now at Universität station.",
      "Steigen Sie an der Universität in den Bus 42 Richtung Sportpark um.": "At Universität, change to bus 42 towards Sportpark.",
      "Fahren Sie eine Station bis zur Messe.": "Go one stop to Messe.",
      "Dann sind Sie an der Messe.": "You are now at Messe station.",
      // неверные фразы режима «Объясни»
      "Gehen Sie geradeaus bis zur ersten Kreuzung.": "Go straight on to the first crossroads.",
      "Biegen Sie an der ersten Kreuzung links ab.": "Turn left at the first crossroads.",
      "An der Kirche biegen Sie rechts ab.": "Turn right at the church.",
      "An der Kirche gehen Sie geradeaus.": "Go straight on at the church.",
      "Nehmen Sie die erste Straße links.": "Take the first street on the left.",
      "Biegen Sie sofort links ab.": "Turn left straight away.",
      "Gehen Sie über den Marktplatz.": "Go across the market square.",
      "Biegen Sie links ab und gehen Sie über die nächste Kreuzung.": "Turn left and go straight over the next crossroads.",
      "Biegen Sie rechts ab und gehen Sie zurück.": "Turn right and go back.",
      "Das Rathaus ist auf der linken Seite.": "The town hall is on the left-hand side.",
      "Das Rathaus ist am Marktplatz.": "The town hall is in the market square.",
      "An der Ampel gehen Sie geradeaus.": "Go straight on at the traffic lights.",
      "Biegen Sie an der nächsten Kreuzung links ab.": "Turn left at the next crossroads.",
      "Biegen Sie an der nächsten Kreuzung rechts ab.": "Turn right at the next crossroads.",
      "Nehmen Sie dann die nächste Straße rechts.": "Then take the next street on the right.",
      "Gehen Sie dann immer geradeaus.": "Then keep going straight on.",
      "An der Apotheke biegen Sie links ab.": "Turn left at the chemist’s.",
      "An der Apotheke gehen Sie geradeaus.": "Go straight on at the chemist’s.",
      "Die Bibliothek ist auf der rechten Seite.": "The library is on the right-hand side.",
      "Die Bibliothek ist neben der Kirche.": "The library is next to the church.",
      "Nehmen Sie die zweite Straße links.": "Take the second street on the left.",
      "Biegen Sie an der Schule links ab.": "Turn left at the school.",
      "An der Schule biegen Sie links ab.": "Turn left at the school.",
      "Gehen Sie zurück bis zur Ampel.": "Go back to the traffic lights.",
      "An der Schule gehen Sie geradeaus.": "Go straight on at the school.",
      "Biegen Sie am Marktplatz links ab.": "Turn left at the market square.",
      "Biegen Sie am Marktplatz rechts ab.": "Turn right at the market square.",
      "Das Café ist auf der linken Seite.": "The café is on the left-hand side.",
      "Das Café ist neben der Schule.": "The café is next to the school.",
      "Gehen Sie über die Brücke.": "Go over the bridge.",
      "Gehen Sie links bis zur Brücke.": "Turn left and walk to the bridge.",
      "Gehen Sie geradeaus über die Brücke.": "Go straight on over the bridge.",
      "Gehen Sie am Fluss entlang.": "Walk along the river.",
      "Gehen Sie am Park vorbei.": "Go past the park.",
      "Biegen Sie im Park links ab.": "Turn left in the park.",
      "Am Ende des Parks biegen Sie links ab.": "Turn left at the end of the park.",
      "Am Ende des Parks gehen Sie zurück.": "Go back at the end of the park.",
      "Biegen Sie an der Kreuzung rechts ab.": "Turn right at the crossroads.",
      "Biegen Sie an der Kreuzung links ab.": "Turn left at the crossroads.",
      "Das Krankenhaus ist auf der linken Seite.": "The hospital is on the left-hand side.",
      "Das Krankenhaus ist im Park.": "The hospital is in the park.",
      "Gehen Sie rechts am Fluss entlang bis zur Brücke.": "Turn right and walk along the river to the bridge.",
      "Gehen Sie geradeaus über den Fluss.": "Go straight on across the river.",
      "Nach der Brücke biegen Sie rechts ab.": "Turn right after the bridge.",
      "Nach der Brücke gehen Sie geradeaus.": "Go straight on after the bridge.",
      "Am Ende der Straße biegen Sie links ab.": "Turn left at the end of the street.",
      "Am Ende der Straße gehen Sie zurück.": "Go back at the end of the street.",
      "Das Schwimmbad ist auf der linken Seite.": "The swimming pool is on the left-hand side.",
      "Das Schwimmbad ist hinter dem Park.": "The swimming pool is behind the park.",
      "Biegen Sie rechts ab und gehen Sie bis zum Fluss.": "Turn right and walk to the river.",
      "Gehen Sie rechts am Fluss entlang.": "Turn right and walk along the river.",
      "Der Bahnhof ist auf der rechten Seite.": "The station is on the right-hand side.",
      "Der Bahnhof ist auf der anderen Seite vom Fluss.": "The station is on the other side of the river.",
      "Gehen Sie bis zur Haltestelle Sportplatz.": "Walk to the Sportplatz stop.",
      "Gehen Sie bis zur Haltestelle Goethestraße.": "Walk to the Goethestraße stop.",
      "Steigen Sie aus und biegen Sie links ab.": "Get off and turn left.",
      "Steigen Sie aus und gehen Sie zurück.": "Get off and go back.",
      "Steigen Sie aus und gehen Sie rechts.": "Get off and go right.",
      "Steigen Sie aus und gehen Sie geradeaus.": "Get off and go straight on.",
      "Bleiben Sie in der Straßenbahn sitzen.": "Stay on the tram.",
      "Die Kirche ist auf der rechten Seite.": "The church is on the right-hand side.",
      "Die Kirche ist neben dem Stadion.": "The church is next to the stadium.",
      "Der Zoo ist auf der rechten Seite.": "The zoo is on the right-hand side.",
      "Der Zoo ist neben der Universität.": "The zoo is next to the university.",
      "Das Stadion ist auf der rechten Seite.": "The stadium is on the right-hand side.",
      "Das Stadion ist neben dem Zoo.": "The stadium is next to the zoo."
    };
    function line(s) { return s.replace(/^(?:die |den )?Straßenbahn (\d+)$/, "tram $1").replace(/^(?:die |den )?Bus (\d+)$/, "bus $1").replace(/^(?:die )?([US]\d)$/, "line $1"); }
    function english(de) {
      var m, s = SAY[de] || "", N = { eine: "one stop", zwei: "two stops", drei: "three stops" };
      if (!s && (m = /^Nehmen Sie (.+) Richtung (.+)\.$/.exec(de))) s = "Take " + line(m[1]) + " towards " + m[2] + ".";
      if (!s && (m = /^Dort steigen Sie in (.+) Richtung (.+) um\.$/.exec(de))) s = "Change there to " + line(m[1]) + " towards " + m[2] + ".";
      if (!s && (m = /^(?:Steigen Sie )?(?:an der|am|Am) (\S+) (?:steigen Sie )?in (.+) Richtung (.+) um\.$/i.exec(de))) s = "At " + m[1] + ", change to " + line(m[2]) + " towards " + m[3] + ".";
      if (!s && (m = /^Fahren Sie (eine|zwei|drei) Station(?:en)? bis (?:zum|zur) (.+)\.$/.exec(de))) s = "Go " + N[m[1]] + " to " + m[2] + ".";
      if (!s && (m = /^Bleiben Sie in der (.+) sitzen\.$/.exec(de))) s = "Stay on " + line(m[1]) + ".";
      if (!s && Weg.TR[de]) s = Weg.TR[de][6];
      return name(s);
    }
    var TR = {}, bad = [];
    function phrase(de, main) {
      var en = english(de);
      if (!en) bad.push(de);
      if (main && Weg.TR[de]) TR[en] = Weg.TR[de].slice(0, 6).map(name).concat(de.replace(/(Richtung |Haltestelle )(\S+?)( um)?\.$/, function (all, a, b, c) { return a + name(b) + (c || "") + "."; }));
      return en;
    }
    Weg.ROUTES.forEach(function (r) {
      r.q = phrase(r.q, true);
      if (r.label) r.label = name(r.label.replace(/ → | – /g, " → "));
      r.steps.concat([r.end]).forEach(function (s) {
        s.de = phrase(s.de, true); s.alt = s.alt.map(function (a) { return phrase(a); });
        if (s.board) s.board[1] = name(s.board[1]);
      });
    });
    Object.keys(Weg.MAPS).forEach(function (k) {
      var m = Weg.MAPS[k];
      (m.places || []).forEach(function (p) { p.de = SHOPS[p.de] || p.de; });
      for (var n in m.stops || {}) m.stops[n] = name(m.stops[n]);
      for (var l in m.lines || {}) { var t = line(m.lines[l].de); m.lines[l].de = t.charAt(0).toUpperCase() + t.slice(1); }
      if (m.platz) m.platz.de = name(m.platz.de);
    });
    Weg.tr = function (en, lang) { return (TR[en] || [])[col(lang)] || ""; };
    Weg.missing = bad;
  })();

  // ---------- Семья ----------
  if (window.VERWANDT) (function () {
    var V = window.VERWANDT, P = V.people, kin = V.kin;
    var N = { wilhelm: "William", frieda: "Florence", august: "Arthur", berta: "Bertha", otto: "Oliver", emma: "Emma", fritz: "Fred", klara: "Clara", karl: "Charles", helga: "Helen", hans: "John",
      renate: "Rose", dieter: "David", lina: "Lily", markus: "Mark", leon: "Leo" };
    for (var id in N) P[id].n = N[id];
    // В словах курса немецкое стоит в de; здесь на его месте английское, немецкое — в en.
    V.kin = function (a, b) {
      var k = kin(a, b);
      if (k.words) {
        var en = k.words.en.replace(/ \(.*\)$/, "");
        if (k.code === "SBS") { en = "brother-in-law"; k.level = 3; }
        k.words.en = k.words.de; k.words.de = en.replace(/'/g, "’");
      }
      return k;
    };
    function of(n) { return n + "’s "; }
    V.satz = function (a, b) {
      var k = V.kin(a, b), w = k.words && k.words.de, m;
      if (!w) return "";
      if ((m = /^(\w+) of the (.+)$/.exec(w))) return P[b].n + " is the " + m[1] + " of " + of(P[a].n) + m[2] + ".";
      return P[b].n + " is " + of(P[a].n) + w.replace(/^the /, "") + ".";
    };
  })();

  // ---------- Числа словами ----------
  if (window.ZahlText) (function () {
    var Z = window.ZahlText, german = Z.de, say = Z.say;
    function year(d) {
      var n = +d, h = Math.floor(n / 100), r = n % 100;
      if (d.length !== 4 || n < 1100 || (n >= 2000 && n < 2010) || n > 2099) return "";
      return say("en", String(h)) + " " + (r === 0 ? "hundred" : r < 10 ? "oh " + say("en", String(r)) : say("en", String(r)));
    }
    var ORD = { one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth" };
    Z.year = year;
    Z.ord = function (d) { return say("en", d).replace(/[a-z]+$/, function (w) { return ORD[w] || (/y$/.test(w) ? w.slice(0, -1) + "ieth" : w + "th"); }); };
    Z.en = function (d) { return say("en", d); };
    Z.de = function (d) {
      var main = say("en", d), out = [{ de: main, kind: "main" }];
      if (/^one (hundred|thousand|million)( and .*)?$/.test(main)) out.push({ de: main.replace(/^one/, "a"), kind: "alt" });
      if (year(d)) out.push({ de: year(d), kind: "year" });
      return out;
    };
    Z.say = function (lang, d) { return lang === "en" || lang === "de" ? german(d)[0].de : say(lang, d); };
  })();

  // ---------- Свои тренажёры ----------
  var GAME = window.ENGLISCH_SPIEL = {};
  function pickOf(a) { return a[Math.floor(Math.random() * a.length)]; }

  GAME["number-writing"] = function (box, kit) {
    var Z = window.ZahlText, t = kit.t;
    function range(a, b) { var o = []; for (var i = a; i <= b; i++) o.push(i); return o; }
    var H = [100, 101, 105, 110, 112, 115, 118, 120, 134, 140, 150, 167, 199, 200, 202, 214, 240, 256, 278, 300, 313, 340, 365, 389, 400, 404, 415, 444, 450, 499, 500, 512, 540, 555, 600, 606, 617, 648, 700, 715, 777, 790, 800, 808, 840, 888, 900, 911, 945, 999];
    var K = [1000, 1001, 1050, 1200, 1340, 1515, 2000, 2008, 2340, 2500, 3003, 3400, 4040, 4500, 5000, 5150, 6200, 7014, 8000, 8840, 9999, 10000, 12000, 14500, 20000, 40000, 75000, 100000, 250000, 1000000];
    var J = [1066, 1215, 1492, 1564, 1605, 1666, 1776, 1789, 1800, 1805, 1840, 1876, 1901, 1912, 1914, 1918, 1939, 1945, 1954, 1969, 1989, 1990, 1999, 2000, 2004, 2008, 2010, 2012, 2015, 2020, 2024, 2026];
    var O = range(1, 31).concat([40, 50, 90, 100]);
    function group(id, name, list, kind) { return [id, name, list.map(function (n) { return { id: "n." + kind + n, n: String(n), kind: kind }; })]; }
    var groups = [group("20", "0–20", range(0, 20), ""), group("100", "21–99", range(21, 99), ""), group("999", "100–999", H, ""), group("big", "1,000–1,000,000", K, ""),
      group("year", t("zw.r.jahr"), J, "y"), group("ord", t("zw.r.ord"), O, "o")];
    groups.push(group("ear", t("zw.ear"), [13, 30, 14, 40, 15, 50, 16, 60, 17, 70, 18, 80, 19, 90, 12, 20, 113, 130, 215, 250, 340, 614, 660, 717, 1100, 1019, 2300], "e"));
    function wide(list) {
      var out = [];
      list.forEach(function (w) { [w, w.replace(/ and /g, " ")].forEach(function (x) { [x, x.replace(/-/g, " ")].forEach(function (y) { [y, y.replace(/^one (hundred|thousand|million)/, "a $1")].forEach(function (z) { if (out.indexOf(z) < 0) out.push(z); }); }); }); });
      return out;
    }
    kit.trainer(box, groups, function (x) {
      var d = x.n, w = Z.en(d), n = +d, last = n % 100, dig = Z.group(d, ","), o = { id: x.id, k: "type" };
      if (x.kind === "o") { w = Z.ord(d); dig = d + (last > 10 && last < 14 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th"); }
      if (x.kind === "y") { w = Z.year(d) || w; dig = d; if (n === 1066) w = "ten sixty-six"; }
      o.say = w; o.full = dig + " – " + w;
      if (x.kind === "e") { o.q = document.documentElement.classList.contains("no-voice") ? w : " "; o.voice = w; o.a = [d]; o.hint = t("en.num.ear"); o.tip = t("en.num.t.teen"); return o; }
      o.q = dig; o.a = wide([w].concat(x.kind === "y" && (n > 2009 || n === 1066) ? [Z.en(d)] : [])); o.hint = t(x.kind === "y" ? "en.num.year" : "en.num.write");
      o.tip = x.kind === "y" ? t("en.num.t.year") : x.kind === "o" ? t("en.num.t.ord") : /forty/.test(w) ? t("en.num.t.forty") : n > 100 && / and /.test(w) ? t("en.num.t.and") : /-/.test(w) ? t("en.num.t.hyphen") : /teen|ty/.test(w) ? t("en.num.t.teen") : "";
      return o;
    }, "", true);
  };

  GAME["a-an"] = function (box, kit) {
    var t = kit.t;
    var AN = ["apple", "egg", "orange", "umbrella", "ice cream", "elephant", "uncle", "aunt", "animal", "island", "old car", "easy question", "exciting film", "idea", "English book", "empty bottle", "actor"];
    var A = ["book", "dog", "house", "hat", "hotel", "teacher", "window", "yellow umbrella", "big egg", "new idea", "year", "horse", "helicopter", "child", "young uncle", "red apple", "banana"];
    var HUSH = ["hour", "honest answer", "hour and a half"], YU = ["uniform", "university", "useful tip", "European country", "one-way street", "used car"];
    function art(list, a, tip) { return list.map(function (w) { return { id: "a." + w, w: w, a: a, tip: t("en.art." + tip) }; }); }
    var P = {
      s: "book books,dog dogs,car cars,school schools,photo photos,piano pianos,teacher teachers,house houses,table tables,friend friends",
      es: "box boxes,bus buses,class classes,dish dishes,watch watches,sandwich sandwiches,tomato tomatoes,potato potatoes,glass glasses,match matches",
      ies: "baby babies,city cities,country countries,party parties,hobby hobbies,family families,story stories,strawberry strawberries,boy boys,day days,key keys,toy toys",
      ves: "knife knives,wife wives,life lives,leaf leaves,shelf shelves,half halves,wolf wolves,loaf loaves,thief thieves",
      irr: "man men,woman women,child children,person people,foot feet,tooth teeth,goose geese,mouse mice",
      same: "sheep sheep,fish fish,deer deer"
    };
    var many = [];
    Object.keys(P).forEach(function (k) { P[k].split(",").forEach(function (r) { r = r.split(" "); many.push({ id: "p2." + r[0], one: r[0], many: r[1], tip: t("en.pl." + k) }); }); });
    kit.trainer(box, [["art", "a / an", art(AN, "an", "an").concat(art(A, "a", "a"), art(HUSH, "an", "h"), art(YU, "a", "u"))], ["plural", t("at.m.pl"), many]], function (x) {
      if (x.many) return { id: x.id, k: "type", q: "one " + x.one + ", two ___", a: [x.many], say: "one " + x.one + ", two " + x.many, tip: x.tip, hint: t("en.pl.ask") };
      return { id: x.id, k: "pick", q: "___ " + x.w, o: ["a", "an"], a: [x.a], say: x.a + " " + x.w, tip: x.tip, hint: t("eng.pick") };
    }, kit.table([["one", "two"], ["a book", "two books"], ["a box", "two boxes"], ["a baby", "two babies"], ["a knife", "two knives"], ["a child", "two children"], ["a sheep", "two sheep"]]), true);
  };

  GAME["verb-forms"] = function (box, kit) {
    var my = {}, v = window.STRUKTUR.focus("/lernen/englisch/");
    ["", "_6", "_7"].forEach(function (x) { (window["ENGLISCH_WOERTER" + x] || []).forEach(function (g) { g[1].forEach(function (r) { my[r[0]] = kit.mean(r); }); }); });
    var REG = "play work live help watch start stop clean open close travel visit ask answer wait listen talk try cry dance cook love need laugh jump arrive repeat practise".split(" ");
    var STATE = " be have know understand need love hear see think forget ", TWICE = " run swim sit get put begin forget win stop travel ";
    function past(b) { return /e$/.test(b) ? b + "d" : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + "ied" : (TWICE.indexOf(" " + b + " ") >= 0 ? b + b.slice(-1) : b) + "ed"; }
    function ing(b) { return (TWICE.indexOf(" " + b + " ") >= 0 ? b + b.slice(-1) : /[^e]e$/.test(b) && b !== "be" ? b.slice(0, -1) : b) + "ing"; }
    function third(b) { return b === "be" ? "is" : b === "have" ? "has" : /(s|x|sh|ch|o)$/.test(b) ? b + "es" : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + "ies" : b + "s"; }
    var verbs = (window.ENGLISCH_VERBEN || []).map(function (r) { return { b: r[0][0], p: r[0][1].split("/"), pp: r[0][2].split("/"), my: kit.mean([""].concat(r[1])) }; })
      .concat(REG.map(function (b) { return { b: b, p: [past(b)], pp: [past(b)], my: my["to " + b] || "" }; }));
    var WHO = ["I", "you", "he", "she", "we", "they"];
    function he(w) { return w === "he" || w === "she"; }
    function be(w) { return w === "I" ? "am" : he(w) ? "is" : "are"; }
    function was(w) { return w === "I" || he(w) ? "was" : "were"; }
    var SHORT = { am: "’m", is: "’s", are: "’re", have: "’ve", has: "’s", had: "’d", will: "’ll" };
    // Вспомогательный глагол с остатком: полная форма, краткая, с отрицанием.
    function aux(x, rest, neg) {
      if (!neg) return [x + " " + rest].concat(SHORT[x] ? [SHORT[x] + " " + rest] : []);
      var out = [x === "am" ? "am not " + rest : (x === "will" ? "won’t" : x + "n’t") + " " + rest];
      if (x !== "am") out.push(x + " not " + rest);
      return out.concat(SHORT[x] ? [SHORT[x] + " not " + rest] : []);
    }
    function each(list, f) { return list.reduce(function (s, x) { return s.concat(f(x)); }, []); }
    var T = [
      ["present", "Simple present", "5", function (x, w, no) { if (x.b === "be") return no ? aux(be(w), "", 1) : [be(w), SHORT[be(w)]]; return no ? aux(he(w) ? "does" : "do", x.b, 1) : [he(w) ? third(x.b) : x.b]; }],
      ["present-ing", "Present progressive", "5", function (x, w, no) { return aux(be(w), ing(x.b), no); }],
      ["past", "Simple past", "5", function (x, w, no) { if (x.b === "be") return no ? aux(was(w), "", 1) : [was(w)]; return no ? aux("did", x.b, 1) : x.p; }],
      ["past-ing", "Past progressive", "6", function (x, w, no) { return aux(was(w), ing(x.b), no); }],
      ["perfect", "Present perfect", "6", function (x, w, no) { return each(x.pp, function (p) { return aux(he(w) ? "has" : "have", p, no); }); }],
      ["will", "will-future", "6", function (x, w, no) { return aux("will", x.b, no); }],
      ["going-to", "going to-future", "6", function (x, w, no) { return aux(be(w), "going to " + x.b, no); }],
      ["past-perfect", "Past perfect", "7", function (x, w, no) { return each(x.pp, function (p) { return aux("had", p, no); }); }]
    ];
    var groups = T.map(function (g) {
      return [g[0], g[1], verbs.filter(function (x) { return !/-ing$/.test(g[0]) || STATE.indexOf(" " + x.b + " ") < 0; }).map(function (x) { return { id: "f." + g[0] + "." + x.b, x: x, g: g }; }), !!v && g[2] !== v];
    });
    if (groups.every(function (g) { return g[3]; })) groups.forEach(function (g) { g[3] = false; });
    kit.trainer(box, groups, function (o) {
      var w = pickOf(WHO), no = Math.random() < 0.33, forms = o.g[3](o.x, w, no).map(function (s) { return s.trim(); });
      function full(f) { return w + (/^’/.test(f) ? "" : " ") + f; }
      return { id: o.id, k: "type", q: w + " ___ (" + (no ? "not / " : "") + o.x.b + ")", a: forms.concat(forms.map(full)), say: full(forms[0]), tip: o.x.my, hint: o.g[1] };
    }, "<h2>" + kit.esc(kit.t("eng.table")) + "</h2>" + kit.table([["", "she / go", "she / not / go"]].concat(T.map(function (g) {
      var go = verbs.filter(function (x) { return x.b === "go"; })[0]; return [g[1], "she " + g[3](go, "she", false)[0], "she " + g[3](go, "she", true)[0]]; }))), true);
  };

  // Часы: смотреть, как говорят, или поставить названное время.
  GAME.clock = function (box, kit) {
    var t = kit.t, esc = kit.esc, W = window.UhrText = { say: said };
    function w(n) { return window.ZahlText.en(String(n)); }
    function hour(h) { return w(h % 12 || 12); }
    function part(h) { return h < 12 ? "in the morning" : h < 18 ? "in the afternoon" : h < 22 ? "in the evening" : "at night"; }
    function main(h, m) {
      if (!m) return hour(h) + " o’clock";
      var n = m > 30 ? 60 - m : m, to = m > 30 ? " to " + hour(h + 1) : " past " + hour(h);
      return (n === 30 ? "half" : n === 15 ? "quarter" : n % 5 ? w(n) + (n === 1 ? " minute" : " minutes") : w(n)) + to;
    }
    function said(h, m) {
      var out = [[main(h, m), t("uh.k.col")]];
      if (m) out.push([hour(h) + " " + (m < 10 ? "oh " : "") + w(m), t("uh.k.alt")]);
      if (!m && h % 12 === 0) out.push([h ? "midday, noon" : "midnight", t("uh.k.alt")]);
      else out.push([main(h, m) + " " + part(m > 30 ? (h + 1) % 24 : h), t("uh.k.day")]);
      out.push([(h % 12 || 12) + "." + (m < 10 ? "0" : "") + m + (h < 12 ? " am" : " pm"), "am / pm"]);
      return out;
    }
    W.main = main;
    var Z = [["genau", "uh.z.genau", "o’clock"], ["nach", "uh.z.nach", "past"], ["vor", "uh.z.vor", "to"], ["viertel", "uh.z.viertel", "quarter"], ["halb", "uh.z.halb", "half past"]];
    box.innerHTML = "<div class=\"en-mode\"><button type=\"button\" data-m=\"look\">" + esc(t("rm.m.look")) + "</button><button type=\"button\" data-m=\"task\">" + esc(t("en.clk.task")) + "</button></div>" +
      "<div class=\"uh-train\"><div id=\"uh-clock\"></div><section class=\"uh-say\"><div class=\"en-look\"><h2>" + esc(t("uh.say")) + " <span class=\"uh-now\" dir=\"ltr\"></span></h2><ol class=\"uh-vars\" aria-live=\"polite\"></ol><h2 class=\"uh-zh\">" + esc(t("uh.z.h")) + "</h2><ul class=\"uh-zones\">" +
      Z.map(function (z) { return "<li><button type=\"button\" class=\"uh-z z-" + z[0] + "\" data-z=\"" + z[0] + "\" aria-pressed=\"false\"><span>" + esc(t(z[1])) + "</span> <span class=\"de\" lang=\"en\" dir=\"ltr\">" + z[2] + "</span></button></li>"; }).join("") +
      "</ul></div><div class=\"en-card en-task\" hidden><p class=\"en-meta\">" + esc(t("en.clk.set")) + "</p><p class=\"en-q\" lang=\"en\" dir=\"ltr\"></p><div class=\"en-res\" aria-live=\"polite\"></div><div class=\"en-foot\"><button type=\"button\" class=\"en-check\"></button><button type=\"button\" class=\"en-skip\"></button><button type=\"button\" class=\"en-next\" disabled></button></div><p class=\"en-tr en-score\"></p></div></section></div>";
    function $(s) { return box.querySelector(s); }
    var clock = window.Uhr.mount($("#uh-clock"), { time: "14:30" }), train = $(".uh-train"), zones = [], goal = null, good = 0, all = 0, clean = true, mode = "look";
    [["nach", 0, 30, 60, 88, "past"], ["vor", 30, 60, 60, 88, "to"], ["genau", 59.4, 0.6, 47, 98], ["viertel", 14.4, 15.6, 60, 98], ["viertel", 44.4, 45.6, 60, 98], ["halb", 29.4, 30.6, 47, 98]].forEach(function (z) {
      zones.push([z[0], clock.zone({ from: z[1], to: z[2], r0: z[3], r1: z[4], cls: "z-" + z[0], label: z[5], labelR: 36 })]);
    });
    function render(v) {
      $(".uh-now").textContent = v.h + ":" + (v.m < 10 ? "0" : "") + v.m;
      $(".uh-vars").innerHTML = said(v.h, v.m).map(function (x, i) { return "<li class=\"uh-v" + (i ? "" : " is-main") + "\"><span class=\"de\" lang=\"en\" dir=\"ltr\">" + esc(x[0]) + kit.say(x[0].split(", ")[0]) + "</span><span class=\"uh-tags\"><span class=\"uh-tag\">" + esc(x[1]) + "</span></span></li>"; }).join("");
      var on = { genau: !v.m, halb: v.m === 30, viertel: v.m % 30 === 15, nach: v.m > 0 && v.m <= 30, vor: v.m > 30 };
      zones.forEach(function (z) { var side = z[0] !== "viertel" || (z[1] === zones[3][1]) === (v.m === 15); z[1].classList.toggle("on", !!on[z[0]] && side); });
      [].forEach.call(box.querySelectorAll(".uh-z"), function (b) { b.classList.toggle("on", !!on[b.dataset.z]); });
    }
    $(".uh-zones").addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var z = b.getAttribute("aria-pressed") === "true" ? "" : b.dataset.z;
      train.classList.toggle("picking", !!z);
      zones.forEach(function (x) { x[1].classList.toggle("pick", x[0] === z); });
      [].forEach.call(box.querySelectorAll(".uh-z"), function (x) { x.setAttribute("aria-pressed", String(x.dataset.z === z)); });
    });
    var check = $(".en-check"), skip = $(".en-skip"), next = $(".en-next"), res = $(".en-task .en-res");
    check.textContent = t("kt.check"); skip.textContent = t("zw.skip"); next.textContent = t("rm.next");
    function ask() {
      var was = goal;
      do goal = { h: Math.floor(Math.random() * 12), m: pickOf([0, 5, 10, 15, 15, 20, 25, 30, 30, 35, 40, 45, 45, 50, 55]) }; while (was && was.h === goal.h && was.m === goal.m);
      $(".en-task .en-q").innerHTML = esc(main(goal.h, goal.m)) + kit.say(main(goal.h, goal.m));
      res.innerHTML = ""; clean = true; next.disabled = true; check.disabled = skip.disabled = false;
    }
    function end(ok) {
      all++; if (ok && clean) good++;
      check.disabled = skip.disabled = true; next.disabled = false; next.focus({ preventScroll: true });
      $(".en-score").textContent = t("zw.score", { a: good, b: all });
    }
    check.onclick = function () {
      var v = clock.get(), ok = v.h % 12 === goal.h && v.m === goal.m;
      res.innerHTML = "<p class=\"" + (ok ? "en-ok" : "en-no") + "\">" + esc(t(ok ? "tt.right" : "rm.no")) + "</p>" + (ok ? "" : "<p class=\"en-line\" lang=\"en\" dir=\"ltr\">" + esc(main(v.h, v.m)) + "</p>");
      if (ok) end(true); else clean = false;
    };
    skip.onclick = function () { clean = false; clock.set(goal.h, goal.m); res.innerHTML = "<p class=\"en-line\" dir=\"ltr\">" + (goal.h || 12) + ":" + (goal.m < 10 ? "0" : "") + goal.m + "</p>"; end(false); };
    next.onclick = ask;
    function set(m) {
      mode = m;
      [].forEach.call(box.querySelectorAll(".en-mode button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.m === m)); });
      $(".en-look").hidden = m !== "look"; $(".en-task").hidden = m === "look"; train.classList.toggle("no-zones", m !== "look");
      if (m === "task" && !goal) ask();
    }
    $(".en-mode").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b && b.dataset.m !== mode) set(b.dataset.m); });
    clock.on(render); render(clock.get()); set("look");
  };
})();
