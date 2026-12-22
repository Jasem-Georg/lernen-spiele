/* Тренажёр «Как пройти»: большие карты города, транспорт и схема линий.
   Город — сетка 6×5 перекрёстков (узел "i,j"), часть улиц убрана (cut),
   часть — дорожки в парке (paths). Места стоят в кварталах: block [i, j] и
   сторона квартала n/s/w/e, к которой оно прилегает.
   Шаг маршрута — одно из трёх:
     mv: [[действие, узел], …] — пешком: на узле g прямо, l налево, r направо, потом до узла;
     board: [линия, конечная] — сесть на линию в сторону конечной;
     ride: узел — ехать до этой остановки и выйти.
   alt — неверные фразы для режима «Объясни». Переводы — TR (ru, uk, ar, sy, ku, tr). */
(function () {
  "use strict";

  var W = 800, H = 600;
  function X(i) { return 60 + 136 * i; }
  function Y(j) { return 50 + 125 * j; }

  function grid(cut, paths) {
    var nodes = {}, ways = [], i, j;
    for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) nodes[i + "," + j] = [X(i), Y(j)];
    function key(a, b) { return a < b ? a + "-" + b : b + "-" + a; }
    var c = {}, p = {};
    (cut || []).forEach(function (e) { var s = e.split("-"); c[key(s[0], s[1])] = 1; });
    (paths || []).forEach(function (e) { var s = e.split("-"); p[key(s[0], s[1])] = 1; });
    for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) {
      var a = i + "," + j;
      [[i + 1, j], [i, j + 1]].forEach(function (n) {
        if (n[0] > 5 || n[1] > 4) return;
        var b = n[0] + "," + n[1], k = key(a, b);
        if (!c[k]) ways.push(p[k] ? [a, b, "path"] : [a, b]);
      });
    }
    return { nodes: nodes, ways: ways };
  }

  function city(o) {
    var g = grid(o.cut, o.paths);
    o.nodes = g.nodes; o.ways = g.ways;
    o.places.forEach(function (pl) {
      var bi = pl.block[0], bj = pl.block[1], x0 = X(bi), x1 = X(bi + 1), y0 = Y(bj), y1 = Y(bj + 1);
      pl.w = 100; pl.h = 38;
      pl.x = pl.side === "w" ? x0 + 17 : pl.side === "e" ? x1 - 17 - pl.w : (x0 + x1) / 2 - pl.w / 2;
      pl.y = pl.side === "n" ? y0 + 17 : pl.side === "s" ? y1 - 17 - pl.h : (y0 + y1) / 2 - pl.h / 2;
    });
    return o;
  }

  var MAPS = {
    altstadt: city({
      kind: "walk", start: "2,4",
      cut: ["4,0-5,0", "5,0-5,1", "3,4-4,4", "0,4-1,4", "5,3-5,4"],
      platz: { node: "2,1", de: "Marktplatz" },
      ampel: ["2,3"],
      places: [
        { id: "rathaus", block: [2, 0], side: "n", de: "Rathaus" },
        { id: "cafe", block: [2, 1], side: "n", de: "Café" },
        { id: "kirche", block: [1, 2], side: "e", de: "Kirche" },
        { id: "apotheke", block: [3, 1], side: "s", de: "Apotheke" },
        { id: "bibliothek", block: [4, 1], side: "s", de: "Bibliothek" },
        { id: "schule", block: [0, 1], side: "w", de: "Schule" },
        { id: "post", block: [1, 0], side: "s", de: "Post" },
        { id: "supermarkt", block: [3, 3], side: "n", de: "Supermarkt" },
        { id: "kino", block: [4, 3], side: "n", de: "Kino" },
        { id: "baeckerei", block: [0, 3], side: "n", de: "Bäckerei" }
      ]
    }),
    fluss: city({
      kind: "walk", start: "2,4",
      cut: ["0,2-0,3", "2,2-2,3", "4,2-4,3", "5,2-5,3"],
      paths: ["3,0-3,1", "3,1-3,2", "2,1-3,1", "3,1-4,1"],
      river: [345, 382], bridges: ["1", "3"],
      park: [X(2) + 13, Y(0) + 13, X(4) - X(2) - 26, Y(2) - Y(0) - 26],
      places: [
        { id: "krankenhaus", block: [4, 0], side: "n", de: "Krankenhaus" },
        { id: "schwimmbad", block: [0, 1], side: "w", de: "Schwimmbad" },
        { id: "bahnhof", block: [4, 3], side: "n", de: "Bahnhof" },
        { id: "kino", block: [1, 3], side: "n", de: "Kino" },
        { id: "museum", block: [4, 1], side: "w", de: "Museum" },
        { id: "baeckerei", block: [1, 1], side: "s", de: "Bäckerei" },
        { id: "markt", block: [2, 3], side: "s", de: "Supermarkt" }
      ]
    }),
    stadt: city({
      kind: "mix", start: "1,4",
      cut: ["0,0-1,0", "5,3-5,4"],
      lines: {
        t3: { de: "Straßenbahn 3", tag: "3", color: "#e0605a", stops: ["0,2", "1,2", "2,2", "3,2", "4,2", "5,2"] },
        b12: { de: "Bus 12", tag: "12", color: "#3f8fd2", stops: ["4,4", "4,3", "4,2", "4,1", "4,0"] }
      },
      stops: { "0,2": "Zoo", "1,2": "Goethestraße", "2,2": "Marktplatz", "3,2": "Theater", "4,2": "Universität", "5,2": "Klinikum",
        "4,4": "Sportplatz", "4,3": "Schillerstraße", "4,1": "Kirchplatz", "4,0": "Stadion" },
      places: [
        { id: "kirche", block: [4, 0], side: "s", de: "Kirche" },
        { id: "zoo", block: [0, 2], side: "w", de: "Zoo" },
        { id: "stadion", block: [3, 0], side: "n", de: "Stadion" },
        { id: "theater", block: [3, 2], side: "s", de: "Theater" },
        { id: "post", block: [1, 3], side: "n", de: "Post" },
        { id: "uni", block: [2, 1], side: "s", de: "Universität" }
      ]
    }),
    netz: {
      kind: "net",
      nodes: {
        wes: [80, 300], hbf: [250, 300], rat: [420, 300], mkt: [590, 300], ost: [740, 300],
        nor: [420, 60], uni: [420, 180], goe: [420, 420], sud: [420, 550],
        flu: [250, 60], par: [250, 180], mes: [250, 420], gar: [250, 550],
        zoo: [590, 60], sch: [590, 180], the: [590, 420], kli: [590, 550],
        lin: [80, 180], spo: [740, 180]
      },
      left: ["sch", "mkt"],
      stops: { wes: "Westend", hbf: "Hauptbahnhof", rat: "Rathaus", mkt: "Marktplatz", ost: "Ostpark",
        nor: "Nordheim", uni: "Universität", goe: "Goetheplatz", sud: "Südbahnhof",
        flu: "Flughafen", par: "Parkstraße", mes: "Messe", gar: "Gartenstadt",
        zoo: "Zoo", sch: "Schillerplatz", the: "Theater", kli: "Klinikum", lin: "Lindenweg", spo: "Sportpark" },
      lines: {
        u1: { de: "U1", tag: "U1", color: "#3f8fd2", stops: ["wes", "hbf", "rat", "mkt", "ost"] },
        u2: { de: "U2", tag: "U2", color: "#e0605a", stops: ["nor", "uni", "rat", "goe", "sud"] },
        s3: { de: "S3", tag: "S3", color: "#3fa34d", stops: ["flu", "par", "hbf", "mes", "gar"] },
        t5: { de: "Straßenbahn 5", tag: "5", color: "#e8893a", stops: ["zoo", "sch", "mkt", "the", "kli"] },
        b42: { de: "Bus 42", tag: "42", color: "#9b6fd0", stops: ["lin", "par", "uni", "sch", "spo"] }
      },
      places: []
    }
  };

  var ROUTES = [
    { id: "rathaus", map: "altstadt", goal: "rathaus", q: "Entschuldigung, wie komme ich zum Rathaus?",
      steps: [
        { de: "Gehen Sie geradeaus bis zur zweiten Kreuzung.", alt: ["Gehen Sie geradeaus bis zur ersten Kreuzung.", "Biegen Sie an der ersten Kreuzung links ab."], mv: [["g", "2,3"], ["g", "2,2"]] },
        { de: "An der Kirche biegen Sie links ab.", alt: ["An der Kirche biegen Sie rechts ab.", "An der Kirche gehen Sie geradeaus."], mv: [["l", "1,2"]] },
        { de: "Nehmen Sie die erste Straße rechts.", alt: ["Nehmen Sie die erste Straße links.", "Nehmen Sie die zweite Straße rechts."], mv: [["r", "1,1"]] },
        { de: "Gehen Sie geradeaus bis zum Ende der Straße.", alt: ["Biegen Sie sofort links ab.", "Gehen Sie über den Marktplatz."], mv: [["g", "1,0"]] },
        { de: "Biegen Sie rechts ab und gehen Sie über die nächste Kreuzung.", alt: ["Biegen Sie links ab und gehen Sie über die nächste Kreuzung.", "Biegen Sie rechts ab und gehen Sie zurück."], mv: [["r", "2,0"], ["g", "3,0"]] }
      ],
      end: { de: "Das Rathaus ist auf der rechten Seite.", alt: ["Das Rathaus ist auf der linken Seite.", "Das Rathaus ist am Marktplatz."] } },
    { id: "bibliothek", map: "altstadt", goal: "bibliothek", q: "Wie komme ich zur Bibliothek?",
      steps: [
        { de: "Gehen Sie geradeaus bis zur Ampel.", alt: ["Gehen Sie geradeaus bis zur zweiten Kreuzung.", "Biegen Sie sofort rechts ab."], mv: [["g", "2,3"]] },
        { de: "An der Ampel biegen Sie rechts ab.", alt: ["An der Ampel biegen Sie links ab.", "An der Ampel gehen Sie geradeaus."], mv: [["r", "3,3"]] },
        { de: "Gehen Sie geradeaus über die nächste Kreuzung.", alt: ["Biegen Sie an der nächsten Kreuzung links ab.", "Biegen Sie an der nächsten Kreuzung rechts ab."], mv: [["g", "4,3"]] },
        { de: "Nehmen Sie dann die nächste Straße links.", alt: ["Nehmen Sie dann die nächste Straße rechts.", "Gehen Sie dann immer geradeaus."], mv: [["l", "4,2"]] },
        { de: "An der Apotheke biegen Sie rechts ab.", alt: ["An der Apotheke biegen Sie links ab.", "An der Apotheke gehen Sie geradeaus."], mv: [["r", "5,2"]] }
      ],
      end: { de: "Die Bibliothek ist auf der linken Seite.", alt: ["Die Bibliothek ist auf der rechten Seite.", "Die Bibliothek ist neben der Kirche."] } },
    { id: "cafe", map: "altstadt", goal: "cafe", q: "Entschuldigung, wo ist hier ein Café?",
      steps: [
        { de: "Gehen Sie geradeaus bis zur Ampel.", alt: ["Gehen Sie geradeaus bis zum Ende der Straße.", "Biegen Sie sofort links ab."], mv: [["g", "2,3"]] },
        { de: "An der Ampel biegen Sie links ab.", alt: ["An der Ampel biegen Sie rechts ab.", "An der Ampel gehen Sie geradeaus."], mv: [["l", "1,3"]] },
        { de: "Nehmen Sie die zweite Straße rechts.", alt: ["Nehmen Sie die erste Straße rechts.", "Nehmen Sie die zweite Straße links."], mv: [["g", "0,3"], ["r", "0,2"]] },
        { de: "Gehen Sie geradeaus bis zur Schule.", alt: ["Biegen Sie an der Schule links ab.", "Gehen Sie zurück bis zur Ampel."], mv: [["g", "0,1"]] },
        { de: "An der Schule biegen Sie rechts ab.", alt: ["An der Schule biegen Sie links ab.", "An der Schule gehen Sie geradeaus."], mv: [["r", "1,1"]] },
        { de: "Gehen Sie geradeaus über den Marktplatz.", alt: ["Biegen Sie am Marktplatz links ab.", "Biegen Sie am Marktplatz rechts ab."], mv: [["g", "2,1"], ["g", "3,1"]] }
      ],
      end: { de: "Das Café ist auf der rechten Seite.", alt: ["Das Café ist auf der linken Seite.", "Das Café ist neben der Schule."] } },
    { id: "krankenhaus", map: "fluss", goal: "krankenhaus", q: "Wie komme ich zum Krankenhaus?",
      steps: [
        { de: "Gehen Sie geradeaus bis zum Fluss.", alt: ["Gehen Sie über die Brücke.", "Biegen Sie sofort rechts ab."], mv: [["g", "2,3"]] },
        { de: "Gehen Sie rechts bis zur Brücke.", alt: ["Gehen Sie links bis zur Brücke.", "Gehen Sie geradeaus über die Brücke."], mv: [["r", "3,3"]] },
        { de: "Gehen Sie links über die Brücke.", alt: ["Gehen Sie rechts über die Brücke.", "Gehen Sie am Fluss entlang."], mv: [["l", "3,2"]] },
        { de: "Gehen Sie geradeaus durch den Park.", alt: ["Gehen Sie am Park vorbei.", "Biegen Sie im Park links ab."], mv: [["g", "3,1"], ["g", "3,0"]] },
        { de: "Am Ende des Parks biegen Sie rechts ab.", alt: ["Am Ende des Parks biegen Sie links ab.", "Am Ende des Parks gehen Sie zurück."], mv: [["r", "4,0"]] },
        { de: "Gehen Sie geradeaus über die Kreuzung.", alt: ["Biegen Sie an der Kreuzung rechts ab.", "Biegen Sie an der Kreuzung links ab."], mv: [["g", "5,0"]] }
      ],
      end: { de: "Das Krankenhaus ist auf der rechten Seite.", alt: ["Das Krankenhaus ist auf der linken Seite.", "Das Krankenhaus ist im Park."] } },
    { id: "schwimmbad", map: "fluss", goal: "schwimmbad", q: "Entschuldigung, wo ist das Schwimmbad?",
      steps: [
        { de: "Gehen Sie geradeaus bis zum Fluss.", alt: ["Biegen Sie sofort links ab.", "Gehen Sie geradeaus durch den Park."], mv: [["g", "2,3"]] },
        { de: "Gehen Sie links am Fluss entlang bis zur Brücke.", alt: ["Gehen Sie rechts am Fluss entlang bis zur Brücke.", "Gehen Sie geradeaus über den Fluss."], mv: [["l", "1,3"]] },
        { de: "Gehen Sie rechts über die Brücke.", alt: ["Gehen Sie links über die Brücke.", "Gehen Sie am Fluss entlang."], mv: [["r", "1,2"]] },
        { de: "Nach der Brücke biegen Sie links ab.", alt: ["Nach der Brücke biegen Sie rechts ab.", "Nach der Brücke gehen Sie geradeaus."], mv: [["l", "0,2"]] },
        { de: "Am Ende der Straße biegen Sie rechts ab.", alt: ["Am Ende der Straße biegen Sie links ab.", "Am Ende der Straße gehen Sie zurück."], mv: [["r", "0,1"]] }
      ],
      end: { de: "Das Schwimmbad ist auf der rechten Seite.", alt: ["Das Schwimmbad ist auf der linken Seite.", "Das Schwimmbad ist hinter dem Park."] } },
    { id: "bahnhof", map: "fluss", goal: "bahnhof", q: "Entschuldigung, wie komme ich zum Bahnhof?",
      steps: [
        { de: "Biegen Sie sofort rechts ab.", alt: ["Biegen Sie sofort links ab.", "Gehen Sie geradeaus bis zum Fluss."], mv: [["r", "3,4"]] },
        { de: "Gehen Sie geradeaus bis zum Ende der Straße.", alt: ["Biegen Sie an der nächsten Kreuzung links ab.", "Gehen Sie über die Brücke."], mv: [["g", "4,4"], ["g", "5,4"]] },
        { de: "Biegen Sie links ab und gehen Sie bis zum Fluss.", alt: ["Biegen Sie rechts ab und gehen Sie bis zum Fluss.", "Gehen Sie über die Brücke."], mv: [["l", "5,3"]] },
        { de: "Gehen Sie links am Fluss entlang.", alt: ["Gehen Sie rechts am Fluss entlang.", "Gehen Sie über die Brücke."], mv: [["l", "4,3"]] }
      ],
      end: { de: "Der Bahnhof ist auf der linken Seite.", alt: ["Der Bahnhof ist auf der rechten Seite.", "Der Bahnhof ist auf der anderen Seite vom Fluss."] } },
    { id: "kirche", map: "stadt", goal: "kirche", q: "Wie komme ich zur Kirche am Kirchplatz?",
      steps: [
        { de: "Gehen Sie geradeaus bis zur Haltestelle Goethestraße.", alt: ["Biegen Sie sofort rechts ab.", "Gehen Sie bis zur Haltestelle Sportplatz."], mv: [["g", "1,3"], ["g", "1,2"]] },
        { de: "Nehmen Sie die Straßenbahn 3 Richtung Klinikum.", alt: ["Nehmen Sie die Straßenbahn 3 Richtung Zoo.", "Nehmen Sie den Bus 12 Richtung Stadion."], board: ["t3", "Klinikum"] },
        { de: "Fahren Sie drei Stationen bis zur Universität.", alt: ["Fahren Sie zwei Stationen bis zum Theater.", "Fahren Sie bis zur Endstation."], ride: "4,2" },
        { de: "Steigen Sie an der Universität in den Bus 12 Richtung Stadion um.", alt: ["Steigen Sie an der Universität in den Bus 12 Richtung Sportplatz um.", "Bleiben Sie in der Straßenbahn sitzen."], board: ["b12", "Stadion"] },
        { de: "Fahren Sie eine Station bis zum Kirchplatz.", alt: ["Fahren Sie zwei Stationen bis zum Stadion.", "Fahren Sie bis zur Endstation."], ride: "4,1" },
        { de: "Steigen Sie aus und biegen Sie rechts ab.", alt: ["Steigen Sie aus und biegen Sie links ab.", "Steigen Sie aus und gehen Sie zurück."], mv: [["r", "5,1"]] }
      ],
      end: { de: "Die Kirche ist auf der linken Seite.", alt: ["Die Kirche ist auf der rechten Seite.", "Die Kirche ist neben dem Stadion."] } },
    { id: "zoo", map: "stadt", goal: "zoo", q: "Wie komme ich zum Zoo?",
      steps: [
        { de: "Gehen Sie geradeaus bis zur Haltestelle Goethestraße.", alt: ["Biegen Sie sofort links ab.", "Gehen Sie bis zur Haltestelle Sportplatz."], mv: [["g", "1,3"], ["g", "1,2"]] },
        { de: "Nehmen Sie die Straßenbahn 3 Richtung Zoo.", alt: ["Nehmen Sie die Straßenbahn 3 Richtung Klinikum.", "Nehmen Sie den Bus 12 Richtung Sportplatz."], board: ["t3", "Zoo"] },
        { de: "Fahren Sie bis zur Endstation.", alt: ["Fahren Sie drei Stationen bis zur Universität.", "Fahren Sie zwei Stationen bis zum Theater."], ride: "0,2" },
        { de: "Steigen Sie aus und gehen Sie links.", alt: ["Steigen Sie aus und gehen Sie rechts.", "Steigen Sie aus und gehen Sie geradeaus."], mv: [["l", "0,3"]] }
      ],
      end: { de: "Der Zoo ist auf der linken Seite.", alt: ["Der Zoo ist auf der rechten Seite.", "Der Zoo ist neben der Universität."] } },
    { id: "stadion", map: "stadt", goal: "stadion", q: "Wie komme ich zum Stadion?",
      steps: [
        { de: "Biegen Sie sofort rechts ab.", alt: ["Biegen Sie sofort links ab.", "Gehen Sie geradeaus bis zur Haltestelle Goethestraße."], mv: [["r", "2,4"]] },
        { de: "Gehen Sie geradeaus bis zur Haltestelle Sportplatz.", alt: ["Biegen Sie an der nächsten Kreuzung links ab.", "Gehen Sie bis zur Haltestelle Goethestraße."], mv: [["g", "3,4"], ["g", "4,4"]] },
        { de: "Nehmen Sie den Bus 12 Richtung Stadion.", alt: ["Nehmen Sie die Straßenbahn 3 Richtung Zoo.", "Nehmen Sie die Straßenbahn 3 Richtung Klinikum."], board: ["b12", "Stadion"] },
        { de: "Fahren Sie bis zur Endhaltestelle Stadion.", alt: ["Fahren Sie eine Station bis zum Kirchplatz.", "Fahren Sie drei Stationen bis zur Universität."], ride: "4,0" },
        { de: "Steigen Sie aus und gehen Sie links.", alt: ["Steigen Sie aus und gehen Sie rechts.", "Steigen Sie aus und gehen Sie geradeaus."], mv: [["l", "3,0"]] }
      ],
      end: { de: "Das Stadion ist auf der linken Seite.", alt: ["Das Stadion ist auf der rechten Seite.", "Das Stadion ist neben dem Zoo."] } },
    { id: "n-zoo", map: "netz", start: "flu", label: "Flughafen → Zoo", q: "Ich bin am Flughafen. Wie komme ich zum Zoo?",
      steps: [
        { de: "Nehmen Sie die S3 Richtung Gartenstadt.", alt: ["Nehmen Sie den Bus 42 Richtung Sportpark.", "Nehmen Sie die U1 Richtung Ostpark."], board: ["s3", "Gartenstadt"] },
        { de: "Fahren Sie zwei Stationen bis zum Hauptbahnhof.", alt: ["Fahren Sie eine Station bis zur Parkstraße.", "Fahren Sie bis zur Endstation."], ride: "hbf" },
        { de: "Steigen Sie am Hauptbahnhof in die U1 Richtung Ostpark um.", alt: ["Steigen Sie am Hauptbahnhof in die U1 Richtung Westend um.", "Bleiben Sie in der S3 sitzen."], board: ["u1", "Ostpark"] },
        { de: "Fahren Sie zwei Stationen bis zum Marktplatz.", alt: ["Fahren Sie eine Station bis zum Rathaus.", "Fahren Sie bis zur Endstation."], ride: "mkt" },
        { de: "Dort steigen Sie in die Straßenbahn 5 Richtung Zoo um.", alt: ["Dort steigen Sie in die Straßenbahn 5 Richtung Klinikum um.", "Dort steigen Sie in die U1 Richtung Westend um."], board: ["t5", "Zoo"] },
        { de: "Fahren Sie bis zur Endstation.", alt: ["Fahren Sie eine Station bis zum Schillerplatz.", "Fahren Sie zwei Stationen bis zum Theater."], ride: "zoo" }
      ],
      end: { de: "Dann sind Sie am Zoo.", alt: [] } },
    { id: "n-uni", map: "netz", start: "wes", label: "Westend → Universität", q: "Wie komme ich von Westend zur Universität?",
      steps: [
        { de: "Nehmen Sie die U1 Richtung Ostpark.", alt: ["Nehmen Sie die U1 Richtung Westend.", "Nehmen Sie die U2 Richtung Nordheim."], board: ["u1", "Ostpark"] },
        { de: "Fahren Sie zwei Stationen bis zum Rathaus.", alt: ["Fahren Sie eine Station bis zum Hauptbahnhof.", "Fahren Sie bis zur Endstation."], ride: "rat" },
        { de: "Am Rathaus steigen Sie in die U2 Richtung Nordheim um.", alt: ["Am Rathaus steigen Sie in die U2 Richtung Südbahnhof um.", "Bleiben Sie in der U1 sitzen."], board: ["u2", "Nordheim"] },
        { de: "Fahren Sie eine Station bis zur Universität.", alt: ["Fahren Sie bis zur Endstation.", "Fahren Sie zwei Stationen bis zum Goetheplatz."], ride: "uni" }
      ],
      end: { de: "Dann sind Sie an der Universität.", alt: [] } },
    { id: "n-sport", map: "netz", start: "sud", label: "Südbahnhof → Sportpark", q: "Wie komme ich vom Südbahnhof zum Sportpark?",
      steps: [
        { de: "Nehmen Sie die U2 Richtung Nordheim.", alt: ["Nehmen Sie den Bus 42 Richtung Sportpark.", "Nehmen Sie die S3 Richtung Flughafen."], board: ["u2", "Nordheim"] },
        { de: "Fahren Sie drei Stationen bis zur Universität.", alt: ["Fahren Sie zwei Stationen bis zum Rathaus.", "Fahren Sie bis zur Endstation."], ride: "uni" },
        { de: "Steigen Sie an der Universität in den Bus 42 Richtung Sportpark um.", alt: ["Steigen Sie an der Universität in den Bus 42 Richtung Lindenweg um.", "Bleiben Sie in der U2 sitzen."], board: ["b42", "Sportpark"] },
        { de: "Fahren Sie bis zur Endstation.", alt: ["Fahren Sie eine Station bis zum Schillerplatz.", "Fahren Sie zwei Stationen bis zur Parkstraße."], ride: "spo" }
      ],
      end: { de: "Dann sind Sie am Sportpark.", alt: [] } },
    { id: "n-messe", map: "netz", start: "ost", label: "Ostpark → Messe", q: "Wie komme ich vom Ostpark zur Messe?",
      steps: [
        { de: "Nehmen Sie die U1 Richtung Westend.", alt: ["Nehmen Sie die U1 Richtung Ostpark.", "Nehmen Sie die S3 Richtung Gartenstadt."], board: ["u1", "Westend"] },
        { de: "Fahren Sie drei Stationen bis zum Hauptbahnhof.", alt: ["Fahren Sie zwei Stationen bis zum Rathaus.", "Fahren Sie bis zur Endstation."], ride: "hbf" },
        { de: "Am Hauptbahnhof steigen Sie in die S3 Richtung Gartenstadt um.", alt: ["Am Hauptbahnhof steigen Sie in die S3 Richtung Flughafen um.", "Bleiben Sie in der U1 sitzen."], board: ["s3", "Gartenstadt"] },
        { de: "Fahren Sie eine Station bis zur Messe.", alt: ["Fahren Sie bis zur Endstation.", "Fahren Sie zwei Stationen bis zur Gartenstadt."], ride: "mes" }
      ],
      end: { de: "Dann sind Sie an der Messe.", alt: [] } }
  ];

  var TR = {
    "Entschuldigung, wie komme ich zum Rathaus?": ["Извините, как пройти к ратуше?", "Перепрошую, як пройти до ратуші?", "عفوًا، كيف أصل إلى البلدية؟", "لو سمحت، كيف بوصل عالبلدية؟", "ببورە، چۆن بگەمە شارەوانی؟", "Affedersiniz, belediyeye nasıl giderim?", "Excuse me, how do I get to the town hall?"],
    "Wie komme ich zur Bibliothek?": ["Как пройти к библиотеке?", "Як пройти до бібліотеки?", "كيف أصل إلى المكتبة؟", "كيف بوصل عالمكتبة؟", "چۆن بگەمە کتێبخانە؟", "Kütüphaneye nasıl giderim?", "How do I get to the library?"],
    "Entschuldigung, wo ist hier ein Café?": ["Извините, где здесь кафе?", "Перепрошую, де тут кафе?", "عفوًا، أين يوجد مقهى هنا؟", "لو سمحت، وين في قهوة هون؟", "ببورە، کافێیەک لێرە لە کوێیە؟", "Affedersiniz, buralarda kafe nerede?", "Excuse me, where is there a café here?"],
    "Wie komme ich zum Krankenhaus?": ["Как пройти к больнице?", "Як пройти до лікарні?", "كيف أصل إلى المستشفى؟", "كيف بوصل عالمستشفى؟", "چۆن بگەمە نەخۆشخانە؟", "Hastaneye nasıl giderim?", "How do I get to the hospital?"],
    "Entschuldigung, wo ist das Schwimmbad?": ["Извините, где бассейн?", "Перепрошую, де басейн?", "عفوًا، أين المسبح؟", "لو سمحت، وين المسبح؟", "ببورە، مەلەوانگەکە لە کوێیە؟", "Affedersiniz, yüzme havuzu nerede?", "Excuse me, where is the swimming pool?"],
    "Entschuldigung, wie komme ich zum Bahnhof?": ["Извините, как пройти к вокзалу?", "Перепрошую, як пройти до вокзалу?", "عفوًا، كيف أصل إلى محطة القطار؟", "لو سمحت، كيف بوصل عالمحطة؟", "ببورە، چۆن بگەمە وێستگەی شەمەندەفەر؟", "Affedersiniz, istasyona nasıl giderim?", "Excuse me, how do I get to the station?"],
    "Wie komme ich zur Kirche am Kirchplatz?": ["Как добраться до церкви на Kirchplatz?", "Як дістатися до церкви на Kirchplatz?", "كيف أصل إلى الكنيسة في Kirchplatz؟", "كيف بوصل عالكنيسة بـKirchplatz؟", "چۆن بگەمە کڵێساکەی Kirchplatz؟", "Kirchplatz'taki kiliseye nasıl giderim?", "How do I get to the church on Kirchplatz?"],
    "Wie komme ich zum Zoo?": ["Как добраться до зоопарка?", "Як дістатися до зоопарку?", "كيف أصل إلى حديقة الحيوان؟", "كيف بوصل عحديقة الحيوانات؟", "چۆن بگەمە باخچەی ئاژەڵان؟", "Hayvanat bahçesine nasıl giderim?", "How do I get to the zoo?"],
    "Wie komme ich zum Stadion?": ["Как добраться до стадиона?", "Як дістатися до стадіону?", "كيف أصل إلى الملعب؟", "كيف بوصل عالملعب؟", "چۆن بگەمە یاریگاکە؟", "Stadyuma nasıl giderim?", "How do I get to the stadium?"],
    "Ich bin am Flughafen. Wie komme ich zum Zoo?": ["Я в аэропорту. Как добраться до зоопарка?", "Я в аеропорту. Як дістатися до зоопарку?", "أنا في المطار. كيف أصل إلى حديقة الحيوان؟", "أنا بالمطار. كيف بوصل عحديقة الحيوانات؟", "لە فڕۆکەخانەم. چۆن بگەمە باخچەی ئاژەڵان؟", "Havalimanındayım. Hayvanat bahçesine nasıl giderim?", "I'm at the airport. How do I get to the zoo?"],
    "Wie komme ich von Westend zur Universität?": ["Как добраться из Westend до университета?", "Як дістатися з Westend до університету?", "كيف أصل من Westend إلى الجامعة؟", "كيف بوصل من Westend عالجامعة؟", "چۆن لە Westendەوە بگەمە زانکۆ؟", "Westend'den üniversiteye nasıl giderim?", "How do I get from Westend to the university?"],
    "Wie komme ich vom Südbahnhof zum Sportpark?": ["Как добраться от Südbahnhof до Sportpark?", "Як дістатися від Südbahnhof до Sportpark?", "كيف أصل من Südbahnhof إلى Sportpark؟", "كيف بوصل من Südbahnhof عالـSportpark؟", "چۆن لە Südbahnhofەوە بگەمە Sportpark؟", "Südbahnhof'tan Sportpark'a nasıl giderim?", "How do I get from Südbahnhof to Sportpark?"],
    "Wie komme ich vom Ostpark zur Messe?": ["Как добраться от Ostpark до выставочного центра?", "Як дістатися від Ostpark до виставкового центру?", "كيف أصل من Ostpark إلى المعرض؟", "كيف بوصل من Ostpark عالمعرض؟", "چۆن لە Ostparkەوە بگەمە پێشانگا؟", "Ostpark'tan fuar alanına nasıl giderim?", "How do I get from Ostpark to the trade fair?"],

    "Gehen Sie geradeaus bis zur zweiten Kreuzung.": ["Идите прямо до второго перекрёстка.", "Ідіть прямо до другого перехрестя.", "امشِ مباشرة حتى التقاطع الثاني.", "امشي دغري لحد تاني مفرق.", "ڕاستەوخۆ بڕۆ تا چوارڕیانی دووەم.", "İkinci kavşağa kadar düz gidin.", "Go straight on to the second crossroads."],
    "An der Kirche biegen Sie links ab.": ["У церкви поверните налево.", "Біля церкви поверніть ліворуч.", "عند الكنيسة انعطف يسارًا.", "عند الكنيسة لفّ شمال.", "لای کڵێساکە بەلای چەپدا بپێچەوە.", "Kilisede sola dönün.", "Turn left at the church."],
    "Nehmen Sie die erste Straße rechts.": ["Сверните на первую улицу направо.", "Зверніть на першу вулицю праворуч.", "خذ الشارع الأول على اليمين.", "خود أول شارع عاليمين.", "شەقامی یەکەم بەلای ڕاستدا بگرە.", "İlk sokaktan sağa dönün.", "Take the first street on the right."],
    "Gehen Sie geradeaus bis zum Ende der Straße.": ["Идите прямо до конца улицы.", "Ідіть прямо до кінця вулиці.", "امشِ مباشرة حتى نهاية الشارع.", "امشي دغري لآخر الشارع.", "ڕاستەوخۆ بڕۆ تا کۆتایی شەقامەکە.", "Sokağın sonuna kadar düz gidin.", "Go straight on to the end of the street."],
    "Biegen Sie rechts ab und gehen Sie über die nächste Kreuzung.": ["Поверните направо и пройдите следующий перекрёсток.", "Поверніть праворуч і пройдіть наступне перехрестя.", "انعطف يمينًا واعبر التقاطع التالي.", "لفّ يمين وقطع المفرق الجاي.", "بەلای ڕاستدا بپێچەوە و بە چوارڕیانی داهاتوودا تێپەڕە.", "Sağa dönün ve bir sonraki kavşağı geçin.", "Turn right and go over the next crossroads."],
    "Das Rathaus ist auf der rechten Seite.": ["Ратуша будет справа.", "Ратуша буде праворуч.", "البلدية على الجهة اليمنى.", "البلدية عاليمين.", "شارەوانی لە لای ڕاستە.", "Belediye sağ tarafta.", "The town hall is on the right-hand side."],
    "Gehen Sie geradeaus bis zur Ampel.": ["Идите прямо до светофора.", "Ідіть прямо до світлофора.", "امشِ مباشرة حتى إشارة المرور.", "امشي دغري لحد الإشارة.", "ڕاستەوخۆ بڕۆ تا گڵۆپی هاتوچۆ.", "Trafik ışığına kadar düz gidin.", "Go straight on to the traffic lights."],
    "An der Ampel biegen Sie rechts ab.": ["У светофора поверните направо.", "Біля світлофора поверніть праворуч.", "عند إشارة المرور انعطف يمينًا.", "عند الإشارة لفّ يمين.", "لای گڵۆپی هاتوچۆ بەلای ڕاستدا بپێچەوە.", "Trafik ışığında sağa dönün.", "Turn right at the traffic lights."],
    "An der Ampel biegen Sie links ab.": ["У светофора поверните налево.", "Біля світлофора поверніть ліворуч.", "عند إشارة المرور انعطف يسارًا.", "عند الإشارة لفّ شمال.", "لای گڵۆپی هاتوچۆ بەلای چەپدا بپێچەوە.", "Trafik ışığında sola dönün.", "Turn left at the traffic lights."],
    "Gehen Sie geradeaus über die nächste Kreuzung.": ["Идите прямо через следующий перекрёсток.", "Ідіть прямо через наступне перехрестя.", "امشِ مباشرة واعبر التقاطع التالي.", "امشي دغري وقطع المفرق الجاي.", "ڕاستەوخۆ بڕۆ و بە چوارڕیانی داهاتوودا تێپەڕە.", "Düz gidin, bir sonraki kavşağı geçin.", "Go straight on over the next crossroads."],
    "Nehmen Sie dann die nächste Straße links.": ["Затем сверните на следующую улицу налево.", "Потім зверніть на наступну вулицю ліворуч.", "ثم خذ الشارع التالي على اليسار.", "بعدين خود الشارع الجاي عالشمال.", "پاشان شەقامی داهاتوو بەلای چەپدا بگرە.", "Sonra bir sonraki sokaktan sola dönün.", "Then take the next street on the left."],
    "An der Apotheke biegen Sie rechts ab.": ["У аптеки поверните направо.", "Біля аптеки поверніть праворуч.", "عند الصيدلية انعطف يمينًا.", "عند الصيدلية لفّ يمين.", "لای دەرمانخانەکە بەلای ڕاستدا بپێچەوە.", "Eczanede sağa dönün.", "Turn right at the pharmacy."],
    "Die Bibliothek ist auf der linken Seite.": ["Библиотека будет слева.", "Бібліотека буде ліворуч.", "المكتبة على الجهة اليسرى.", "المكتبة عالشمال.", "کتێبخانەکە لە لای چەپە.", "Kütüphane sol tarafta.", "The library is on the left-hand side."],
    "Nehmen Sie die zweite Straße rechts.": ["Сверните на вторую улицу направо.", "Зверніть на другу вулицю праворуч.", "خذ الشارع الثاني على اليمين.", "خود تاني شارع عاليمين.", "شەقامی دووەم بەلای ڕاستدا بگرە.", "İkinci sokaktan sağa dönün.", "Take the second street on the right."],
    "Gehen Sie geradeaus bis zur Schule.": ["Идите прямо до школы.", "Ідіть прямо до школи.", "امشِ مباشرة حتى المدرسة.", "امشي دغري لحد المدرسة.", "ڕاستەوخۆ بڕۆ تا قوتابخانەکە.", "Okula kadar düz gidin.", "Go straight on to the school."],
    "An der Schule biegen Sie rechts ab.": ["У школы поверните направо.", "Біля школи поверніть праворуч.", "عند المدرسة انعطف يمينًا.", "عند المدرسة لفّ يمين.", "لای قوتابخانەکە بەلای ڕاستدا بپێچەوە.", "Okulda sağa dönün.", "Turn right at the school."],
    "Gehen Sie geradeaus über den Marktplatz.": ["Идите прямо через рыночную площадь.", "Ідіть прямо через ринкову площу.", "امشِ مباشرة عبر ساحة السوق.", "امشي دغري وقطع ساحة السوق.", "ڕاستەوخۆ بڕۆ و بە گۆڕەپانی بازاڕدا تێپەڕە.", "Pazar meydanından düz geçin.", "Go straight on across the market square."],
    "Das Café ist auf der rechten Seite.": ["Кафе будет справа.", "Кафе буде праворуч.", "المقهى على الجهة اليمنى.", "القهوة عاليمين.", "کافێکە لە لای ڕاستە.", "Kafe sağ tarafta.", "The café is on the right-hand side."],
    "Gehen Sie geradeaus bis zum Fluss.": ["Идите прямо до реки.", "Ідіть прямо до річки.", "امشِ مباشرة حتى النهر.", "امشي دغري لحد النهر.", "ڕاستەوخۆ بڕۆ تا ڕووبارەکە.", "Nehre kadar düz gidin.", "Go straight on to the river."],
    "Gehen Sie rechts bis zur Brücke.": ["Идите направо до моста.", "Ідіть праворуч до мосту.", "انعطف يمينًا وامشِ حتى الجسر.", "لفّ يمين وامشي لحد الجسر.", "بەلای ڕاستدا بڕۆ تا پردەکە.", "Sağa dönüp köprüye kadar gidin.", "Go right as far as the bridge."],
    "Gehen Sie links über die Brücke.": ["Поверните налево и перейдите через мост.", "Поверніть ліворуч і перейдіть через міст.", "انعطف يسارًا واعبر الجسر.", "لفّ شمال وقطع الجسر.", "بەلای چەپدا بپێچەوە و بە سەر پردەکەدا بڕۆ.", "Sola dönüp köprüden geçin.", "Go left over the bridge."],
    "Gehen Sie geradeaus durch den Park.": ["Идите прямо через парк.", "Ідіть прямо через парк.", "امشِ مباشرة عبر الحديقة.", "امشي دغري وقطع الحديقة.", "ڕاستەوخۆ بە ناو پارکەکەدا بڕۆ.", "Parkın içinden düz gidin.", "Go straight on through the park."],
    "Am Ende des Parks biegen Sie rechts ab.": ["В конце парка поверните направо.", "Наприкінці парку поверніть праворуч.", "في نهاية الحديقة انعطف يمينًا.", "بآخر الحديقة لفّ يمين.", "لە کۆتایی پارکەکە بەلای ڕاستدا بپێچەوە.", "Parkın sonunda sağa dönün.", "Turn right at the end of the park."],
    "Gehen Sie geradeaus über die Kreuzung.": ["Идите прямо через перекрёсток.", "Ідіть прямо через перехрестя.", "امشِ مباشرة واعبر التقاطع.", "امشي دغري وقطع المفرق.", "ڕاستەوخۆ بڕۆ و بە چوارڕیانەکەدا تێپەڕە.", "Kavşaktan düz geçin.", "Go straight on over the crossroads."],
    "Das Krankenhaus ist auf der rechten Seite.": ["Больница будет справа.", "Лікарня буде праворуч.", "المستشفى على الجهة اليمنى.", "المستشفى عاليمين.", "نەخۆشخانەکە لە لای ڕاستە.", "Hastane sağ tarafta.", "The hospital is on the right-hand side."],
    "Gehen Sie links am Fluss entlang bis zur Brücke.": ["Идите налево вдоль реки до моста.", "Ідіть ліворуч уздовж річки до мосту.", "انعطف يسارًا وامشِ بمحاذاة النهر حتى الجسر.", "لفّ شمال وامشي جنب النهر لحد الجسر.", "بەلای چەپدا بە درێژایی ڕووبارەکە بڕۆ تا پردەکە.", "Sola dönüp nehir boyunca köprüye kadar gidin.", "Go left along the river as far as the bridge."],
    "Gehen Sie rechts über die Brücke.": ["Поверните направо и перейдите через мост.", "Поверніть праворуч і перейдіть через міст.", "انعطف يمينًا واعبر الجسر.", "لفّ يمين وقطع الجسر.", "بەلای ڕاستدا بپێچەوە و بە سەر پردەکەدا بڕۆ.", "Sağa dönüp köprüden geçin.", "Go right over the bridge."],
    "Nach der Brücke biegen Sie links ab.": ["После моста поверните налево.", "Після мосту поверніть ліворуч.", "بعد الجسر انعطف يسارًا.", "بعد الجسر لفّ شمال.", "دوای پردەکە بەلای چەپدا بپێچەوە.", "Köprüden sonra sola dönün.", "Turn left after the bridge."],
    "Am Ende der Straße biegen Sie rechts ab.": ["В конце улицы поверните направо.", "Наприкінці вулиці поверніть праворуч.", "في نهاية الشارع انعطف يمينًا.", "بآخر الشارع لفّ يمين.", "لە کۆتایی شەقامەکە بەلای ڕاستدا بپێچەوە.", "Sokağın sonunda sağa dönün.", "Turn right at the end of the street."],
    "Das Schwimmbad ist auf der rechten Seite.": ["Бассейн будет справа.", "Басейн буде праворуч.", "المسبح على الجهة اليمنى.", "المسبح عاليمين.", "مەلەوانگەکە لە لای ڕاستە.", "Yüzme havuzu sağ tarafta.", "The swimming pool is on the right-hand side."],
    "Biegen Sie sofort rechts ab.": ["Сразу поверните направо.", "Одразу поверніть праворуч.", "انعطف يمينًا فورًا.", "لفّ يمين دغري.", "یەکسەر بەلای ڕاستدا بپێچەوە.", "Hemen sağa dönün.", "Turn right straight away."],
    "Biegen Sie links ab und gehen Sie bis zum Fluss.": ["Поверните налево и идите до реки.", "Поверніть ліворуч і йдіть до річки.", "انعطف يسارًا وامشِ حتى النهر.", "لفّ شمال وامشي لحد النهر.", "بەلای چەپدا بپێچەوە و بڕۆ تا ڕووبارەکە.", "Sola dönüp nehre kadar gidin.", "Turn left and go as far as the river."],
    "Gehen Sie links am Fluss entlang.": ["Идите налево вдоль реки.", "Ідіть ліворуч уздовж річки.", "انعطف يسارًا وامشِ بمحاذاة النهر.", "لفّ شمال وامشي جنب النهر.", "بەلای چەپدا بە درێژایی ڕووبارەکە بڕۆ.", "Sola dönüp nehir boyunca gidin.", "Go left along the river."],
    "Der Bahnhof ist auf der linken Seite.": ["Вокзал будет слева.", "Вокзал буде ліворуч.", "المحطة على الجهة اليسرى.", "المحطة عالشمال.", "وێستگەکە لە لای چەپە.", "İstasyon sol tarafta.", "The station is on the left-hand side."],

    "Gehen Sie geradeaus bis zur Haltestelle Goethestraße.": ["Идите прямо до остановки Goethestraße.", "Ідіть прямо до зупинки Goethestraße.", "امشِ مباشرة حتى موقف Goethestraße.", "امشي دغري لحد موقف Goethestraße.", "ڕاستەوخۆ بڕۆ تا وێستگەی Goethestraße.", "Goethestraße durağına kadar düz gidin.", "Go straight on to the Goethestraße stop."],
    "Nehmen Sie die Straßenbahn 3 Richtung Klinikum.": ["Садитесь на трамвай 3 в сторону Klinikum.", "Сідайте на трамвай 3 у напрямку Klinikum.", "اركب الترام 3 باتجاه Klinikum.", "اركب الترام 3 باتجاه Klinikum.", "سواری ترامی 3 ببە بەرەو Klinikum.", "Klinikum yönündeki 3 numaralı tramvaya binin.", "Take tram 3 towards Klinikum."],
    "Fahren Sie drei Stationen bis zur Universität.": ["Проедьте три остановки до Universität.", "Проїдьте три зупинки до Universität.", "سافر ثلاث محطات حتى Universität.", "روح تلات محطات لحد Universität.", "سێ وێستگە بڕۆ تا Universität.", "Universität'e kadar üç durak gidin.", "Go three stops to the university."],
    "Steigen Sie an der Universität in den Bus 12 Richtung Stadion um.": ["На остановке Universität пересядьте на автобус 12 в сторону Stadion.", "На зупинці Universität пересядьте на автобус 12 у напрямку Stadion.", "في محطة Universität غيّر إلى الباص 12 باتجاه Stadion.", "بمحطة Universität غيّر عالباص 12 باتجاه Stadion.", "لە وێستگەی Universität بگۆڕە بۆ پاسی 12 بەرەو Stadion.", "Universität durağında Stadion yönündeki 12 numaralı otobüse aktarma yapın.", "At the university, change to bus 12 towards Stadion."],
    "Fahren Sie eine Station bis zum Kirchplatz.": ["Проедьте одну остановку до Kirchplatz.", "Проїдьте одну зупинку до Kirchplatz.", "سافر محطة واحدة حتى Kirchplatz.", "روح محطة وحدة لحد Kirchplatz.", "یەک وێستگە بڕۆ تا Kirchplatz.", "Kirchplatz'a kadar bir durak gidin.", "Go one stop to Kirchplatz."],
    "Steigen Sie aus und biegen Sie rechts ab.": ["Выйдите и поверните направо.", "Вийдіть і поверніть праворуч.", "انزل وانعطف يمينًا.", "انزال ولفّ يمين.", "دابەزە و بەلای ڕاستدا بپێچەوە.", "İnin ve sağa dönün.", "Get off and turn right."],
    "Die Kirche ist auf der linken Seite.": ["Церковь будет слева.", "Церква буде ліворуч.", "الكنيسة على الجهة اليسرى.", "الكنيسة عالشمال.", "کڵێساکە لە لای چەپە.", "Kilise sol tarafta.", "The church is on the left-hand side."],
    "Nehmen Sie die Straßenbahn 3 Richtung Zoo.": ["Садитесь на трамвай 3 в сторону Zoo.", "Сідайте на трамвай 3 у напрямку Zoo.", "اركب الترام 3 باتجاه Zoo.", "اركب الترام 3 باتجاه Zoo.", "سواری ترامی 3 ببە بەرەو Zoo.", "Zoo yönündeki 3 numaralı tramvaya binin.", "Take tram 3 towards Zoo."],
    "Fahren Sie bis zur Endstation.": ["Доедьте до конечной.", "Доїдьте до кінцевої.", "سافر حتى المحطة الأخيرة.", "روح لآخر محطة.", "بڕۆ تا دوایین وێستگە.", "Son durağa kadar gidin.", "Go to the last stop."],
    "Steigen Sie aus und gehen Sie links.": ["Выйдите и идите налево.", "Вийдіть і йдіть ліворуч.", "انزل وامشِ يسارًا.", "انزال وامشي شمال.", "دابەزە و بەلای چەپدا بڕۆ.", "İnin ve sola gidin.", "Get off and go left."],
    "Der Zoo ist auf der linken Seite.": ["Зоопарк будет слева.", "Зоопарк буде ліворуч.", "حديقة الحيوان على الجهة اليسرى.", "حديقة الحيوانات عالشمال.", "باخچەی ئاژەڵان لە لای چەپە.", "Hayvanat bahçesi sol tarafta.", "The zoo is on the left-hand side."],
    "Gehen Sie geradeaus bis zur Haltestelle Sportplatz.": ["Идите прямо до остановки Sportplatz.", "Ідіть прямо до зупинки Sportplatz.", "امشِ مباشرة حتى موقف Sportplatz.", "امشي دغري لحد موقف Sportplatz.", "ڕاستەوخۆ بڕۆ تا وێستگەی Sportplatz.", "Sportplatz durağına kadar düz gidin.", "Go straight on to the Sportplatz stop."],
    "Nehmen Sie den Bus 12 Richtung Stadion.": ["Садитесь на автобус 12 в сторону Stadion.", "Сідайте на автобус 12 у напрямку Stadion.", "اركب الباص 12 باتجاه Stadion.", "اركب الباص 12 باتجاه Stadion.", "سواری پاسی 12 ببە بەرەو Stadion.", "Stadion yönündeki 12 numaralı otobüse binin.", "Take bus 12 towards Stadion."],
    "Fahren Sie bis zur Endhaltestelle Stadion.": ["Доедьте до конечной остановки Stadion.", "Доїдьте до кінцевої зупинки Stadion.", "سافر حتى المحطة الأخيرة Stadion.", "روح لآخر محطة، Stadion.", "بڕۆ تا دوایین وێستگە، Stadion.", "Son durak Stadion'a kadar gidin.", "Go to the last stop, Stadion."],
    "Das Stadion ist auf der linken Seite.": ["Стадион будет слева.", "Стадіон буде ліворуч.", "الملعب على الجهة اليسرى.", "الملعب عالشمال.", "یاریگاکە لە لای چەپە.", "Stadyum sol tarafta.", "The stadium is on the left-hand side."],

    "Nehmen Sie die S3 Richtung Gartenstadt.": ["Садитесь на S3 в сторону Gartenstadt.", "Сідайте на S3 у напрямку Gartenstadt.", "اركب القطار S3 باتجاه Gartenstadt.", "اركب الـS3 باتجاه Gartenstadt.", "سواری S3 ببە بەرەو Gartenstadt.", "Gartenstadt yönündeki S3'e binin.", "Take the S3 towards Gartenstadt."],
    "Fahren Sie zwei Stationen bis zum Hauptbahnhof.": ["Проедьте две станции до Hauptbahnhof.", "Проїдьте дві станції до Hauptbahnhof.", "سافر محطتين حتى Hauptbahnhof.", "روح محطتين لحد Hauptbahnhof.", "دوو وێستگە بڕۆ تا Hauptbahnhof.", "Hauptbahnhof'a kadar iki durak gidin.", "Go two stops to Hauptbahnhof."],
    "Steigen Sie am Hauptbahnhof in die U1 Richtung Ostpark um.": ["На Hauptbahnhof пересядьте на U1 в сторону Ostpark.", "На Hauptbahnhof пересядьте на U1 у напрямку Ostpark.", "في Hauptbahnhof غيّر إلى U1 باتجاه Ostpark.", "بـHauptbahnhof غيّر عالـU1 باتجاه Ostpark.", "لە Hauptbahnhof بگۆڕە بۆ U1 بەرەو Ostpark.", "Hauptbahnhof'ta Ostpark yönündeki U1'e aktarma yapın.", "At Hauptbahnhof, change to the U1 towards Ostpark."],
    "Fahren Sie zwei Stationen bis zum Marktplatz.": ["Проедьте две станции до Marktplatz.", "Проїдьте дві станції до Marktplatz.", "سافر محطتين حتى Marktplatz.", "روح محطتين لحد Marktplatz.", "دوو وێستگە بڕۆ تا Marktplatz.", "Marktplatz'a kadar iki durak gidin.", "Go two stops to Marktplatz."],
    "Dort steigen Sie in die Straßenbahn 5 Richtung Zoo um.": ["Там пересядьте на трамвай 5 в сторону Zoo.", "Там пересядьте на трамвай 5 у напрямку Zoo.", "هناك غيّر إلى الترام 5 باتجاه Zoo.", "هنيك غيّر عالترام 5 باتجاه Zoo.", "لەوێ بگۆڕە بۆ ترامی 5 بەرەو Zoo.", "Orada Zoo yönündeki 5 numaralı tramvaya aktarma yapın.", "Change there to tram 5 towards Zoo."],
    "Dann sind Sie am Zoo.": ["И вот вы у зоопарка.", "І ось ви біля зоопарку.", "وهكذا تصل إلى حديقة الحيوان.", "وهيك بتكون وصلت عحديقة الحيوانات.", "ئەوسا گەیشتوویتە باخچەی ئاژەڵان.", "Böylece hayvanat bahçesine varırsınız.", "Then you are at the zoo."],
    "Nehmen Sie die U1 Richtung Ostpark.": ["Садитесь на U1 в сторону Ostpark.", "Сідайте на U1 у напрямку Ostpark.", "اركب U1 باتجاه Ostpark.", "اركب الـU1 باتجاه Ostpark.", "سواری U1 ببە بەرەو Ostpark.", "Ostpark yönündeki U1'e binin.", "Take the U1 towards Ostpark."],
    "Fahren Sie zwei Stationen bis zum Rathaus.": ["Проедьте две станции до Rathaus.", "Проїдьте дві станції до Rathaus.", "سافر محطتين حتى Rathaus.", "روح محطتين لحد Rathaus.", "دوو وێستگە بڕۆ تا Rathaus.", "Rathaus'a kadar iki durak gidin.", "Go two stops to Rathaus."],
    "Am Rathaus steigen Sie in die U2 Richtung Nordheim um.": ["На Rathaus пересядьте на U2 в сторону Nordheim.", "На Rathaus пересядьте на U2 у напрямку Nordheim.", "في Rathaus غيّر إلى U2 باتجاه Nordheim.", "بـRathaus غيّر عالـU2 باتجاه Nordheim.", "لە Rathaus بگۆڕە بۆ U2 بەرەو Nordheim.", "Rathaus'ta Nordheim yönündeki U2'ye aktarma yapın.", "At Rathaus, change to the U2 towards Nordheim."],
    "Fahren Sie eine Station bis zur Universität.": ["Проедьте одну станцию до Universität.", "Проїдьте одну станцію до Universität.", "سافر محطة واحدة حتى Universität.", "روح محطة وحدة لحد Universität.", "یەک وێستگە بڕۆ تا Universität.", "Universität'e kadar bir durak gidin.", "Go one stop to the university."],
    "Dann sind Sie an der Universität.": ["И вот вы у университета.", "І ось ви біля університету.", "وهكذا تصل إلى الجامعة.", "وهيك بتكون وصلت عالجامعة.", "ئەوسا گەیشتوویتە زانکۆ.", "Böylece üniversiteye varırsınız.", "Then you are at the university."],
    "Nehmen Sie die U2 Richtung Nordheim.": ["Садитесь на U2 в сторону Nordheim.", "Сідайте на U2 у напрямку Nordheim.", "اركب U2 باتجاه Nordheim.", "اركب الـU2 باتجاه Nordheim.", "سواری U2 ببە بەرەو Nordheim.", "Nordheim yönündeki U2'ye binin.", "Take the U2 towards Nordheim."],
    "Steigen Sie an der Universität in den Bus 42 Richtung Sportpark um.": ["На Universität пересядьте на автобус 42 в сторону Sportpark.", "На Universität пересядьте на автобус 42 у напрямку Sportpark.", "في Universität غيّر إلى الباص 42 باتجاه Sportpark.", "بـUniversität غيّر عالباص 42 باتجاه Sportpark.", "لە Universität بگۆڕە بۆ پاسی 42 بەرەو Sportpark.", "Universität'te Sportpark yönündeki 42 numaralı otobüse aktarma yapın.", "At the university, change to bus 42 towards Sportpark."],
    "Dann sind Sie am Sportpark.": ["И вот вы у спортпарка.", "І ось ви біля спортпарку.", "وهكذا تصل إلى Sportpark.", "وهيك بتكون وصلت عالـSportpark.", "ئەوسا گەیشتوویتە Sportpark.", "Böylece Sportpark'a varırsınız.", "Then you are at Sportpark."],
    "Nehmen Sie die U1 Richtung Westend.": ["Садитесь на U1 в сторону Westend.", "Сідайте на U1 у напрямку Westend.", "اركب U1 باتجاه Westend.", "اركب الـU1 باتجاه Westend.", "سواری U1 ببە بەرەو Westend.", "Westend yönündeki U1'e binin.", "Take the U1 towards Westend."],
    "Fahren Sie drei Stationen bis zum Hauptbahnhof.": ["Проедьте три станции до Hauptbahnhof.", "Проїдьте три станції до Hauptbahnhof.", "سافر ثلاث محطات حتى Hauptbahnhof.", "روح تلات محطات لحد Hauptbahnhof.", "سێ وێستگە بڕۆ تا Hauptbahnhof.", "Hauptbahnhof'a kadar üç durak gidin.", "Go three stops to Hauptbahnhof."],
    "Am Hauptbahnhof steigen Sie in die S3 Richtung Gartenstadt um.": ["На Hauptbahnhof пересядьте на S3 в сторону Gartenstadt.", "На Hauptbahnhof пересядьте на S3 у напрямку Gartenstadt.", "في Hauptbahnhof غيّر إلى S3 باتجاه Gartenstadt.", "بـHauptbahnhof غيّر عالـS3 باتجاه Gartenstadt.", "لە Hauptbahnhof بگۆڕە بۆ S3 بەرەو Gartenstadt.", "Hauptbahnhof'ta Gartenstadt yönündeki S3'e aktarma yapın.", "At Hauptbahnhof, change to the S3 towards Gartenstadt."],
    "Fahren Sie eine Station bis zur Messe.": ["Проедьте одну станцию до Messe.", "Проїдьте одну станцію до Messe.", "سافر محطة واحدة حتى Messe.", "روح محطة وحدة لحد Messe.", "یەک وێستگە بڕۆ تا Messe.", "Messe'ye kadar bir durak gidin.", "Go one stop to the trade fair."],
    "Dann sind Sie an der Messe.": ["И вот вы у выставочного центра.", "І ось ви біля виставкового центру.", "وهكذا تصل إلى المعرض.", "وهيك بتكون وصلت عالمعرض.", "ئەوسا گەیشتوویتە پێشانگا.", "Böylece fuar alanına varırsınız.", "Then you are at the trade fair."]
  };
  var LANGS = ["ru", "uk", "ar", "sy", "ku", "tr", "en"];

  // Направление: 0 север, 1 восток, 2 юг, 3 запад (ось y вниз).
  function turn(h, a) { return a === "l" ? (h + 3) % 4 : a === "r" ? (h + 1) % 4 : h; }
  function headTo(p, q) {
    var dx = q[0] - p[0], dy = q[1] - p[1];
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 1 : 3;
    return dy > 0 ? 2 : 0;
  }
  function hasWay(m, a, b) {
    return m.ways.some(function (w) { return (w[0] === a && w[1] === b) || (w[1] === a && w[0] === b); });
  }
  // Линии на остановке: [{line, id, dir, to}] — куда можно уехать.
  function choices(m, at) {
    var out = [];
    Object.keys(m.lines || {}).forEach(function (id) {
      var ln = m.lines[id], i = ln.stops.indexOf(at);
      if (i < 0) return;
      if (i < ln.stops.length - 1) out.push({ id: id, line: ln, dir: 1, to: m.stops[ln.stops[ln.stops.length - 1]] });
      if (i > 0) out.push({ id: id, line: ln, dir: -1, to: m.stops[ln.stops[0]] });
    });
    return out;
  }
  // Пройти маршрут на бумаге: для каждого шага — ходы (units) с узлами и направлением.
  function sim(r) {
    var m = MAPS[r.map], at = r.start || m.start, h = 0, cur = null, err = [];
    var steps = r.steps.map(function (s, k) {
      var units = [];
      if (s.mv) s.mv.forEach(function (v) {
        var nh = turn(h, v[0]);
        if (!hasWay(m, at, v[1]) || headTo(m.nodes[at], m.nodes[v[1]]) !== nh) err.push(r.id + " шаг " + (k + 1) + ": " + at + ">" + v[1]);
        units.push({ a: v[0], from: at, to: v[1], h: nh });
        at = v[1]; h = nh;
      });
      else if (s.board) {
        cur = choices(m, at).filter(function (c) { return c.id === s.board[0] && c.to === s.board[1]; })[0] || null;
        if (!cur) err.push(r.id + " шаг " + (k + 1) + ": нет " + s.board.join(" → ") + " на " + at);
      } else if (s.ride && cur) {
        var i = cur.line.stops.indexOf(at), guard = 0;
        while (cur.line.stops[i] !== s.ride && guard++ < 20) {
          i += cur.dir;
          var to = cur.line.stops[i];
          if (!to) { err.push(r.id + " шаг " + (k + 1) + ": не доехать до " + s.ride); break; }
          var nh2 = headTo(m.nodes[at], m.nodes[to]);
          units.push({ from: at, to: to, h: nh2, stop: true, off: to === s.ride });
          at = to; h = nh2;
        }
      }
      return { units: units, at: at, h: h, ride: cur };
    });
    return { steps: steps, at: at, h: h, err: err };
  }
  // Проверка: ходы по улицам, посадки есть, «слева/справа» в конце совпадает с картой.
  function check() {
    var bad = [];
    ROUTES.forEach(function (r) {
      var s = sim(r), m = MAPS[r.map];
      bad = bad.concat(s.err);
      if (!TR[r.q]) bad.push(r.id + ": нет перевода вопроса");
      r.steps.concat([r.end]).forEach(function (st) { if (!TR[st.de]) bad.push(r.id + ": нет перевода «" + st.de + "»"); });
      var side = /linken/.test(r.end.de) ? "l" : /rechten/.test(r.end.de) ? "r" : "";
      if (!side) return;
      var last = null;
      s.steps.forEach(function (x) { if (x.units.length) last = x.units[x.units.length - 1]; });
      var pl = m.places.filter(function (p) { return p.id === r.goal; })[0];
      if (!pl || !last) { bad.push(r.id + ": нет места или хода"); return; }
      var p = last.from.split(",").map(Number), q = last.to.split(",").map(Number), bi = pl.block[0], bj = pl.block[1], got = "";
      if (p[1] === q[1]) {
        var row = p[1], lo = Math.min(p[0], q[0]);
        if (bi === lo && ((pl.side === "n" && bj === row) || (pl.side === "s" && bj + 1 === row))) {
          var north = pl.side === "s";
          got = (last.h === 1) === north ? "l" : "r";
        }
      } else {
        var col = p[0], lo2 = Math.min(p[1], q[1]);
        if (bj === lo2 && ((pl.side === "w" && bi === col) || (pl.side === "e" && bi + 1 === col))) {
          var west = pl.side === "e";
          got = (last.h === 0) === west ? "l" : "r";
        }
      }
      if (got !== side) bad.push(r.id + ": место не " + (side === "l" ? "слева" : "справа") + " (" + (got || "не рядом") + ")");
    });
    return bad;
  }

  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent, text) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }

  function mount(svg) {
    var g0 = el("g", {}, svg), gRoute = el("g", {}, svg), gWalk = el("g", {}, svg);
    var walker = el("g", {}, gWalk);
    var man = el("g", {}, walker);
    el("circle", { r: 14, fill: "rgba(0,0,0,.35)" }, man);
    el("path", { d: "M0,-13 L10,9 L0,4 L-10,9Z", fill: "#ffd978", stroke: "#1d2530", "stroke-width": 2, "stroke-linejoin": "round" }, man);
    var veh = el("g", { visibility: "hidden" }, walker);
    var vBox = el("rect", { x: -19, y: -12, width: 38, height: 24, rx: 6, stroke: "#fff", "stroke-width": 2 }, veh);
    var vTxt = el("text", { y: 5, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: "#fff" }, veh);
    var map = null, pos = [0, 0], ang = 0, anim = null, placeEls = {}, full = false;

    function camera() {
      if (full || !map) { svg.setAttribute("viewBox", "0 0 " + W + " " + H); return; }
      var vx = Math.max(0, Math.min(W - 400, pos[0] - 200)), vy = Math.max(0, Math.min(H - 300, pos[1] - 150));
      svg.setAttribute("viewBox", vx.toFixed(1) + " " + vy.toFixed(1) + " 400 300");
    }
    function setWalker() {
      walker.setAttribute("transform", "translate(" + pos[0].toFixed(1) + "," + pos[1].toFixed(1) + ")");
      man.setAttribute("transform", "rotate(" + ang.toFixed(1) + ")");
      camera();
    }
    function label(x, y, text, size, parent, anchor) {
      var a = { x: x, y: y, "text-anchor": anchor || "start", "font-size": size, "font-weight": 600, fill: "#fff", stroke: "#1d2530", "stroke-width": 3.5, "paint-order": "stroke", lang: "de" };
      return el("text", a, parent, text);
    }

    function draw(id) {
      map = MAPS[id];
      g0.textContent = ""; gRoute.textContent = ""; placeEls = {};
      el("rect", { x: 0, y: 0, width: W, height: H, fill: map.kind === "net" ? "#26323f" : "#33475a" }, g0);
      if (map.kind === "net") {
        Object.keys(map.lines).forEach(function (lid) {
          var ln = map.lines[lid];
          el("polyline", { points: ln.stops.map(function (n) { return map.nodes[n].join(","); }).join(" "), fill: "none", stroke: ln.color, "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, g0);
          var a = map.nodes[ln.stops[0]], b = map.nodes[ln.stops[ln.stops.length - 1]];
          [a, b].forEach(function (p) {
            var t = el("g", { transform: "translate(" + p[0] + "," + p[1] + ")" }, g0);
            el("rect", { x: -16, y: p[1] < 100 ? -40 : 18, width: 32, height: 20, rx: 5, fill: ln.color }, t);
            el("text", { y: p[1] < 100 ? -25 : 33, "text-anchor": "middle", "font-size": 12, "font-weight": 700, fill: "#fff" }, t, ln.tag);
          });
        });
        Object.keys(map.nodes).forEach(function (n) {
          var p = map.nodes[n], many = choices(map, n).length > 2;
          el("circle", { cx: p[0], cy: p[1], r: many ? 11 : 7, fill: "#fff", stroke: "#1d2530", "stroke-width": 3 }, g0);
          if (p[0] > 680 || (map.left || []).indexOf(n) >= 0) label(p[0] - 13, p[1] - 12, map.stops[n], 13, g0, "end");
          else label(p[0] + 13, p[1] - 12, map.stops[n], 13, g0);
        });
      } else {
        if (map.park) {
          var pk = map.park;
          el("rect", { x: pk[0], y: pk[1], width: pk[2], height: pk[3], rx: 16, fill: "#3f7a4a" }, g0);
          for (var t = 0; t < 10; t++) el("circle", { cx: pk[0] + 26 + (t * 61) % (pk[2] - 40), cy: pk[1] + 24 + (t * 37) % (pk[3] - 40), r: 10, fill: "#5c9a5f" }, g0);
          label(pk[0] + pk[2] / 2 + 40, pk[1] + 70, "Park", 15, g0, "middle");
        }
        if (map.river) {
          el("rect", { x: 0, y: map.river[0], width: W, height: map.river[1] - map.river[0], fill: "#3c7fb8" }, g0);
          label(700, map.river[0] + 23, "Fluss", 14, g0, "middle");
        }
        map.ways.forEach(function (w) {
          var a = map.nodes[w[0]], b = map.nodes[w[1]];
          if (w[2] === "path") el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#c9b98f", "stroke-width": 10, "stroke-linecap": "round", "stroke-dasharray": "2 10" }, g0);
          else el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#8d97a3", "stroke-width": 22, "stroke-linecap": "round" }, g0);
        });
        (map.bridges || []).forEach(function (c) {
          var x = X(+c);
          [-15, 15].forEach(function (dx) { el("line", { x1: x + dx, y1: map.river[0] - 7, x2: x + dx, y2: map.river[1] + 7, stroke: "#b08a5a", "stroke-width": 5, "stroke-linecap": "round" }, g0); });
        });
        if (map.platz) {
          var pz = map.nodes[map.platz.node];
          el("rect", { x: pz[0] - 30, y: pz[1] - 30, width: 60, height: 60, rx: 8, fill: "#b9b2a1" }, g0);
          label(pz[0], pz[1] - 36, map.platz.de, 12, g0, "middle");
        }
        Object.keys(map.lines || {}).forEach(function (lid) {
          var ln = map.lines[lid];
          el("polyline", { points: ln.stops.map(function (n) { return map.nodes[n].join(","); }).join(" "), fill: "none", stroke: ln.color, "stroke-width": 5, "stroke-opacity": .85, "stroke-linecap": "round" }, g0);
        });
        Object.keys(map.stops || {}).forEach(function (n) {
          var p = map.nodes[n], sg = el("g", { transform: "translate(" + (p[0] + 17) + "," + (p[1] + 17) + ")" }, g0);
          el("circle", { r: 8, fill: "#3fa34d", stroke: "#e8d34a", "stroke-width": 2 }, sg);
          el("text", { y: 4, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#e8d34a" }, sg, "H");
          if (p[0] > 680) label(p[0] + 4, p[1] + 21, map.stops[n], 11, g0, "end");
          else label(p[0] + 28, p[1] + 21, map.stops[n], 11, g0);
        });
        (map.ampel || []).forEach(function (n) {
          var a0 = map.nodes[n], box = el("g", { transform: "translate(" + (a0[0] + 14) + "," + (a0[1] - 44) + ")" }, g0);
          el("rect", { x: 0, y: 0, width: 12, height: 30, rx: 3, fill: "#1d2530" }, box);
          ["#e0605a", "#e8b931", "#62b97b"].forEach(function (c, i) { el("circle", { cx: 6, cy: 6 + i * 9, r: 3.4, fill: c }, box); });
        });
        map.places.forEach(function (pl) {
          var r = el("rect", { x: pl.x, y: pl.y, width: pl.w, height: pl.h, rx: 6, fill: "#e8dcc0", stroke: "#e8dcc0", "stroke-width": 2 }, g0);
          el("text", { x: pl.x + pl.w / 2, y: pl.y + pl.h / 2 + 4.5, "text-anchor": "middle", "font-size": pl.de.length > 10 ? 12 : 13, "font-weight": 600, fill: "#1d2530", lang: "de" }, g0, pl.de);
          placeEls[pl.id] = r;
        });
      }
    }

    function stop() { if (anim) { cancelAnimationFrame(anim); anim = null; } }
    function place(node, h) { stop(); pos = map.nodes[node].slice(); ang = h * 90; vehicle(null); setWalker(); }
    function vehicle(ln) {
      if (!ln) { veh.setAttribute("visibility", "hidden"); man.setAttribute("visibility", "visible"); return; }
      vBox.setAttribute("fill", ln.color); vTxt.textContent = ln.tag;
      veh.setAttribute("visibility", "visible"); man.setAttribute("visibility", "hidden");
    }
    function mark(goal, on) {
      var r = placeEls[goal];
      if (r) { r.setAttribute("stroke", on ? "#ffd978" : "#e8dcc0"); r.setAttribute("stroke-width", on ? 5 : 2); }
    }
    function path(nodes, on) {
      gRoute.textContent = "";
      if (!on || !nodes.length) return;
      el("polyline", { points: nodes.map(function (n) { return map.nodes[n].join(","); }).join(" "), fill: "none", stroke: "#ffd978", "stroke-width": 6, "stroke-opacity": .6, "stroke-dasharray": "10 9", "stroke-linecap": "round", "stroke-linejoin": "round" }, gRoute);
    }
    // Пройти по ходам: повернуться к h и дойти до узла. speed — px/мс.
    function go(units, done, speed) {
      stop();
      var i = 0, v = speed || 0.17;
      function next() {
        if (i >= units.length) { anim = null; if (done) done(); return; }
        var u = units[i++], to = map.nodes[u.to], from = pos.slice();
        var a0 = Math.round(ang / 90) * 90, d = ((u.h * 90 - a0) % 360 + 540) % 360 - 180, a1 = a0 + d;
        var dist = Math.hypot(to[0] - from[0], to[1] - from[1]), tTurn = d ? 260 : 0, tWalk = dist / v, t0 = null;
        function frame(ts) {
          if (t0 === null) t0 = ts;
          var t = ts - t0;
          if (t < tTurn) ang = a0 + d * (t / tTurn);
          else {
            ang = a1;
            var k = Math.min(1, (t - tTurn) / tWalk), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
            pos = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
          }
          setWalker();
          if (t < tTurn + tWalk) anim = requestAnimationFrame(frame);
          else { pos = to.slice(); setWalker(); next(); }
        }
        anim = requestAnimationFrame(frame);
      }
      next();
    }
    function shake() {
      stop();
      var base = Math.round(ang / 90) * 90, t0 = null;
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var t = ts - t0;
        ang = base + Math.sin(t / 30) * 14 * (1 - t / 360);
        setWalker();
        if (t < 360) anim = requestAnimationFrame(frame); else { ang = base; setWalker(); anim = null; }
      }
      anim = requestAnimationFrame(frame);
    }
    function setFull(on) { full = !!on; camera(); }
    return { draw: draw, place: place, go: go, vehicle: vehicle, mark: mark, path: path, shake: shake, stop: stop, full: setFull };
  }

  function tr(de, lang) {
    var i = LANGS.indexOf(lang), r = TR[de];
    return i < 0 || !r ? "" : r[i];
  }
  function nodesOf(r) {
    var m = MAPS[r.map], s = sim(r), out = [r.start || m.start];
    s.steps.forEach(function (x) { x.units.forEach(function (u) { out.push(u.to); }); });
    return out;
  }
  function placeOf(r) {
    var m = MAPS[r.map];
    return m.places.filter(function (p) { return p.id === r.goal; })[0];
  }

  window.Weg = { MAPS: MAPS, ROUTES: ROUTES, TR: TR, check: check, sim: sim, choices: choices, mount: mount, tr: tr, nodesOf: nodesOf, placeOf: placeOf };
})();
