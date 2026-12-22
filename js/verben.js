(function (root) {
  function V(inf, lv, kl, sch, kind, sep, aux, part, praet, p23, k2, pres, imp, refl) {
    return {
      inf: inf, lv: lv, kl: kl, sch: sch, kind: kind || "",
      sep: sep || "", aux: aux || "haben", part: part,
      praet: praet || "", p23: p23 || "", k2: k2 || "",
      pres: pres || null, imp: imp || "", refl: refl || ""
    };
  }

  var verbs = [
    V("sein", "a", "s", 8, "", "", "sein", "gewesen", "war", "", "wäre", ["bin", "bist", "ist", "sind", "seid", "sind"], "sei"),
    V("haben", "a", "s", 8, "", "", "haben", "gehabt", "hatte", "", "hätte", ["habe", "hast", "hat", "haben", "habt", "haben"], "hab"),
    V("werden", "a", "s", 8, "", "", "sein", "geworden", "wurde", "", "würde", ["werde", "wirst", "wird", "werden", "werdet", "werden"], "werde"),
    V("machen", "a", "w", 1, "", "", "haben", "gemacht"),
    V("lernen", "a", "w", 1, "", "", "haben", "gelernt"),
    V("spielen", "a", "w", 1, "", "", "haben", "gespielt"),
    V("wohnen", "a", "w", 1, "", "", "haben", "gewohnt"),
    V("kochen", "a", "w", 1, "", "", "haben", "gekocht"),
    V("kaufen", "a", "w", 1, "", "", "haben", "gekauft"),
    V("brauchen", "a", "w", 1, "", "", "haben", "gebraucht"),
    V("fragen", "a", "w", 1, "", "", "haben", "gefragt"),
    V("sagen", "a", "w", 1, "", "", "haben", "gesagt"),
    V("hören", "a", "w", 1, "", "", "haben", "gehört"),
    V("suchen", "a", "w", 1, "", "", "haben", "gesucht"),
    V("zeigen", "a", "w", 1, "", "", "haben", "gezeigt"),
    V("leben", "a", "w", 1, "", "", "haben", "gelebt"),
    V("holen", "a", "w", 1, "", "", "haben", "geholt"),
    V("legen", "a", "w", 1, "", "", "haben", "gelegt"),
    V("stellen", "a", "w", 1, "", "", "haben", "gestellt"),
    V("erzählen", "a", "w", 1, "i", "", "haben", "erzählt"),
    V("arbeiten", "a", "w", 2, "", "", "haben", "gearbeitet"),
    V("warten", "a", "w", 2, "", "", "haben", "gewartet"),
    V("reden", "a", "w", 2, "", "", "haben", "geredet"),
    V("öffnen", "a", "w", 2, "", "", "haben", "geöffnet"),
    V("heißen", "a", "s", 3, "", "", "haben", "geheißen", "hieß", "heiß", "hieße"),
    V("tanzen", "a", "w", 3, "", "", "haben", "getanzt"),
    V("reisen", "a", "w", 3, "", "", "sein", "gereist"),
    V("können", "a", "s", 7, "", "", "haben", "gekonnt", "konnte", "", "könnte", ["kann", "kannst", "kann", "können", "könnt", "können"]),
    V("müssen", "a", "s", 7, "", "", "haben", "gemusst", "musste", "", "müsste", ["muss", "musst", "muss", "müssen", "müsst", "müssen"]),
    V("wollen", "a", "s", 7, "", "", "haben", "gewollt", "wollte", "", "wollte", ["will", "willst", "will", "wollen", "wollt", "wollen"]),
    V("sollen", "a", "s", 7, "", "", "haben", "gesollt", "sollte", "", "sollte", ["soll", "sollst", "soll", "sollen", "sollt", "sollen"]),
    V("dürfen", "a", "s", 7, "", "", "haben", "gedurft", "durfte", "", "dürfte", ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"]),
    V("mögen", "a", "s", 7, "", "", "haben", "gemocht", "mochte", "", "möchte", ["mag", "magst", "mag", "mögen", "mögt", "mögen"]),
    V("möchten", "a", "s", 7, "", "", "haben", "gewollt", "wollte", "", "möchte", ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"]),
    V("wissen", "a", "s", 7, "", "", "haben", "gewusst", "wusste", "", "wüsste", ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"]),
    V("kommen", "a", "s", 1, "", "", "sein", "gekommen", "kam", "", "käme"),
    V("gehen", "a", "s", 1, "", "", "sein", "gegangen", "ging", "", "ginge"),
    V("fahren", "a", "s", 4, "", "", "sein", "gefahren", "fuhr", "fähr", "führe"),
    V("schlafen", "a", "s", 4, "", "", "haben", "geschlafen", "schlief", "schläf", "schliefe"),
    V("laufen", "b", "s", 4, "", "", "sein", "gelaufen", "lief", "läuf", "liefe"),
    V("tragen", "b", "s", 4, "", "", "haben", "getragen", "trug", "träg", "trüge"),
    V("waschen", "b", "s", 4, "", "", "haben", "gewaschen", "wusch", "wäsch", "wüsche"),
    V("fallen", "b", "s", 4, "", "", "sein", "gefallen", "fiel", "fäll", "fiele"),
    V("lassen", "b", "s", 4, "", "", "haben", "gelassen", "ließ", "läss", "ließe"),
    V("halten", "b", "s", 4, "", "", "haben", "gehalten", "hielt", "hält", "hielte", null, "halt"),
    V("raten", "c", "s", 4, "", "", "haben", "geraten", "riet", "rät", "riete"),
    V("stoßen", "b", "s", 4, "", "", "haben", "gestoßen", "stieß", "stöß", "stieße"),
    V("geben", "a", "s", 5, "", "", "haben", "gegeben", "gab", "gib", "gäbe"),
    V("nehmen", "a", "s", 5, "", "", "haben", "genommen", "nahm", "nimm", "nähme"),
    V("essen", "a", "s", 5, "", "", "haben", "gegessen", "aß", "iss", "äße"),
    V("sprechen", "a", "s", 5, "", "", "haben", "gesprochen", "sprach", "sprich", "spräche"),
    V("helfen", "a", "s", 5, "", "", "haben", "geholfen", "half", "hilf", "hälfe"),
    V("treffen", "a", "s", 5, "", "", "haben", "getroffen", "traf", "triff", "träfe"),
    V("werfen", "c", "s", 5, "", "", "haben", "geworfen", "warf", "wirf", "würfe"),
    V("brechen", "c", "s", 5, "", "", "haben", "gebrochen", "brach", "brich", "bräche"),
    V("sterben", "c", "s", 5, "", "", "sein", "gestorben", "starb", "stirb", "stürbe"),
    V("gelten", "c", "s", 5, "", "", "haben", "gegolten", "galt", "gilt", "gälte"),
    V("sehen", "a", "s", 6, "", "", "haben", "gesehen", "sah", "sieh", "sähe"),
    V("lesen", "a", "s", 6, "", "", "haben", "gelesen", "las", "lies", "läse"),
    V("empfehlen", "b", "s", 6, "i", "", "haben", "empfohlen", "empfahl", "empfiehl", "empfähle"),
    V("stehlen", "c", "s", 6, "", "", "haben", "gestohlen", "stahl", "stiehl", "stähle"),
    V("geschehen", "c", "s", 6, "i", "", "sein", "geschehen", "geschah", "gescheh", "geschähe"),
    V("schreiben", "a", "s", 1, "", "", "haben", "geschrieben", "schrieb", "", "schriebe"),
    V("finden", "a", "s", 2, "", "", "haben", "gefunden", "fand", "", "fände"),
    V("bleiben", "a", "s", 1, "", "", "sein", "geblieben", "blieb", "", "bliebe"),
    V("trinken", "a", "s", 1, "", "", "haben", "getrunken", "trank", "", "tränke"),
    V("liegen", "b", "s", 1, "", "", "haben", "gelegen", "lag", "", "läge"),
    V("sitzen", "b", "s", 1, "", "", "haben", "gesessen", "saß", "", "säße"),
    V("stehen", "b", "s", 1, "", "", "haben", "gestanden", "stand", "", "stünde"),
    V("tun", "b", "s", 1, "", "", "haben", "getan", "tat", "", "täte", null, "tu"),
    V("rufen", "b", "s", 1, "", "", "haben", "gerufen", "rief", "", "riefe"),
    V("beginnen", "b", "s", 1, "i", "", "haben", "begonnen", "begann", "", "begänne"),
    V("gewinnen", "b", "s", 1, "i", "", "haben", "gewonnen", "gewann", "", "gewönne"),
    V("verlieren", "b", "s", 1, "i", "", "haben", "verloren", "verlor", "", "verlöre"),
    V("vergleichen", "b", "s", 1, "i", "", "haben", "verglichen", "verglich", "", "vergliche"),
    V("ziehen", "b", "s", 1, "", "", "haben", "gezogen", "zog", "", "zöge"),
    V("fliegen", "b", "s", 1, "", "", "sein", "geflogen", "flog", "", "flöge"),
    V("schwimmen", "b", "s", 1, "", "", "sein", "geschwommen", "schwamm", "", "schwämme"),
    V("bieten", "b", "s", 1, "", "", "haben", "geboten", "bot", "", "böte"),
    V("schließen", "c", "s", 3, "", "", "haben", "geschlossen", "schloss", "", "schlösse"),
    V("schreiben", "a", "s", 1, "", "", "haben", "geschrieben", "schrieb", "", "schriebe"),
    V("lügen", "c", "s", 1, "", "", "haben", "gelogen", "log", "", "löge"),
    V("betrügen", "c", "s", 1, "", "", "haben", "betrogen", "betrog", "", "betröge"),
    V("schwören", "c", "s", 1, "", "", "haben", "geschworen", "schwor", "", "schwüre"),
    V("biegen", "c", "s", 1, "", "", "haben", "gebogen", "bog", "", "böge"),
    V("fliehen", "c", "s", 1, "", "", "sein", "geflohen", "floh", "", "flöhe"),
    V("frieren", "c", "s", 1, "", "", "sein", "gefroren", "fror", "", "fröre"),
    V("gießen", "c", "s", 3, "", "", "haben", "gegossen", "goss", "", "gösse"),
    V("genießen", "c", "s", 3, "", "", "haben", "genossen", "genoss", "", "genösse"),
    V("schieben", "c", "s", 1, "", "", "haben", "geschoben", "schob", "", "schöbe"),
    V("wiegen", "c", "s", 1, "", "", "haben", "gewogen", "wog", "", "wöge"),
    V("schneiden", "c", "s", 2, "", "", "haben", "geschnitten", "schnitt", "", "schnitte"),
    V("bitten", "c", "s", 2, "", "", "haben", "gebeten", "bat", "", "bäte"),
    V("leiden", "c", "s", 2, "", "", "haben", "gelitten", "litt", "", "litte"),
    V("entscheiden", "b", "s", 2, "i", "", "haben", "entschieden", "entschied", "", "entschiede"),
    V("beweisen", "c", "s", 1, "i", "", "haben", "bewiesen", "bewies", "", "bewiese"),
    V("verbieten", "c", "s", 1, "i", "", "haben", "verboten", "verbot", "", "verböte"),
    V("verzeihen", "c", "s", 1, "i", "", "haben", "verziehen", "verzieh", "", "verziehe"),
    V("beschreiben", "b", "s", 1, "i", "", "haben", "beschrieben", "beschrieb", "", "beschriebe"),
    V("bekommen", "b", "s", 1, "i", "", "haben", "bekommen", "bekam", "", "bekäme"),
    V("verstehen", "a", "s", 1, "i", "", "haben", "verstanden", "verstand", "", "verstünde"),
    V("entstehen", "b", "s", 1, "i", "", "sein", "entstanden", "entstand", "", "entstünde"),
    V("gelingen", "c", "s", 1, "i", "", "sein", "gelungen", "gelang", "", "gelänge"),
    V("misslingen", "c", "s", 1, "i", "", "sein", "misslungen", "misslang", "", "misslänge"),
    V("erhalten", "c", "s", 4, "i", "", "haben", "erhalten", "erhielt", "erhält", "erhielte"),
    V("empfinden", "c", "s", 2, "i", "", "haben", "empfunden", "empfand", "", "empfände"),
    V("bestehen", "c", "s", 1, "i", "", "haben", "bestanden", "bestand", "", "bestünde"),
    V("erfahren", "c", "s", 4, "i", "", "haben", "erfahren", "erfuhr", "erfähr", "erführe"),
    V("vergessen", "b", "s", 5, "i", "", "haben", "vergessen", "vergaß", "vergiss", "vergäße"),
    V("versprechen", "b", "s", 5, "i", "", "haben", "versprochen", "versprach", "versprich", "verspräche"),
    V("widersprechen", "c", "s", 5, "i", "", "haben", "widersprochen", "widersprach", "widersprich", "widerspräche"),
    V("entsprechen", "c", "s", 5, "i", "", "haben", "entsprochen", "entsprach", "entsprich", "entspräche"),
    V("unterbrechen", "c", "s", 5, "i", "", "haben", "unterbrochen", "unterbrach", "unterbrich", "unterbräche"),
    V("gefallen", "b", "s", 4, "i", "", "haben", "gefallen", "gefiel", "gefäll", "gefiele"),
    V("denken", "b", "m", 1, "", "", "haben", "gedacht", "dachte", "", "dächte"),
    V("kennen", "b", "m", 1, "", "", "haben", "gekannt", "kannte", "", "kennte"),
    V("bringen", "b", "m", 1, "", "", "haben", "gebracht", "brachte", "", "brächte"),
    V("nennen", "b", "m", 1, "", "", "haben", "genannt", "nannte", "", "nennte"),
    V("brennen", "b", "m", 1, "", "", "haben", "gebrannt", "brannte", "", "brennte"),
    V("rennen", "b", "m", 1, "", "", "sein", "gerannt", "rannte", "", "rennte"),
    V("wissen", "a", "s", 7, "", "", "haben", "gewusst", "wusste", "", "wüsste", ["weiß", "weißt", "weiß", "wissen", "wisst", "wissen"]),
    V("anrufen", "a", "s", 1, "s", "an", "haben", "angerufen", "rief", "", "riefe"),
    V("aufstehen", "a", "s", 1, "s", "auf", "sein", "aufgestanden", "stand", "", "stünde"),
    V("einkaufen", "a", "w", 1, "s", "ein", "haben", "eingekauft"),
    V("mitkommen", "a", "s", 1, "s", "mit", "sein", "mitgekommen", "kam", "", "käme"),
    V("fernsehen", "a", "s", 6, "s", "fern", "haben", "ferngesehen", "sah", "sieh", "sähe"),
    V("anfangen", "a", "s", 4, "s", "an", "haben", "angefangen", "fing", "fäng", "finge"),
    V("einladen", "a", "s", 4, "s", "ein", "haben", "eingeladen", "lud", "läd", "lüde"),
    V("aufhören", "b", "w", 1, "s", "auf", "haben", "aufgehört"),
    V("vorbereiten", "b", "w", 2, "s", "vor", "haben", "vorbereitet"),
    V("anbieten", "b", "s", 1, "s", "an", "haben", "angeboten", "bot", "", "böte"),
    V("stattfinden", "b", "s", 2, "s", "statt", "haben", "stattgefunden", "fand", "", "fände"),
    V("aussehen", "b", "s", 6, "s", "aus", "haben", "ausgesehen", "sah", "sieh", "sähe"),
    V("teilnehmen", "b", "s", 5, "s", "teil", "haben", "teilgenommen", "nahm", "nimm", "nähme"),
    V("vorschlagen", "b", "s", 4, "s", "vor", "haben", "vorgeschlagen", "schlug", "schläg", "schlüge"),
    V("umziehen", "b", "s", 1, "s", "um", "sein", "umgezogen", "zog", "", "zöge"),
    V("abholen", "a", "w", 1, "s", "ab", "haben", "abgeholt"),
    V("ankommen", "c", "s", 1, "s", "an", "sein", "angekommen", "kam", "", "käme"),
    V("aufgeben", "c", "s", 5, "s", "auf", "haben", "aufgegeben", "gab", "gib", "gäbe"),
    V("abschließen", "c", "s", 3, "s", "ab", "haben", "abgeschlossen", "schloss", "", "schlösse"),
    V("nachdenken", "c", "m", 1, "s", "nach", "haben", "nachgedacht", "dachte", "", "dächte"),
    V("studieren", "b", "w", 1, "", "", "haben", "studiert"),
    V("telefonieren", "b", "w", 1, "", "", "haben", "telefoniert"),
    V("reservieren", "b", "w", 1, "", "", "haben", "reserviert"),
    V("diskutieren", "b", "w", 1, "", "", "haben", "diskutiert"),
    V("reparieren", "b", "w", 1, "", "", "haben", "repariert"),
    V("probieren", "b", "w", 1, "", "", "haben", "probiert"),
    V("passieren", "b", "w", 3, "", "", "sein", "passiert"),
    V("wandern", "b", "w", 1, "", "", "sein", "gewandert"),
    V("feiern", "b", "w", 1, "", "", "haben", "gefeiert"),
    V("schicken", "b", "w", 1, "", "", "haben", "geschickt"),
    V("dauern", "b", "w", 1, "", "", "haben", "gedauert"),
    V("buchen", "b", "w", 1, "", "", "haben", "gebucht"),
    V("erreichen", "b", "w", 1, "i", "", "haben", "erreicht"),
    V("gehören", "b", "w", 1, "i", "", "haben", "gehört"),
    V("erklären", "b", "w", 1, "i", "", "haben", "erklärt"),
    V("besuchen", "b", "w", 1, "i", "", "haben", "besucht"),
    V("bezahlen", "b", "w", 1, "i", "", "haben", "bezahlt"),
    V("bestellen", "b", "w", 1, "i", "", "haben", "bestellt"),
    V("singen", "a", "s", 1, "", "", "haben", "gesungen", "sang", "", "sänge"),
    V("springen", "b", "s", 1, "", "", "sein", "gesprungen", "sprang", "", "spränge"),
    V("sinken", "b", "s", 1, "", "", "sein", "gesunken", "sank", "", "sänke"),
    V("steigen", "b", "s", 1, "", "", "sein", "gestiegen", "stieg", "", "stiege"),
    V("reiten", "b", "s", 1, "", "", "sein", "geritten", "ritt", "", "ritte"),
    V("streiten", "b", "s", 1, "", "", "haben", "gestritten", "stritt", "", "stritte"),
    V("scheinen", "b", "s", 1, "", "", "haben", "geschienen", "schien", "", "schiene"),
    V("schreien", "b", "s", 1, "", "", "haben", "geschrien", "schrie", "", "schriee"),
    V("greifen", "b", "s", 1, "", "", "haben", "gegriffen", "griff", "", "griffe"),
    V("treiben", "b", "s", 1, "", "", "haben", "getrieben", "trieb", "", "triebe"),
    V("pfeifen", "c", "s", 1, "", "", "haben", "gepfiffen", "pfiff", "", "pfiffe"),
    V("beißen", "b", "s", 3, "", "", "haben", "gebissen", "biss", "", "bisse"),
    V("reißen", "b", "s", 3, "", "", "haben", "gerissen", "riss", "", "risse"),
    V("fließen", "b", "s", 3, "", "", "sein", "geflossen", "floss", "", "flösse"),
    V("schießen", "c", "s", 3, "", "", "haben", "geschossen", "schoss", "", "schösse"),
    V("riechen", "b", "s", 1, "", "", "haben", "gerochen", "roch", "", "röche"),
    V("kriechen", "c", "s", 1, "", "", "sein", "gekrochen", "kroch", "", "kröche"),
    V("gleiten", "c", "s", 1, "", "", "sein", "geglitten", "glitt", "", "glitte"),
    V("heben", "c", "s", 1, "", "", "haben", "gehoben", "hob", "", "höbe"),
    V("binden", "b", "s", 1, "", "", "haben", "gebunden", "band", "", "bände"),
    V("zwingen", "c", "s", 1, "", "", "haben", "gezwungen", "zwang", "", "zwänge"),
    V("dringen", "c", "s", 1, "", "", "sein", "gedrungen", "drang", "", "dränge"),
    V("klingen", "c", "s", 1, "", "", "haben", "geklungen", "klang", "", "klänge"),
    V("spinnen", "c", "s", 1, "", "", "haben", "gesponnen", "spann", "", "spänne"),
    V("backen", "b", "s", 4, "", "", "haben", "gebacken", "buk", "bäck", "büke"),
    V("braten", "b", "s", 4, "", "", "haben", "gebraten", "briet", "brät", "briete"),
    V("blasen", "c", "s", 4, "", "", "haben", "geblasen", "blies", "bläs", "bliese"),
    V("fangen", "b", "s", 4, "", "", "haben", "gefangen", "fing", "fäng", "finge"),
    V("wachsen", "b", "s", 4, "", "", "sein", "gewachsen", "wuchs", "wächs", "wüchse"),
    V("schlagen", "b", "s", 4, "", "", "haben", "geschlagen", "schlug", "schläg", "schlüge"),
    V("graben", "c", "s", 4, "", "", "haben", "gegraben", "grub", "gräb", "grübe"),
    V("laden", "b", "s", 4, "", "", "haben", "geladen", "lud", "läd", "lüde"),
    V("hängen", "b", "s", 4, "", "", "haben", "gehangen", "hing", "häng", "hinge"),
    V("messen", "b", "s", 5, "", "", "haben", "gemessen", "maß", "miss", "mäße"),
    V("fressen", "b", "s", 5, "", "", "haben", "gefressen", "fraß", "friss", "fräße"),
    V("treten", "b", "s", 5, "", "", "sein", "getreten", "trat", "tritt", "träte"),
    V("stechen", "c", "s", 5, "", "", "haben", "gestochen", "stach", "stich", "stäche"),
    V("werben", "c", "s", 5, "", "", "haben", "geworben", "warb", "wirb", "würbe"),
    V("verderben", "c", "s", 5, "i", "", "haben", "verdorben", "verdarb", "verdirb", "verdürbe"),
    V("erschrecken", "c", "s", 5, "i", "", "sein", "erschrocken", "erschrak", "erschrick", "erschräke"),
    V("befehlen", "c", "s", 6, "i", "", "haben", "befohlen", "befahl", "befiehl", "befähle"),
    V("schmelzen", "c", "s", 5, "", "", "sein", "geschmolzen", "schmolz", "schmilz", "schmölze"),
    V("schwellen", "c", "s", 5, "", "", "sein", "geschwollen", "schwoll", "schwill", "schwölle"),
    V("bergen", "c", "s", 5, "", "", "haben", "geborgen", "barg", "birg", "bärge"),
    V("senden", "b", "m", 2, "", "", "haben", "gesandt", "sandte", "", "sendete"),
    V("wenden", "b", "m", 2, "", "", "haben", "gewandt", "wandte", "", "wendete"),
    V("sich waschen", "a", "s", 4, "", "", "haben", "gewaschen", "wusch", "wäsch", "wüsche", null, "", "a"),
    V("sich duschen", "a", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich setzen", "a", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich freuen", "a", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich anziehen", "a", "s", 1, "s", "an", "haben", "angezogen", "zog", "", "zöge", null, "", "a"),
    V("sich ausziehen", "a", "s", 1, "s", "aus", "haben", "ausgezogen", "zog", "", "zöge", null, "", "a"),
    V("sich fühlen", "a", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich treffen", "a", "s", 5, "", "", "haben", "getroffen", "traf", "triff", "träfe", null, "", "a"),
    V("sich beeilen", "a", "w", 1, "i", "", "haben", "", "", "", "", null, "", "a"),
    V("sich vorstellen", "a", "w", 1, "s", "vor", "haben", "", "", "", "", null, "", "a"),
    V("sich erinnern", "a", "w", 1, "i", "", "haben", "", "", "", "", null, "", "a"),
    V("sich entschuldigen", "a", "w", 1, "i", "", "haben", "", "", "", "", null, "", "a"),
    V("sich anmelden", "a", "w", 1, "s", "an", "haben", "", "", "", "", null, "", "a"),
    V("sich kümmern", "a", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich wünschen", "a", "w", 1, "", "", "haben", "", "", "", "", null, "", "d"),
    V("sich ansehen", "a", "s", 6, "s", "an", "haben", "angesehen", "sah", "sieh", "sähe", null, "", "d"),
    V("sich wehtun", "a", "s", 1, "s", "weh", "haben", "wehgetan", "tat", "", "täte", null, "tu", "d"),
    V("sich interessieren", "b", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich konzentrieren", "b", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich unterhalten", "b", "s", 4, "i", "", "haben", "unterhalten", "unterhielt", "unterhält", "unterhielte", null, "unterhalt", "a"),
    V("sich entscheiden", "b", "s", 2, "i", "", "haben", "entschieden", "entschied", "", "entschiede", null, "", "a"),
    V("sich vorbereiten", "b", "w", 2, "s", "vor", "haben", "", "", "", "", null, "", "a"),
    V("sich umziehen", "b", "s", 1, "s", "um", "haben", "umgezogen", "zog", "", "zöge", null, "", "a"),
    V("sich erholen", "b", "w", 1, "i", "", "haben", "", "", "", "", null, "", "a"),
    V("sich erkälten", "b", "w", 2, "i", "", "haben", "", "", "", "", null, "", "a"),
    V("sich bewerben", "b", "s", 5, "i", "", "haben", "beworben", "bewarb", "bewirb", "bewürbe", null, "", "a"),
    V("sich beschweren", "b", "w", 1, "i", "", "haben", "", "", "", "", null, "", "a"),
    V("sich schämen", "b", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich irren", "b", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich befinden", "b", "s", 1, "i", "", "haben", "befunden", "befand", "", "befände", null, "", "a"),
    V("sich gewöhnen", "b", "w", 1, "", "", "haben", "", "", "", "", null, "", "a"),
    V("sich merken", "b", "w", 1, "", "", "haben", "", "", "", "", null, "", "d"),
    V("sich überlegen", "b", "w", 1, "i", "", "haben", "", "", "", "", null, "", "d")
  ];

  var seen = {};
  verbs = verbs.filter(function (v) {
    if (seen[v.inf]) return false;
    seen[v.inf] = 1;
    return true;
  });

  function stemOf(base) {
    if (base.endsWith("en")) return base.slice(0, -2);
    if (base.endsWith("n")) return base.slice(0, -1);
    return base;
  }

  function verbInf(v) {
    return v.inf.indexOf("sich ") === 0 ? v.inf.slice(5) : v.inf;
  }

  function baseOf(v) {
    var inf = verbInf(v);
    return v.sep ? inf.slice(v.sep.length) : inf;
  }

  var REFL_A = ["mich", "dich", "sich", "uns", "euch", "sich"];
  var REFL_D = ["mir", "dir", "sich", "uns", "euch", "sich"];

  function reflPronouns(v) {
    if (v.refl === "d") return { fin: REFL_D, imp: ["dir", "euch", "sich"] };
    if (v.refl === "a") return { fin: REFL_A, imp: ["dich", "euch", "sich"] };
    return null;
  }

  function placeRefl(form, pronoun, sep) {
    if (!form || form === "—" || !pronoun) return form;
    var core = form;
    if (sep && core.endsWith(" " + sep)) core = core.slice(0, -(sep.length + 1));
    var sie = core.indexOf(" Sie");
    if (sie >= 0) core = core.slice(0, sie) + " Sie " + pronoun + core.slice(sie + 4);
    else {
      var sp = core.indexOf(" ");
      core = sp < 0 ? core + " " + pronoun : core.slice(0, sp) + " " + pronoun + core.slice(sp);
    }
    return sep ? core + " " + sep : core;
  }

  function withRefl(forms, pronouns, sep) {
    if (!pronouns) return forms;
    return forms.map(function (f, i) { return placeRefl(f, pronouns[i], sep); });
  }

  function personsFrom(w) {
    if (w.endsWith("e")) {
      var s = w.slice(0, -1);
      return [w, s + "est", w, s + "en", s + "et", s + "en"];
    }
    if (/[td]$/.test(w)) return [w, w + "est", w, w + "en", w + "et", w + "en"];
    if (/[sßzx]$/.test(w)) return [w, w + "est", w, w + "en", w + "t", w + "en"];
    return [w, w + "st", w, w + "en", w + "t", w + "en"];
  }

  function withSep(forms, sep) {
    if (!sep) return forms;
    return forms.map(function (f) {
      if (!f || f === "—") return f;
      return f + " " + sep;
    });
  }

  var HABEN = ["habe", "hast", "hat", "haben", "habt", "haben"];
  var SEIN = ["bin", "bist", "ist", "sind", "seid", "sind"];
  var WURDE = ["würde", "würdest", "würde", "würden", "würdet", "würden"];

  function needsE(stem) {
    if (/[td]$/.test(stem)) return true;
    if (/[aeiouäöü]h[mn]$/.test(stem)) return false;
    if (/[aeiouäöü][mn]$/.test(stem)) return false;
    if (/[lrmn][mn]$/.test(stem)) return false;
    return /[^aeiouäöü][mn]$/.test(stem);
  }

  function inseparableBase(base) {
    if (base.endsWith("ieren")) return true;
    var INSEP = ["wieder", "hinter", "unter", "durch", "über", "miss", "emp", "ent", "ver", "zer", "um", "be", "er", "ge"];
    for (var i = 0; i < INSEP.length; i++) {
      var q = INSEP[i];
      if (base.indexOf(q) !== 0 || base.length < q.length + 5) continue;
      var rest = base.slice(q.length);
      if (/(?:eln|ern|en)$/.test(rest) && rest.length >= 4 && /[aeiouäöü]/.test(rest)) return true;
    }
    return false;
  }

  function weakParadigm(base, opt) {
    opt = opt || {};
    var eln = base.endsWith("eln");
    var ern = base.endsWith("ern");
    var stem = eln || ern ? base.slice(0, -1) : base.endsWith("en") ? base.slice(0, -2) : base.endsWith("n") ? base.slice(0, -1) : base;
    var e = needsE(stem);
    var ichStem = eln ? stem.slice(0, -2) + "l" : stem;
    var ich = ichStem + "e";
    var du, er, ihr;
    if (e) {
      du = stem + "est";
      er = stem + "et";
      ihr = stem + "et";
    } else if (/[sßzx]$/.test(stem)) {
      du = stem + "t";
      er = stem + "t";
      ihr = stem + "t";
    } else {
      du = stem + "st";
      er = stem + "t";
      ihr = stem + "t";
    }
    var core = stem + (e ? "et" : "t");
    var noGe = opt.noGe || inseparableBase(base);
    var part = noGe ? core : "ge" + core;
    if (opt.sep) part = (noGe ? opt.sep : opt.sep + "ge") + core;
    var impDu = e || eln || ern || stem.endsWith("ier") ? ich : stem;
    return {
      pres: [ich, du, er, base, ihr, base],
      praet: personsFrom(e ? stem + "ete" : stem + "te"),
      part: part,
      imp: [impDu, ihr, base + " Sie"],
      sch: e ? 2 : /[sßzx]$/.test(stem) ? 3 : 1,
      eWhy: e ? (/[td]$/.test(stem) ? "td" : "mn") : ""
    };
  }

  function presentWeak(base, sch) {
    return weakParadigm(base, {}).pres;
  }

  function presentP23(base, sch, p23) {
    var stem = stemOf(base);
    var du = /[sßz]$/.test(p23) ? p23 + "t" : p23 + "st";
    var er = /t$/.test(p23) ? p23 : p23 + "t";
    var ihr = (/[td]$/.test(stem) || sch === 2) ? stem + "et" : stem + "t";
    return [stem + "e", du, er, base, ihr, base];
  }

  function weakPraet(base, sch) {
    var stem = stemOf(base);
    return personsFrom(sch === 2 ? stem + "ete" : stem + "te");
  }

  function conjugate(v) {
    var base = baseOf(v);
    var weak = v.kl === "w" && !v.pres && !v.p23 && !v.praet;
    var built = weak ? weakParadigm(base, { noGe: v.kind === "i" || base.endsWith("ieren"), sep: v.sep }) : null;
    var pres = v.pres ? v.pres.slice() : (v.p23 ? presentP23(base, v.sch, v.p23) : (built ? built.pres : presentWeak(base, v.sch)));
    var praet = v.praet ? personsFrom(v.praet) : (built ? built.praet : weakPraet(base, v.sch));
    var part = v.part || (built ? built.part : "");
    var aux = v.aux === "sein" ? SEIN : HABEN;
    var perf = aux.map(function (a) { return a + " " + part; });
    var k2 = v.k2 ? personsFrom(v.k2) : WURDE.map(function (w) { return w + " " + v.inf; });
    var imp;
    if (v.sch === 7) imp = ["—", "—", "—"];
    else if (built) imp = built.imp;
    else {
      var stem = stemOf(base);
      var du = v.imp || ((v.sch === 5 || v.sch === 6) && v.p23 ? v.p23 : (v.sch === 2 ? stem + "e" : stem));
      var ihr = v.pres ? v.pres[4] : (v.p23 ? presentP23(base, v.sch, v.p23)[4] : presentWeak(base, v.sch)[4]);
      var sie = v.inf === "sein" ? "seien Sie" : base + " Sie";
      imp = [du, ihr, sie];
    }
    var rx = reflPronouns(v);
    if (!v.k2) {
      k2 = rx
        ? WURDE.map(function (w, i) { return w + " " + rx.fin[i] + " " + verbInf(v); })
        : WURDE.map(function (w) { return w + " " + v.inf; });
    }
    return {
      pres: withRefl(withSep(pres, v.sep), rx && rx.fin, v.sep),
      praet: withRefl(withSep(praet, v.sep), rx && rx.fin, v.sep),
      perf: withRefl(perf, rx && rx.fin, ""),
      k2: v.k2 ? withRefl(withSep(k2, v.sep), rx && rx.fin, v.sep) : k2,
      imp: withRefl(withSep(imp, v.sep), rx && rx.imp, v.sep)
    };
  }

  function cap(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  }

  function bare(form, sep) {
    if (!sep) return form;
    var tail = " " + sep;
    return form.endsWith(tail) ? form.slice(0, -tail.length) : form;
  }

  function presLine(who, form, sep, mid) {
    var s = (who ? who + " " : "") + bare(form, sep);
    if (mid) s += " " + mid;
    if (sep) s += " " + sep;
    return s + ".";
  }

  function ask(form, who, sep, mid) {
    var core = bare(form, sep);
    var sp = core.indexOf(" ");
    var fin = sp < 0 ? core : core.slice(0, sp);
    var rest = sp < 0 ? "" : core.slice(sp);
    var s = fin + " " + who + rest;
    if (mid) s += " " + mid;
    if (sep) s += " " + sep;
    return cap(s) + "?";
  }

  function perfect(who, form, mid) {
    var bits = form.split(" ");
    var aux = bits[0];
    var rest = bits.slice(1);
    var s = who + " " + aux;
    if (rest.length >= 2 && mid) s += " " + rest[0] + " " + mid + " " + rest.slice(1).join(" ");
    else {
      if (mid) s += " " + mid;
      if (rest.length) s += " " + rest.join(" ");
    }
    return s + ".";
  }

  function order(form, sep, mid) {
    var s = bare(form, sep);
    if (mid) s += " " + mid;
    if (sep) s += " " + sep;
    return cap(s) + "!";
  }

  var EX = {
    sein: ["Ich bin müde.", "Bist du zu Hause?", "Sie ist Lehrerin.", "Wir waren im Kurs.", "Sei bitte pünktlich."],
    haben: ["Ich habe Zeit.", "Hast du einen Bruder?", "Sie hat Hunger.", "Wir hatten gestern Besuch.", "Hab keine Angst."],
    werden: ["Ich werde müde.", "Wird es kalt?", "Es ist spät geworden.", "Es wurde dunkel.", "Werde bald gesund."],
    heißen: ["Ich heiße Markus.", "Wie heißt du?", "Er heißt Markus Berger.", "Früher hieß sie Anna.", "Heißen Sie Markus Berger?"],
    können: ["Ich kann schwimmen.", "Kannst du mir helfen?", "Sie hat nicht kommen können.", "Wir konnten bleiben.", "Könntest du das wiederholen?"],
    müssen: ["Ich muss jetzt gehen.", "Musst du heute arbeiten?", "Sie hat früher aufstehen müssen.", "Wir mussten warten.", "Müsstest du das machen?"],
    wollen: ["Ich will nach Hause.", "Willst du mitkommen?", "Sie hat bleiben wollen.", "Wir wollten schlafen.", "Wolltest du das wirklich?"],
    sollen: ["Ich soll anrufen.", "Sollst du das kaufen?", "Sie hat helfen sollen.", "Wir sollten pünktlich sein.", "Sollten Sie mitkommen?"],
    dürfen: ["Ich darf hier parken.", "Darfst du das essen?", "Sie hat nicht bleiben dürfen.", "Wir durften gehen.", "Dürftest du das fragen?"],
    mögen: ["Ich mag Tee.", "Magst du Musik?", "Sie hat den Film gemocht.", "Wir mochten den Kurs.", "Ich möchte einen Tee."],
    möchten: ["Ich möchte einen Kaffee.", "Möchtest du Wasser?", "Sie wollte einen Kaffee.", "Wir möchten bleiben.", "Möchten Sie Platz nehmen?"],
    wissen: ["Ich weiß die Antwort.", "Weißt du das?", "Sie hat es gewusst.", "Wir wussten nichts.", "Wüsstest du den Weg?"],
    geschehen: ["Das geschieht oft.", "Geschieht das wirklich?", "Das ist gestern geschehen.", "Das geschah am Abend.", "Würde das wieder geschehen?"],
    gelingen: ["Es gelingt mir.", "Gelingt dir die Aufgabe?", "Es ist uns gelungen.", "Es gelang mir nicht.", "Würde es dir gelingen?"],
    misslingen: ["Es misslingt mir.", "Misslingt dir der Kuchen?", "Es ist mir misslungen.", "Es misslang uns.", "Würde es wieder misslingen?"],
    gehören: ["Das gehört mir.", "Gehört das dir?", "Das hat ihm gehört.", "Das gehörte der Schule.", "Würde das uns gehören?"],
    dauern: ["Das dauert lange.", "Dauert das noch?", "Das hat eine Stunde gedauert.", "Das dauerte zu lange.", "Würde das länger dauern?"],
    passieren: ["Das passiert oft.", "Passiert das hier?", "Das ist gestern passiert.", "Das passierte am Morgen.", "Würde das wieder passieren?"],
    gefallen: ["Das gefällt mir.", "Gefällt dir der Film?", "Das hat uns gefallen.", "Das gefiel mir gut.", "Würde dir das gefallen?"],
    stattfinden: ["Der Kurs findet morgen statt.", "Findet das Treffen heute statt?", "Das Fest hat gestern stattgefunden.", "Die Prüfung fand am Montag statt.", "Würde das Spiel draußen stattfinden?"],
    entstehen: ["Ein Problem entsteht.", "Entsteht daraus ein Fehler?", "Daraus ist ein Streit entstanden.", "Daraus entstand eine Frage.", "Würde daraus ein Problem entstehen?"],
    brennen: ["Die Kerze brennt.", "Brennt das Feuer noch?", "Die Lampe hat die ganze Nacht gebrannt.", "Das Holz brannte schnell.", "Würde das Papier brennen?"],
    entscheiden: ["Ich entscheide mich heute.", "Entscheidest du dich bald?", "Sie hat sich schon entschieden.", "Wir entschieden uns gestern.", "Entscheide dich bitte."],
    frieren: ["Ich friere.", "Frierst du auch?", "Sie hat sehr gefroren.", "Wir froren im Wind.", "Frier nicht."],
    gelten: ["Das gilt heute.", "Gilt das auch morgen?", "Das hat lange gegolten.", "Das galt früher.", "Würde das hier gelten?"],
    sterben: ["Die Blume stirbt ohne Wasser.", "Stirbt die Pflanze?", "Die Blume ist gestorben.", "Die Pflanze starb im Winter.", "Würde die Blume ohne Wasser sterben?"]
  };

  var MID = {
    machen: "die Hausaufgaben", lernen: "Deutsch", spielen: "Fußball", wohnen: "in Lindenhain",
    kochen: "das Essen", kaufen: "Brot", brauchen: "Hilfe", fragen: "den Lehrer",
    sagen: "die Wahrheit", hören: "Musik", suchen: "den Schlüssel", zeigen: "den Weg",
    leben: "in Deutschland", holen: "Wasser", legen: "das Buch auf den Tisch", stellen: "die Tasche in die Ecke",
    erzählen: "eine Geschichte", arbeiten: "im Büro", warten: "auf den Bus", reden: "mit dem Nachbarn",
    öffnen: "das Fenster", tanzen: "im Kurs", reisen: "nach Berlin", kommen: "heute",
    gehen: "nach Hause", fahren: "nach München", schlafen: "gut", laufen: "zum Markt",
    tragen: "die Tasche", waschen: "die Hände", fallen: "vom Stuhl", lassen: "das Fenster offen",
    halten: "das Versprechen", raten: "zur Ruhe", stoßen: "an den Stuhl", geben: "dem Kind den Ball",
    nehmen: "den Bus", essen: "eine Suppe", sprechen: "Deutsch", helfen: "der Familie",
    treffen: "Freunde", werfen: "den Ball", brechen: "den Ast", sehen: "den Film",
    lesen: "die Nachricht", empfehlen: "das Restaurant", stehlen: "einen Apfel", schreiben: "eine E-Mail",
    finden: "den Fehler", bleiben: "zu Hause", trinken: "Wasser", liegen: "im Bett",
    sitzen: "am Fenster", stehen: "an der Tür", tun: "das", rufen: "laut",
    beginnen: "die Arbeit", gewinnen: "das Spiel", verlieren: "den Schlüssel", vergleichen: "die Preise",
    ziehen: "den Koffer", fliegen: "nach Berlin", schwimmen: "im See", bieten: "Hilfe",
    schließen: "die Tür", lügen: "nicht", betrügen: "den Kunden", schwören: "es",
    biegen: "den Draht", fliehen: "aus der Stadt", gießen: "die Blumen", genießen: "das Essen",
    schieben: "den Tisch", wiegen: "das Paket", schneiden: "das Brot", bitten: "um Hilfe",
    leiden: "unter Stress", beweisen: "das Gegenteil", verbieten: "das Rauchen", verzeihen: "den Fehler",
    beschreiben: "das Bild", bekommen: "eine Antwort", verstehen: "die Frage", erhalten: "einen Brief",
    empfinden: "Freude", bestehen: "die Prüfung", erfahren: "die Wahrheit", vergessen: "den Namen",
    versprechen: "Hilfe", widersprechen: "dem Chef", entsprechen: "der Regel", unterbrechen: "das Gespräch",
    denken: "an die Prüfung", kennen: "die Stadt", bringen: "den Kuchen", nennen: "ein Beispiel",
    rennen: "zum Bus", anrufen: "meine Mutter", aufstehen: "früh", einkaufen: "für heute",
    mitkommen: "ins Kino", fernsehen: "am Abend", anfangen: "mit der Übung", einladen: "Freunde",
    aufhören: "mit dem Lärm", vorbereiten: "das Essen", anbieten: "Tee", aussehen: "müde",
    teilnehmen: "am Kurs", vorschlagen: "einen Plan", umziehen: "nach Falkenried", abholen: "das Kind",
    ankommen: "pünktlich", aufgeben: "die Suche", abschließen: "die Tür", nachdenken: "darüber",
    studieren: "Medizin", telefonieren: "mit Anna", reservieren: "einen Tisch", diskutieren: "das Thema",
    reparieren: "das Fahrrad", probieren: "die Suppe", wandern: "im Wald", feiern: "den Geburtstag",
    schicken: "eine Nachricht", buchen: "ein Zimmer", erreichen: "das Ziel", erklären: "die Regel",
    besuchen: "die Oma", bezahlen: "die Rechnung", bestellen: "einen Kaffee",
    "sich freuen": "auf den Urlaub", "sich fühlen": "gut", "sich treffen": "am Bahnhof",
    "sich setzen": "auf den Stuhl", "sich vorstellen": "kurz", "sich erinnern": "an den Namen",
    "sich entschuldigen": "für die Verspätung", "sich anmelden": "für den Kurs", "sich kümmern": "um das Kind",
    "sich wünschen": "einen Kaffee", "sich ansehen": "den Film", "sich wehtun": "am Knie",
    "sich interessieren": "für Deutsch", "sich konzentrieren": "auf die Arbeit", "sich unterhalten": "über den Film",
    "sich entscheiden": "für den Kurs", "sich vorbereiten": "auf die Prüfung", "sich erholen": "im Urlaub",
    "sich bewerben": "um die Stelle", "sich beschweren": "über den Lärm", "sich schämen": "für den Fehler",
    "sich befinden": "im Zimmer", "sich gewöhnen": "an die Stadt", "sich merken": "den Namen",
    "sich überlegen": "den Plan"
  };

  var MEAN = {
    sein: { ru: "быть", uk: "бути", ar: "يكون", sy: "بيكون", ku: "بوون", tr: "olmak", en: "to be" },
    haben: { ru: "иметь", uk: "мати", ar: "يملك", sy: "عندو", ku: "هەبوون", tr: "sahip olmak", en: "to have" },
    werden: { ru: "становиться", uk: "ставати", ar: "يصبح", sy: "بيصير", ku: "بوون", tr: "olmak, -leşmek", en: "to become" },
    machen: { ru: "делать", uk: "робити", ar: "يفعل", sy: "بيعمل", ku: "کردن", tr: "yapmak", en: "to do, to make" },
    lernen: { ru: "учить", uk: "вчити", ar: "يتعلّم", sy: "بيتعلّم", ku: "فێربوون", tr: "öğrenmek", en: "to learn" },
    spielen: { ru: "играть", uk: "грати", ar: "يلعب", sy: "بيلعب", ku: "یاریکردن", tr: "oynamak", en: "to play" },
    wohnen: { ru: "проживать", uk: "мешкати", ar: "يسكن", sy: "بيسكن", ku: "نیشتەجێبوون", tr: "oturmak, ikamet etmek", en: "to live (somewhere)" },
    kochen: { ru: "готовить", uk: "готувати", ar: "يطبخ", sy: "بطبّخ", ku: "چێشت لێنان", tr: "yemek pişirmek", en: "to cook" },
    kaufen: { ru: "покупать", uk: "купувати", ar: "يشتري", sy: "بيشتري", ku: "کڕین", tr: "satın almak", en: "to buy" },
    brauchen: { ru: "нуждаться", uk: "потребувати", ar: "يحتاج", sy: "بدّو", ku: "پێویستبوون", tr: "ihtiyacı olmak", en: "to need" },
    fragen: { ru: "спрашивать", uk: "питати", ar: "يسأل", sy: "بيسأل", ku: "پرسیارکردن", tr: "sormak", en: "to ask" },
    sagen: { ru: "сказать", uk: "сказати", ar: "يقول", sy: "بيقول", ku: "وتن", tr: "söylemek", en: "to say" },
    hören: { ru: "слышать", uk: "чути", ar: "يسمع", sy: "بيسمع", ku: "بیستن", tr: "duymak", en: "to hear" },
    suchen: { ru: "искать", uk: "шукати", ar: "يبحث", sy: "بيدوّر", ku: "گەڕان", tr: "aramak", en: "to look for" },
    zeigen: { ru: "показывать", uk: "показувати", ar: "يُري", sy: "بيفرجي", ku: "پیشاندان", tr: "göstermek", en: "to show" },
    leben: { ru: "жить", uk: "жити", ar: "يعيش", sy: "بيعيش", ku: "ژیان", tr: "yaşamak", en: "to live" },
    holen: { ru: "приносить", uk: "приносити", ar: "يحضر", sy: "بيجيب", ku: "هێنان", tr: "gidip getirmek", en: "to fetch" },
    legen: { ru: "класть", uk: "класти", ar: "يضع", sy: "بيحط", ku: "دانان", tr: "yatay koymak", en: "to lay, to put" },
    stellen: { ru: "ставить", uk: "ставити", ar: "يضع واقفًا", sy: "بيحط واقف", ku: "دانان", tr: "dik koymak", en: "to put, to place" },
    erzählen: { ru: "рассказывать", uk: "розповідати", ar: "يروي", sy: "بيحكي", ku: "گێڕانەوە", tr: "anlatmak", en: "to tell" },
    arbeiten: { ru: "работать", uk: "працювати", ar: "يعمل", sy: "بيشتغل", ku: "کارکردن", tr: "çalışmak", en: "to work" },
    warten: { ru: "ждать", uk: "чекати", ar: "ينتظر", sy: "بيستنى", ku: "چاوەڕوانبوون", tr: "beklemek", en: "to wait" },
    reden: { ru: "говорить", uk: "говорити", ar: "يتحدث", sy: "بيحكي", ku: "قسەکردن", tr: "konuşmak", en: "to talk" },
    öffnen: { ru: "открывать", uk: "відчиняти", ar: "يفتح", sy: "بيفتح", ku: "کردنەوە", tr: "açmak", en: "to open" },
    heißen: { ru: "зваться", uk: "зватися", ar: "يُسمّى", sy: "اسمو", ku: "ناونران", tr: "adı … olmak", en: "to be called" },
    tanzen: { ru: "танцевать", uk: "танцювати", ar: "يرقص", sy: "بيرقص", ku: "سەماکردن", tr: "dans etmek", en: "to dance" },
    reisen: { ru: "путешествовать", uk: "подорожувати", ar: "يسافر", sy: "بيسافر", ku: "گەشتکردن", tr: "seyahat etmek", en: "to travel" },
    können: { ru: "мочь", uk: "могти", ar: "يستطيع", sy: "بيقدر", ku: "توانین", tr: "-ebilmek", en: "can, to be able to" },
    müssen: { ru: "быть должным", uk: "мусити", ar: "يجب", sy: "لازم", ku: "پێویستبوون", tr: "zorunda olmak", en: "must, to have to" },
    wollen: { ru: "хотеть", uk: "хотіти", ar: "يريد", sy: "بدّو", ku: "ویستن", tr: "istemek", en: "to want" },
    sollen: { ru: "следует", uk: "слід", ar: "ينبغي", sy: "المفروض", ku: "پێویستە", tr: "-meli", en: "should, to be supposed to" },
    dürfen: { ru: "сметь", uk: "сміти", ar: "يُسمح له", sy: "مسموحلو", ku: "ڕێگەپێدان", tr: "izni olmak", en: "may, to be allowed to" },
    mögen: { ru: "любить", uk: "любити", ar: "يحب", sy: "بيحب", ku: "حەزلێکردن", tr: "sevmek, hoşlanmak", en: "to like" },
    möchten: { ru: "хотел бы", uk: "хотів би", ar: "يودّ", sy: "كان بدّو", ku: "حەزکردن", tr: "isterdi", en: "would like" },
    wissen: { ru: "знать", uk: "знати", ar: "يعرف", sy: "بيعرف", ku: "زانین", tr: "bilmek", en: "to know (a fact)" },
    kommen: { ru: "приходить", uk: "приходити", ar: "يأتي", sy: "بيجي", ku: "هاتن", tr: "gelmek", en: "to come" },
    gehen: { ru: "идти", uk: "йти", ar: "يذهب", sy: "بيروح", ku: "ڕۆیشتن", tr: "gitmek", en: "to go" },
    fahren: { ru: "ехать", uk: "їхати", ar: "يسافر بمركبة", sy: "بيركب", ku: "سواریکردن", tr: "araçla gitmek", en: "to go, to drive" },
    schlafen: { ru: "спать", uk: "спати", ar: "ينام", sy: "بينام", ku: "خەوتن", tr: "uyumak", en: "to sleep" },
    laufen: { ru: "бежать", uk: "бігти", ar: "يركض", sy: "بيركض", ku: "ڕاکردن", tr: "koşmak, yürümek", en: "to run" },
    tragen: { ru: "нести", uk: "нести", ar: "يحمل", sy: "بيشيل", ku: "هەڵگرتن", tr: "taşımak, giymek", en: "to carry, to wear" },
    waschen: { ru: "мыть", uk: "мити", ar: "يغسل", sy: "بيغسل", ku: "شتن", tr: "yıkamak", en: "to wash" },
    fallen: { ru: "падать", uk: "падати", ar: "يسقط", sy: "بيوقع", ku: "کەوتن", tr: "düşmek", en: "to fall" },
    lassen: { ru: "позволять", uk: "дозволяти", ar: "يدع", sy: "بيخلّي", ku: "هێشتن", tr: "bırakmak, izin vermek", en: "to let, to leave" },
    halten: { ru: "держать", uk: "тримати", ar: "يمسك", sy: "بيمسك", ku: "گرتن", tr: "tutmak", en: "to hold, to stop" },
    raten: { ru: "советовать", uk: "радити", ar: "ينصح", sy: "بينصح", ku: "ئامۆژگاریکردن", tr: "öğüt vermek", en: "to advise, to guess" },
    stoßen: { ru: "толкать", uk: "штовхати", ar: "يدفع", sy: "بيدفش", ku: "پاڵدان", tr: "itmek, çarpmak", en: "to push, to bump" },
    geben: { ru: "давать", uk: "давати", ar: "يعطي", sy: "بيعطي", ku: "دان", tr: "vermek", en: "to give" },
    nehmen: { ru: "брать", uk: "брати", ar: "يأخذ", sy: "بياخد", ku: "وەرگرتن", tr: "almak", en: "to take" },
    essen: { ru: "есть", uk: "їсти", ar: "يأكل", sy: "بياكل", ku: "خواردن", tr: "yemek", en: "to eat" },
    sprechen: { ru: "говорить", uk: "говорити", ar: "يتكلم", sy: "بيحكي", ku: "قسەکردن", tr: "konuşmak", en: "to speak" },
    helfen: { ru: "помогать", uk: "допомагати", ar: "يساعد", sy: "بيساعد", ku: "یارمەتیدان", tr: "yardım etmek", en: "to help" },
    treffen: { ru: "встречать", uk: "зустрічати", ar: "يلتقي", sy: "بيلتقي", ku: "بینین", tr: "buluşmak, karşılaşmak", en: "to meet" },
    werfen: { ru: "бросать", uk: "кидати", ar: "يرمي", sy: "بيرمي", ku: "هاویشتن", tr: "atmak", en: "to throw" },
    brechen: { ru: "ломать", uk: "ламати", ar: "يكسر", sy: "بيكسر", ku: "شکاندن", tr: "kırmak", en: "to break" },
    sterben: { ru: "умирать", uk: "умирати", ar: "يموت", sy: "بيموت", ku: "مردن", tr: "ölmek", en: "to die" },
    gelten: { ru: "действовать", uk: "діяти", ar: "يسري", sy: "بيمشي", ku: "کاریگەربوون", tr: "geçerli olmak", en: "to be valid" },
    sehen: { ru: "видеть", uk: "бачити", ar: "يرى", sy: "بيشوف", ku: "بینین", tr: "görmek", en: "to see" },
    lesen: { ru: "читать", uk: "читати", ar: "يقرأ", sy: "بيقرأ", ku: "خوێندنەوە", tr: "okumak", en: "to read" },
    empfehlen: { ru: "рекомендовать", uk: "рекомендувати", ar: "ينصح", sy: "بينصح", ku: "پێشنیارکردن", tr: "tavsiye etmek", en: "to recommend" },
    stehlen: { ru: "красть", uk: "красти", ar: "يسرق", sy: "بيسرق", ku: "دزین", tr: "çalmak", en: "to steal" },
    geschehen: { ru: "случаться", uk: "ставатися", ar: "يحدث", sy: "بيصير", ku: "ڕوودان", tr: "meydana gelmek", en: "to happen" },
    schreiben: { ru: "писать", uk: "писати", ar: "يكتب", sy: "بيكتب", ku: "نووسین", tr: "yazmak", en: "to write" },
    finden: { ru: "находить", uk: "знаходити", ar: "يجد", sy: "بيلاقي", ku: "دۆزینەوە", tr: "bulmak", en: "to find" },
    bleiben: { ru: "оставаться", uk: "залишатися", ar: "يبقى", sy: "بيضل", ku: "مانەوە", tr: "kalmak", en: "to stay" },
    trinken: { ru: "пить", uk: "пити", ar: "يشرب", sy: "بيشرب", ku: "خواردنەوە", tr: "içmek", en: "to drink" },
    liegen: { ru: "лежать", uk: "лежати", ar: "يرقد", sy: "ممدّد", ku: "پاڵکەوتن", tr: "yatmak, bulunmak", en: "to lie" },
    sitzen: { ru: "сидеть", uk: "сидіти", ar: "يجلس", sy: "بيقعد", ku: "دانیشتن", tr: "oturmak", en: "to sit" },
    stehen: { ru: "стоять", uk: "стояти", ar: "يقف", sy: "بيوقف", ku: "وەستان", tr: "ayakta durmak", en: "to stand" },
    tun: { ru: "делать", uk: "робити", ar: "يفعل", sy: "بيعمل", ku: "کردن", tr: "yapmak", en: "to do" },
    rufen: { ru: "звать", uk: "кликати", ar: "ينادي", sy: "بينادي", ku: "بانگکردن", tr: "çağırmak, seslenmek", en: "to call" },
    beginnen: { ru: "начинать", uk: "починати", ar: "يبدأ", sy: "بيبلّش", ku: "دەستپێکردن", tr: "başlamak", en: "to begin" },
    gewinnen: { ru: "выигрывать", uk: "вигравати", ar: "يفوز", sy: "بيربح", ku: "بردنەوە", tr: "kazanmak", en: "to win" },
    verlieren: { ru: "терять", uk: "губити", ar: "يخسر", sy: "بيخسر", ku: "ونکردن", tr: "kaybetmek", en: "to lose" },
    vergleichen: { ru: "сравнивать", uk: "порівнювати", ar: "يقارن", sy: "بيقارن", ku: "بەراوردکردن", tr: "karşılaştırmak", en: "to compare" },
    ziehen: { ru: "тянуть", uk: "тягти", ar: "يسحب", sy: "بيسحب", ku: "ڕاکێشان", tr: "çekmek", en: "to pull" },
    fliegen: { ru: "лететь", uk: "летіти", ar: "يطير", sy: "بيطير", ku: "فڕین", tr: "uçmak", en: "to fly" },
    schwimmen: { ru: "плавать", uk: "плавати", ar: "يسبح", sy: "بيسبح", ku: "مەلەکردن", tr: "yüzmek", en: "to swim" },
    bieten: { ru: "предлагать", uk: "пропонувати", ar: "يعرض", sy: "بيعرض", ku: "پێشکەشکردن", tr: "sunmak", en: "to offer" },
    schließen: { ru: "закрывать", uk: "зачиняти", ar: "يغلق", sy: "بيسكّر", ku: "داخستن", tr: "kapatmak", en: "to close" },
    lügen: { ru: "лгать", uk: "брехати", ar: "يكذب", sy: "بيكذب", ku: "درۆکردن", tr: "yalan söylemek", en: "to lie (not tell the truth)" },
    betrügen: { ru: "обманывать", uk: "обманювати", ar: "يخدع", sy: "بيغشّ", ku: "فریودان", tr: "aldatmak", en: "to cheat" },
    schwören: { ru: "клясться", uk: "клястися", ar: "يقسم", sy: "بيحلف", ku: "سوێندخواردن", tr: "yemin etmek", en: "to swear (an oath)" },
    biegen: { ru: "гнуть", uk: "гнути", ar: "يثني", sy: "بيثني", ku: "چەماندن", tr: "bükmek", en: "to bend" },
    fliehen: { ru: "спасаться бегством", uk: "тікати", ar: "يهرب", sy: "بيهرب", ku: "هەڵاتن", tr: "kaçmak", en: "to flee" },
    frieren: { ru: "мёрзнуть", uk: "мерзнути", ar: "يشعر بالبرد", sy: "بيبرد", ku: "ساردبوونەوە", tr: "üşümek, donmak", en: "to freeze, to be cold" },
    gießen: { ru: "лить", uk: "лити", ar: "يسكب", sy: "بيسكب", ku: "ڕشتن", tr: "dökmek, sulamak", en: "to pour" },
    genießen: { ru: "наслаждаться", uk: "насолоджуватися", ar: "يستمتع", sy: "بيستمتع", ku: "چێژوەرگرتن", tr: "tadını çıkarmak", en: "to enjoy" },
    schieben: { ru: "двигать", uk: "сунути", ar: "يدفع", sy: "بيدفش", ku: "پاڵنان", tr: "itmek, kaydırmak", en: "to push" },
    wiegen: { ru: "взвешивать", uk: "зважувати", ar: "يزن", sy: "بيوزن", ku: "کێشان", tr: "tartmak", en: "to weigh" },
    schneiden: { ru: "резать", uk: "різати", ar: "يقطع", sy: "بيقطّع", ku: "بڕین", tr: "kesmek", en: "to cut" },
    bitten: { ru: "просить", uk: "просити", ar: "يطلب", sy: "بيطلب", ku: "داواکردن", tr: "rica etmek", en: "to ask for, to request" },
    leiden: { ru: "страдать", uk: "страждати", ar: "يعاني", sy: "بيتألّم", ku: "ئازارچێشتن", tr: "acı çekmek", en: "to suffer" },
    entscheiden: { ru: "решать", uk: "вирішувати", ar: "يقرر", sy: "بيقرّر", ku: "بڕیاردان", tr: "karar vermek", en: "to decide" },
    beweisen: { ru: "доказывать", uk: "доводити", ar: "يثبت", sy: "بيثبت", ku: "سەلماندن", tr: "kanıtlamak", en: "to prove" },
    verbieten: { ru: "запрещать", uk: "забороняти", ar: "يمنع", sy: "بيمنع", ku: "قەدەغەکردن", tr: "yasaklamak", en: "to forbid" },
    verzeihen: { ru: "прощать", uk: "прощати", ar: "يسامح", sy: "بيسامح", ku: "لێخۆشبوون", tr: "affetmek", en: "to forgive" },
    beschreiben: { ru: "описывать", uk: "описувати", ar: "يصف", sy: "بيوصف", ku: "وەسفکردن", tr: "tarif etmek", en: "to describe" },
    bekommen: { ru: "получать", uk: "отримувати", ar: "يحصل", sy: "بياخد", ku: "وەرگرتن", tr: "almak, edinmek", en: "to get, to receive" },
    verstehen: { ru: "понимать", uk: "розуміти", ar: "يفهم", sy: "بيفهم", ku: "تێگەیشتن", tr: "anlamak", en: "to understand" },
    entstehen: { ru: "возникать", uk: "виникати", ar: "ينشأ", sy: "بينخلق", ku: "دروستبوون", tr: "oluşmak", en: "to arise" },
    gelingen: { ru: "удаваться", uk: "вдаватися", ar: "ينجح", sy: "بينجح", ku: "سەرکەوتن", tr: "başarılmak", en: "to succeed" },
    misslingen: { ru: "не удаваться", uk: "не вдаватися", ar: "يفشل", sy: "ما بينجح", ku: "سەرنەکەوتن", tr: "başarısız olmak", en: "to fail" },
    erhalten: { ru: "получать", uk: "одержувати", ar: "يتلقى", sy: "بيستلم", ku: "وەرگرتن", tr: "almak", en: "to receive" },
    empfinden: { ru: "чувствовать", uk: "відчувати", ar: "يشعر", sy: "بيحس", ku: "هەستکردن", tr: "hissetmek", en: "to feel" },
    bestehen: { ru: "выдерживать", uk: "витримувати", ar: "يصمد", sy: "بينجح", ku: "بەرگەگرتن", tr: "geçmek (sınavı)", en: "to pass (an exam)" },
    erfahren: { ru: "узнавать", uk: "дізнаватися", ar: "يعرف", sy: "بيعرف", ku: "زانین", tr: "öğrenmek, haber almak", en: "to find out" },
    vergessen: { ru: "забывать", uk: "забувати", ar: "ينسى", sy: "بينسى", ku: "لەبیرکردن", tr: "unutmak", en: "to forget" },
    versprechen: { ru: "обещать", uk: "обіцяти", ar: "يعد", sy: "بوعد", ku: "بەڵێندان", tr: "söz vermek", en: "to promise" },
    widersprechen: { ru: "возражать", uk: "заперечувати", ar: "يعارض", sy: "بيعترض", ku: "دژایەتیکردن", tr: "karşı çıkmak", en: "to contradict" },
    entsprechen: { ru: "соответствовать", uk: "відповідати", ar: "يطابق", sy: "بيطابق", ku: "گونجان", tr: "uygun olmak", en: "to correspond to" },
    unterbrechen: { ru: "прерывать", uk: "переривати", ar: "يقاطع", sy: "بيقاطع", ku: "پچڕاندن", tr: "yarıda kesmek", en: "to interrupt" },
    gefallen: { ru: "нравиться", uk: "подобатися", ar: "يعجب", sy: "بيعجبو", ku: "پەسەندبوون", tr: "hoşuna gitmek", en: "to please" },
    denken: { ru: "думать", uk: "думати", ar: "يفكر", sy: "بيفكّر", ku: "بیرکردنەوە", tr: "düşünmek", en: "to think" },
    kennen: { ru: "быть знакомым", uk: "бути знайомим", ar: "يعرف شخصًا", sy: "بيعرفو", ku: "ناسین", tr: "tanımak", en: "to know (a person, a place)" },
    bringen: { ru: "приносить", uk: "приносити", ar: "يجلب", sy: "بيجيب", ku: "هێنان", tr: "getirmek", en: "to bring" },
    nennen: { ru: "называть", uk: "називати", ar: "يسمّي", sy: "بيسمّي", ku: "ناولێنان", tr: "adlandırmak", en: "to name, to call" },
    brennen: { ru: "гореть", uk: "горіти", ar: "يحترق", sy: "بيحترق", ku: "سووتان", tr: "yanmak", en: "to burn" },
    rennen: { ru: "мчаться", uk: "мчати", ar: "يركض", sy: "بيركض", ku: "ڕاکردن", tr: "hızla koşmak", en: "to run, to race" },
    anrufen: { ru: "звонить", uk: "телефонувати", ar: "يتصل", sy: "بيتّصل", ku: "پەیوەندیکردن", tr: "telefon etmek", en: "to call, to phone" },
    aufstehen: { ru: "вставать", uk: "вставати", ar: "ينهض", sy: "بيقوم", ku: "هەستان", tr: "kalkmak", en: "to get up" },
    einkaufen: { ru: "закупаться", uk: "закуповуватися", ar: "يتسوق", sy: "بيتسوّق", ku: "بازاڕیکردن", tr: "alışveriş yapmak", en: "to go shopping" },
    mitkommen: { ru: "пойти вместе", uk: "піти разом", ar: "يأتي مع", sy: "بيجي معو", ku: "پێکەوەهاتن", tr: "birlikte gelmek", en: "to come along" },
    fernsehen: { ru: "смотреть телевизор", uk: "дивитися телевізор", ar: "يشاهد التلفاز", sy: "بيتفرّج", ku: "تەماشای تەلەفزیۆن", tr: "televizyon izlemek", en: "to watch television" },
    anfangen: { ru: "начинать", uk: "починати", ar: "يبدأ", sy: "بيبلّش", ku: "دەستپێکردن", tr: "başlamak", en: "to begin, to start" },
    einladen: { ru: "приглашать", uk: "запрошувати", ar: "يدعو", sy: "بيعزم", ku: "بانگهێشتکردن", tr: "davet etmek", en: "to invite" },
    aufhören: { ru: "прекращать", uk: "припиняти", ar: "يتوقف", sy: "بيوقّف", ku: "وەستان", tr: "bırakmak, sona ermek", en: "to stop" },
    vorbereiten: { ru: "готовить", uk: "готувати", ar: "يحضّر", sy: "بيجهّز", ku: "ئامادەکردن", tr: "hazırlamak", en: "to prepare" },
    anbieten: { ru: "предлагать", uk: "пропонувати", ar: "يعرض", sy: "بيعرض", ku: "پێشنیارکردن", tr: "teklif etmek", en: "to offer" },
    stattfinden: { ru: "состояться", uk: "відбуватися", ar: "يُقام", sy: "بيصير", ku: "ڕوودان", tr: "gerçekleşmek", en: "to take place" },
    aussehen: { ru: "выглядеть", uk: "виглядати", ar: "يبدو", sy: "شكلو", ku: "دەرکەوتن", tr: "görünmek", en: "to look (appear)" },
    teilnehmen: { ru: "участвовать", uk: "брати участь", ar: "يشارك", sy: "بيشارك", ku: "بەشداریکردن", tr: "katılmak", en: "to take part" },
    vorschlagen: { ru: "предлагать", uk: "пропонувати", ar: "يقترح", sy: "بيقترح", ku: "پێشنیارکردن", tr: "önermek", en: "to suggest" },
    umziehen: { ru: "переезжать", uk: "переїжджати", ar: "ينتقل", sy: "بينقل", ku: "گواستنەوە", tr: "taşınmak", en: "to move house" },
    abholen: { ru: "забирать", uk: "забирати", ar: "يأخذ", sy: "بياخد", ku: "هێنانەوە", tr: "gidip almak", en: "to pick up" },
    ankommen: { ru: "прибывать", uk: "прибувати", ar: "يصل", sy: "بيوصل", ku: "گەیشتن", tr: "varmak", en: "to arrive" },
    aufgeben: { ru: "сдаваться", uk: "здаватися", ar: "يستسلم", sy: "بيستسلم", ku: "وازهێنان", tr: "vazgeçmek", en: "to give up" },
    abschließen: { ru: "запирать", uk: "замикати", ar: "يقفل", sy: "بيسكّر", ku: "قفڵکردن", tr: "kilitlemek", en: "to lock; to complete" },
    nachdenken: { ru: "размышлять", uk: "обмірковувати", ar: "يتأمل", sy: "بيفكّر", ku: "بیرکردنەوە", tr: "düşünüp taşınmak", en: "to think, to reflect" },
    studieren: { ru: "учиться в вузе", uk: "навчатися у виші", ar: "يدرس في الجامعة", sy: "بيدرس بالجامعة", ku: "خوێندن لە زانکۆ", tr: "üniversitede okumak", en: "to study (at university)" },
    telefonieren: { ru: "звонить по телефону", uk: "телефонувати", ar: "يتصل هاتفيًا", sy: "بيتّصل", ku: "پەیوەندیکردن", tr: "telefonda konuşmak", en: "to talk on the phone" },
    reservieren: { ru: "бронировать", uk: "бронювати", ar: "يحجز", sy: "بيحجز", ku: "حجزکردن", tr: "yer ayırtmak", en: "to reserve" },
    diskutieren: { ru: "обсуждать", uk: "обговорювати", ar: "يناقش", sy: "بيناقش", ku: "گفتوگۆکردن", tr: "tartışmak", en: "to discuss" },
    reparieren: { ru: "чинить", uk: "ремонтувати", ar: "يصلح", sy: "بيصلّح", ku: "چاککردنەوە", tr: "tamir etmek", en: "to repair" },
    probieren: { ru: "пробовать", uk: "пробувати", ar: "يجرّب", sy: "بيجرّب", ku: "تاقیکردنەوە", tr: "denemek", en: "to try" },
    passieren: { ru: "случаться", uk: "траплятися", ar: "يحدث", sy: "بيصير", ku: "ڕوودان", tr: "olmak, başına gelmek", en: "to happen" },
    wandern: { ru: "ходить в поход", uk: "мандрувати", ar: "يتنزّه", sy: "بيتمشّى بالطبيعة", ku: "پیاسەکردن", tr: "doğa yürüyüşü yapmak", en: "to hike" },
    feiern: { ru: "праздновать", uk: "святкувати", ar: "يحتفل", sy: "بيحتفل", ku: "ئاهەنگگێڕان", tr: "kutlamak", en: "to celebrate" },
    schicken: { ru: "посылать", uk: "надсилати", ar: "يرسل", sy: "بيبعت", ku: "ناردن", tr: "göndermek", en: "to send" },
    dauern: { ru: "длиться", uk: "тривати", ar: "يدوم", sy: "بيطول", ku: "خایاندن", tr: "sürmek", en: "to last" },
    buchen: { ru: "бронировать", uk: "бронювати", ar: "يحجز", sy: "بيحجز", ku: "حجزکردن", tr: "rezervasyon yapmak", en: "to book" },
    erreichen: { ru: "достигать", uk: "досягати", ar: "يبلغ", sy: "بيوصل", ku: "گەیشتن", tr: "ulaşmak", en: "to reach" },
    gehören: { ru: "принадлежать", uk: "належати", ar: "يخص", sy: "إله", ku: "هی کەسێک بوون", tr: "ait olmak", en: "to belong" },
    erklären: { ru: "объяснять", uk: "пояснювати", ar: "يشرح", sy: "بيشرح", ku: "ڕوونکردنەوە", tr: "açıklamak", en: "to explain" },
    besuchen: { ru: "посещать", uk: "відвідувати", ar: "يزور", sy: "بيزور", ku: "سەردانکردن", tr: "ziyaret etmek", en: "to visit" },
    bezahlen: { ru: "платить", uk: "платити", ar: "يدفع", sy: "بيدفع", ku: "پارەدان", tr: "ödemek", en: "to pay" },
    bestellen: { ru: "заказывать", uk: "замовляти", ar: "يطلب", sy: "بيطلب", ku: "داواکردن", tr: "sipariş etmek", en: "to order" },
    singen: { ru: "петь", uk: "співати", ar: "يغني", sy: "بيغنّي", ku: "گۆرانیوتن", tr: "şarkı söylemek", en: "to sing" },
    springen: { ru: "прыгать", uk: "стрибати", ar: "يقفز", sy: "بيقفز", ku: "بازدان", tr: "atlamak, zıplamak", en: "to jump" },
    sinken: { ru: "опускаться", uk: "опускатися", ar: "يهبط", sy: "بينزل", ku: "نزمبوونەوە", tr: "batmak, düşmek", en: "to sink" },
    steigen: { ru: "подниматься", uk: "підніматися", ar: "يصعد", sy: "بيطلع", ku: "بەرزبوونەوە", tr: "yükselmek", en: "to climb, to rise" },
    reiten: { ru: "ехать верхом", uk: "їздити верхи", ar: "يركب", sy: "بيركب حصان", ku: "سواربوون", tr: "ata binmek", en: "to ride (a horse)" },
    streiten: { ru: "спорить", uk: "сперечатися", ar: "يتشاجر", sy: "بيتخانق", ku: "شەڕکردن", tr: "kavga etmek", en: "to argue" },
    scheinen: { ru: "светить", uk: "світити", ar: "يشرق", sy: "بيضوي", ku: "درەوشانەوە", tr: "parlamak, görünmek", en: "to shine; to seem" },
    schreien: { ru: "кричать", uk: "кричати", ar: "يصرخ", sy: "بيصرخ", ku: "هاوارکردن", tr: "bağırmak", en: "to shout" },
    greifen: { ru: "хватать", uk: "хапати", ar: "يمسك", sy: "بيمسك", ku: "گرتن", tr: "yakalamak, kavramak", en: "to grab" },
    treiben: {
      ru: ["гнать", "заниматься (чем-либо)", "доводить (до чего-либо)", "приводить в движение", "нести течением"],
      uk: ["гнати", "займатися (чимось)", "доводити (до чогось)", "приводити в рух", "нести течією"],
      ar: ["يدفع", "يمارس", "يوصل إلى", "يحرّك", "يجرفه التيار"],
      sy: ["بيدفش", "بيمارس", "بيوصّل لـ", "بيحرّك", "بيجرّفو التيار"],
      ku: ["ڕاونان", "خەریکبوون", "گەیاندن", "جووڵاندن", "بردنی ڕەوت"],
      tr: ["sürmek, kovalamak", "yapmak (spor vb.)", "sürüklemek (bir duruma)", "çalıştırmak (makineyi)", "akıntıyla sürüklenmek"]
    },
    pfeifen: { ru: "свистеть", uk: "свистіти", ar: "يصفر", sy: "بيصفّر", ku: "فیکەکردن", tr: "ıslık çalmak", en: "to whistle" },
    beißen: { ru: "кусать", uk: "кусати", ar: "يعض", sy: "بيعَض", ku: "گازگرتن", tr: "ısırmak", en: "to bite" },
    reißen: { ru: "рвать", uk: "рвати", ar: "يمزق", sy: "بيمزّق", ku: "دڕاندن", tr: "yırtmak", en: "to tear" },
    fließen: { ru: "течь", uk: "текти", ar: "يجري", sy: "بيجري", ku: "ڕۆشتن", tr: "akmak", en: "to flow" },
    schießen: { ru: "стрелять", uk: "стріляти", ar: "يطلق", sy: "بيضرب نار", ku: "تەقەکردن", tr: "ateş etmek", en: "to shoot" },
    riechen: { ru: "пахнуть", uk: "пахнути", ar: "يشم", sy: "بيشم", ku: "بۆنکردن", tr: "kokmak, koklamak", en: "to smell" },
    kriechen: { ru: "ползти", uk: "повзти", ar: "يزحف", sy: "بيدبّ", ku: "خزان", tr: "sürünmek", en: "to crawl" },
    gleiten: { ru: "скользить", uk: "ковзати", ar: "ينزلق", sy: "بيتزحلق", ku: "خلیسکانی", tr: "kaymak", en: "to glide" },
    heben: { ru: "поднимать", uk: "піднімати", ar: "يرفع", sy: "بيرفع", ku: "هەڵگرتن", tr: "kaldırmak", en: "to lift" },
    binden: { ru: "связывать", uk: "зв’язувати", ar: "يربط", sy: "بيربط", ku: "بەستن", tr: "bağlamak", en: "to tie" },
    zwingen: { ru: "принуждать", uk: "змушувати", ar: "يجبر", sy: "بيجبر", ku: "ناچارکردن", tr: "zorlamak", en: "to force" },
    dringen: { ru: "проникать", uk: "проникати", ar: "ينفذ", sy: "بيدخل", ku: "تێپەڕبوون", tr: "içine işlemek", en: "to penetrate" },
    klingen: { ru: "звучать", uk: "звучати", ar: "يرنّ", sy: "بيرنّ", ku: "دەنگدان", tr: "kulağa gelmek, çınlamak", en: "to sound" },
    spinnen: { ru: "прясть", uk: "прясти", ar: "يغزل", sy: "بيغزل", ku: "ڕستن", tr: "iplik eğirmek", en: "to spin" },
    backen: { ru: "печь", uk: "пекти", ar: "يخبز", sy: "بيخبز", ku: "نان برژاندن", tr: "fırında pişirmek", en: "to bake" },
    braten: { ru: "жарить", uk: "смажити", ar: "يقلي", sy: "بيقلي", ku: "برژاندن", tr: "kızartmak", en: "to fry" },
    blasen: { ru: "дуть", uk: "дути", ar: "ينفخ", sy: "بينفخ", ku: "فووتکردن", tr: "üflemek", en: "to blow" },
    fangen: { ru: "ловить", uk: "ловити", ar: "يمسك", sy: "بيمسك", ku: "گرتن", tr: "yakalamak", en: "to catch" },
    wachsen: { ru: "расти", uk: "рости", ar: "ينمو", sy: "بيكبر", ku: "گەشەکردن", tr: "büyümek", en: "to grow" },
    schlagen: { ru: "бить", uk: "бити", ar: "يضرب", sy: "بيضرب", ku: "لێدان", tr: "vurmak", en: "to hit" },
    graben: { ru: "копать", uk: "копати", ar: "يحفر", sy: "بيحفر", ku: "هەڵکەندن", tr: "kazmak", en: "to dig" },
    laden: { ru: "грузить", uk: "вантажити", ar: "يحمّل", sy: "بيحمّل", ku: "بارکردن", tr: "yüklemek", en: "to load" },
    hängen: { ru: "висеть", uk: "висіти", ar: "يعلق", sy: "بيتعلّق", ku: "هەڵواسین", tr: "asılı olmak", en: "to hang" },
    messen: { ru: "мерить", uk: "міряти", ar: "يقيس", sy: "بيقيس", ku: "پێوان", tr: "ölçmek", en: "to measure" },
    fressen: { ru: "жрать", uk: "жерти", ar: "يلتهم", sy: "بياكل (حيوان)", ku: "خواردنی ئاژەڵ", tr: "yemek (hayvan)", en: "to eat (animals)" },
    treten: { ru: "наступать", uk: "наступати", ar: "يخطو", sy: "بيدوس", ku: "پێنان", tr: "basmak", en: "to step, to kick" },
    stechen: { ru: "колоть", uk: "колоти", ar: "يلسع", sy: "بيقرص", ku: "دەرمەکردن", tr: "batmak, sokmak", en: "to sting, to prick" },
    werben: { ru: "рекламировать", uk: "рекламувати", ar: "يروّج", sy: "بيروّج", ku: "ڕیکلامکردن", tr: "reklam yapmak", en: "to advertise" },
    verderben: { ru: "портить", uk: "псувати", ar: "يفسد", sy: "بيخرّب", ku: "تێکدان", tr: "bozmak", en: "to spoil" },
    erschrecken: { ru: "пугаться", uk: "лякатися", ar: "يفزع", sy: "بينخاف", ku: "ترسان", tr: "korkmak, irkilmek", en: "to get a fright" },
    befehlen: { ru: "приказывать", uk: "наказувати", ar: "يأمر", sy: "بيأمر", ku: "فەرماندان", tr: "emretmek", en: "to order, to command" },
    schmelzen: { ru: "таять", uk: "танути", ar: "يذوب", sy: "بيدوب", ku: "توانەوە", tr: "erimek", en: "to melt" },
    schwellen: { ru: "опухать", uk: "пухнути", ar: "يتورم", sy: "بيتورّم", ku: "ئاوسان", tr: "şişmek", en: "to swell" },
    bergen: { ru: "спасать", uk: "рятувати", ar: "ينقذ", sy: "بينقّذ", ku: "ڕزگارکردن", tr: "kurtarmak", en: "to rescue, to recover" },
    senden: { ru: "посылать", uk: "надсилати", ar: "يرسل", sy: "بيبعت", ku: "ناردن", tr: "göndermek", en: "to send" },
    wenden: { ru: "поворачивать", uk: "повертати", ar: "يدير", sy: "بيلوّي", ku: "وەرگەڕان", tr: "çevirmek", en: "to turn" },
    "sich waschen": { ru: "мыться · умываться", uk: "митися · умиватися", ar: "يغتسل", sy: "بيغتسل", ku: "خۆشوشتن", tr: "yıkanmak", en: "to wash (yourself)" },
    "sich duschen": { ru: "принимать душ", uk: "приймати душ", ar: "يستحم", sy: "بيستحم", ku: "خۆشوشتن بە دوش", tr: "duş almak", en: "to have a shower" },
    "sich setzen": { ru: "садиться", uk: "сідати", ar: "يجلس", sy: "بيقعد", ku: "دانیشتن", tr: "oturmak", en: "to sit down" },
    "sich freuen": { ru: "радоваться", uk: "радіти", ar: "يفرح", sy: "بيفرح", ku: "دڵخۆشبوون", tr: "sevinmek", en: "to be glad" },
    "sich anziehen": { ru: "одеваться", uk: "одягатися", ar: "يرتدي", sy: "بيلبس", ku: "جل بەرکردن", tr: "giyinmek", en: "to get dressed" },
    "sich ausziehen": { ru: "раздеваться", uk: "роздягатися", ar: "يخلع ملابسه", sy: "بيقلّع", ku: "جل داکەندن", tr: "soyunmak", en: "to get undressed" },
    "sich fühlen": { ru: "чувствовать себя", uk: "почуватися", ar: "يشعر", sy: "بيحس حالو", ku: "هەستکردن بە خۆی", tr: "kendini hissetmek", en: "to feel" },
    "sich treffen": { ru: "встречаться", uk: "зустрічатися", ar: "يلتقي", sy: "بيلتقي", ku: "یەکتر بینین", tr: "buluşmak", en: "to meet" },
    "sich beeilen": { ru: "торопиться", uk: "поспішати", ar: "يستعجل", sy: "بيستعجل", ku: "پەلەکردن", tr: "acele etmek", en: "to hurry" },
    "sich vorstellen": { ru: "представляться", uk: "відрекомендовуватися", ar: "يعرّف بنفسه", sy: "بيقدّم حالو", ku: "خۆناساندن", tr: "kendini tanıtmak", en: "to introduce yourself" },
    "sich erinnern": { ru: "вспоминать · помнить", uk: "згадувати · пам’ятати", ar: "يتذكّر", sy: "بيتذكّر", ku: "بیرهاتنەوە", tr: "hatırlamak", en: "to remember" },
    "sich entschuldigen": { ru: "извиняться", uk: "вибачатися", ar: "يعتذر", sy: "بيعتذر", ku: "داوای لێبوردن", tr: "özür dilemek", en: "to apologise" },
    "sich anmelden": { ru: "записываться · регистрироваться", uk: "записуватися · реєструватися", ar: "يسجّل", sy: "بيسجّل", ku: "خۆتۆمارکردن", tr: "kaydolmak", en: "to register, to sign up" },
    "sich kümmern": { ru: "заботиться", uk: "піклуватися", ar: "يهتم", sy: "بيهتم", ku: "گرنگیدان", tr: "ilgilenmek", en: "to take care" },
    "sich wünschen": { ru: "желать себе", uk: "бажати собі", ar: "يتمنى", sy: "بيتمنى", ku: "ئارەزووکردن", tr: "dilemek", en: "to wish for" },
    "sich ansehen": { ru: "смотреть · осматривать", uk: "дивитися · оглядати", ar: "يشاهد", sy: "بيتفرّج", ku: "سەیرکردن", tr: "bakmak, izlemek", en: "to look at" },
    "sich wehtun": { ru: "ушибиться", uk: "забитися · поранитися", ar: "يؤذي نفسه", sy: "بيأذي حالو", ku: "برینداربوونی خۆی", tr: "bir yerini incitmek", en: "to hurt yourself" },
    "sich interessieren": { ru: "интересоваться", uk: "цікавитися", ar: "يهتم", sy: "بيهتم", ku: "ئارەزوومەندبوون", tr: "ilgi duymak", en: "to be interested" },
    "sich konzentrieren": { ru: "сосредоточиваться", uk: "зосереджуватися", ar: "يركّز", sy: "بيركّز", ku: "چڕبوونەوە", tr: "konsantre olmak", en: "to concentrate" },
    "sich unterhalten": { ru: "общаться · разговаривать", uk: "спілкуватися", ar: "يتحدث", sy: "بيحكي", ku: "گفتوگۆکردن", tr: "sohbet etmek", en: "to chat, to talk" },
    "sich entscheiden": { ru: "решаться", uk: "наважуватися · вирішувати", ar: "يقرّر", sy: "بيقرّر", ku: "بڕیاردان", tr: "karar vermek", en: "to decide" },
    "sich vorbereiten": { ru: "готовиться", uk: "готуватися", ar: "يستعد", sy: "بيجهّز حالو", ku: "ئامادەبوون", tr: "hazırlanmak", en: "to prepare" },
    "sich umziehen": { ru: "переодеваться", uk: "перевдягатися", ar: "يبدّل ملابسه", sy: "بيغيّر تيابو", ku: "جل گۆڕین", tr: "üstünü değiştirmek", en: "to get changed" },
    "sich erholen": { ru: "отдыхать · приходить в себя", uk: "відпочивати · одужувати", ar: "يستريح", sy: "بيرتاح", ku: "پشوودان", tr: "dinlenmek, kendine gelmek", en: "to rest, to recover" },
    "sich erkälten": { ru: "простудиться", uk: "застудитися", ar: "يصاب بالبرد", sy: "بيتبرّد", ku: "سەرماخواردن", tr: "üşütmek", en: "to catch a cold" },
    "sich bewerben": { ru: "подавать заявление", uk: "подавати заяву", ar: "يتقدّم", sy: "بيقدّم", ku: "داواکاریکردن", tr: "başvurmak", en: "to apply" },
    "sich beschweren": { ru: "жаловаться", uk: "скаржитися", ar: "يشتكي", sy: "بيشتكي", ku: "گلەیی", tr: "şikâyet etmek", en: "to complain" },
    "sich schämen": { ru: "стыдиться", uk: "соромитися", ar: "يخجل", sy: "بيستحي", ku: "شەرمکردن", tr: "utanmak", en: "to be ashamed" },
    "sich irren": { ru: "ошибаться", uk: "помилятися", ar: "يخطئ", sy: "بيغلط", ku: "هەڵەکردن", tr: "yanılmak", en: "to be mistaken" },
    "sich befinden": { ru: "находиться", uk: "перебувати", ar: "يوجد", sy: "بيكون بمكان", ku: "بوون لە شوێن", tr: "bulunmak", en: "to be located" },
    "sich gewöhnen": { ru: "привыкать", uk: "звикати", ar: "يعتاد", sy: "بيتعوّد", ku: "ڕاهاتن", tr: "alışmak", en: "to get used to" },
    "sich merken": { ru: "запоминать", uk: "запам’ятовувати", ar: "يحفظ", sy: "بيحفظ", ku: "لەبەرکردن", tr: "aklında tutmak", en: "to remember, to memorise" },
    "sich überlegen": { ru: "обдумывать", uk: "обмірковувати", ar: "يفكّر", sy: "بيفكّر", ku: "بیرکردنەوە", tr: "düşünüp taşınmak", en: "to think over" }
  };

  function meaning(inf, lang) {
    var row = MEAN[inf];
    if (!row || lang === "de") return "";
    var value = row[lang] || row.ru || "";
    if (Array.isArray(value)) return value.filter(Boolean).join(" · ");
    return value;
  }

  function formTokens(v) {
    var c = conjugate(v);
    var seen = {};
    var list = [];
    var skip = { ich: 1, du: 1, er: 1, es: 1, sie: 1, wir: 1, ihr: 1 };
    function add(w) {
      w = String(w || "").toLowerCase().replace(/[^a-zäöüß]/g, "");
      if (w.length < 2 || skip[w] || seen[w]) return;
      seen[w] = 1;
      list.push(w);
    }
    add(v.inf);
    if (v.refl) add(verbInf(v));
    (c.pres || []).forEach(add);
    (c.praet || []).forEach(add);
    (c.imp || []).forEach(function (f) { String(f).split(/\s+/).forEach(add); });
    if (v.k2) (c.k2 || []).forEach(function (f) { String(f).split(/\s+/).forEach(add); });
    (c.perf || []).forEach(function (f) {
      var parts = String(f).trim().split(/\s+/);
      if (parts.length) add(parts[parts.length - 1]);
    });
    return list;
  }

  function matches(v, raw) {
    var query = String(raw || "").trim().toLowerCase();
    if (!query) return false;
    var gloss = [meaning(v.inf, "ru"), meaning(v.inf, "uk"), meaning(v.inf, "ar"), meaning(v.inf, "sy"), meaning(v.inf, "ku"), meaning(v.inf, "tr"), meaning(v.inf, "en"), examples(v).join(" ")].join(" ");
    var blob = (v.inf + " " + gloss).toLowerCase();
    if (/\s/.test(query) || !/^[a-zäöüß]+$/.test(query)) return blob.indexOf(query) >= 0;
    if (query.length < 2) return false;
    var forms = formTokens(v);
    var i;
    for (i = 0; i < forms.length; i++) {
      var same = forms[i] === query;
      var head = forms[i].indexOf(query) === 0;
      if (forms[i] === v.inf) {
        if (head) return true;
      } else if (same || (query.length >= 3 && head)) return true;
    }
    var words = gloss.toLowerCase().split(/[^a-zäöüßçğış]+/);
    for (i = 0; i < words.length; i++) {
      if (words[i] && words[i].indexOf(query) === 0) return true;
    }
    return query.length >= 6 && blob.replace(/\s+/g, "").indexOf(query) >= 0;
  }

  function examples(v) {
    if (EX[v.inf]) return EX[v.inf];
    var mid = MID[v.inf] || "";
    var c = conjugate(v);
    var last = v.sch === 7 ? presLine("Ich", c.k2[0], v.sep, mid) : order(c.imp[0], v.sep, mid);
    return [
      presLine("Ich", c.pres[0], v.sep, mid),
      ask(c.pres[1], "du", v.sep, mid),
      perfect("Sie", c.perf[2], mid),
      presLine("Wir", c.praet[3], v.sep, mid),
      last
    ];
  }

  var SEIN_BASE = { reisen: 1, wandern: 1, passieren: 1 };

  function canStandAlone(rest) {
    if (!/(?:eln|ern|en)$/.test(rest) || rest.length < 5 || !/[aeiouäöü]/.test(rest)) return false;
    var onset = rest.match(/^[^aeiouäöü]*/)[0];
    if (onset.length <= 1) return true;
    return /^(?:schw|schl|schm|schn|schr|sch|spr|str|spl|ch|st|sp|qu|pf|kn|gn|gl|gr|kl|kr|pl|pr|bl|br|fl|fr|dr|tr|zw|ph|th)$/.test(onset);
  }

  function parseInf(inf) {
    var SEP = ["zurück", "zusammen", "voraus", "vorbei", "vorher", "entgegen", "gegenüber", "entlang", "statt", "fern", "teil", "fort", "los", "hin", "her", "weg", "ein", "aus", "auf", "bei", "mit", "nach", "vor", "dar", "empor", "heim", "hoch", "fest", "fehl", "ab", "an", "zu"];
    var INSEP = ["wieder", "hinter", "unter", "durch", "über", "miss", "emp", "ent", "ver", "zer", "um", "be", "er", "ge"];
    var sep = "";
    var base = inf;
    var i;
    for (i = 0; i < SEP.length; i++) {
      var p = SEP[i];
      if (inf.indexOf(p) === 0 && inf.length >= p.length + 5) {
        var rest = inf.slice(p.length);
        if (canStandAlone(rest)) {
          sep = p;
          base = rest;
          break;
        }
      }
    }
    var noGe = base.endsWith("ieren");
    if (!sep) {
      for (i = 0; i < INSEP.length; i++) {
        var q = INSEP[i];
        if (inf.indexOf(q) === 0 && inf.length >= q.length + 5) {
          var rest2 = inf.slice(q.length);
          if (/(?:eln|ern|en)$/.test(rest2) && rest2.length >= 4) {
            noGe = true;
            break;
          }
        }
      }
    }
    return { sep: sep, noGe: noGe, base: base };
  }

  function weakStem(base) {
    if (base.endsWith("eln") || base.endsWith("ern")) return base.slice(0, -1);
    if (base.endsWith("en")) return base.slice(0, -2);
    if (base.endsWith("n")) return base.slice(0, -1);
    return base;
  }

  function stripInsep(base) {
    if (base.endsWith("ieren")) return base;
    var prefs = ["wieder", "hinter", "unter", "durch", "über", "miss", "emp", "ent", "ver", "zer", "um", "be", "er", "ge"];
    for (var i = 0; i < prefs.length; i++) {
      var q = prefs[i];
      if (base.indexOf(q) !== 0 || base.length < q.length + 5) continue;
      var rest = base.slice(q.length);
      if (!/(?:eln|ern|en)$/.test(rest) || rest.length < 4 || !/[aeiouäöü]/.test(rest)) continue;
      var known = null;
      verbs.some(function (v) { if (v.inf === rest) { known = v; return true; } });
      if (known && known.kl !== "w") continue;
      return rest;
    }
    return base;
  }

  function infinitiveFromRoot(root) {
    if (!/^[a-zäöüß]{2,}$/.test(root) || !/[aeiouäöü]/.test(root)) return "";
    if (/(?:eln|ern|en)$/.test(root) && root.length >= 5) return root;
    if (/(?:ei|ai|au|eu|äu)(?:el|er)$/.test(root)) return root + "n";
    if (/ier$/.test(root)) return root + "en";
    if (/[^aeiouäöü](?:el|er)$/.test(root)) return root + "n";
    return root + "en";
  }

  function regular(inf) {
    inf = String(inf || "").trim().toLowerCase();
    if (!/^[a-zäöüß]+(?:eln|ern|en)$/.test(inf) || inf.length < 5) return null;
    if (!/[aeiouäöü]/.test(inf)) return null;
    var known = null;
    verbs.some(function (v) {
      if (v.inf === inf) { known = v; return true; }
    });
    if (known) return known;
    var parsed = parseInf(inf);
    var w = weakParadigm(parsed.base, { noGe: parsed.noGe, sep: parsed.sep });
    var v = V(inf, "x", "w", w.sch, parsed.sep ? "s" : (parsed.noGe && !parsed.base.endsWith("ieren") ? "i" : ""), parsed.sep, SEIN_BASE[parsed.base] ? "sein" : "haben", w.part);
    v.gen = true;
    v.eWhy = w.eWhy;
    return v;
  }

  verbs.forEach(function (v) {
    if (v.kl !== "w" || v.pres || v.p23 || v.praet) return;
    var base = baseOf(v);
    var built = weakParadigm(base, { noGe: v.kind === "i" || base.endsWith("ieren"), sep: v.sep });
    v.sch = built.sch;
    v.eWhy = built.eWhy;
  });

  var aliasMap = {};
  var realStems = {};

  function remember(alias, v, real) {
    if (!alias || alias.length < 2 || !/[aeiouäöü]/.test(alias)) return;
    var bucket = aliasMap[alias] || (aliasMap[alias] = []);
    if (bucket.indexOf(v) < 0) bucket.push(v);
    if (!real) return;
    var rs = realStems[v.inf] || (realStems[v.inf] = []);
    if (rs.indexOf(alias) < 0) rs.push(alias);
  }

  verbs.forEach(function (v) {
    if (v.kl !== "w") return;
    var base = baseOf(v);
    var stripped = stripInsep(base);
    function note(b) {
      var stem = weakStem(b);
      remember(stem, v, true);
      if (b.endsWith("eln")) remember(stem.slice(0, -2) + "l", v, false);
    }
    note(verbInf(v));
    note(base);
    if (stripped !== base) note(stripped);
  });

  function family(q) {
    q = String(q || "").trim().toLowerCase();
    var hits = {};
    var list = [];
    var stems = {};
    function add(v) {
      if (!v || hits[v.inf]) return;
      hits[v.inf] = 1;
      list.push(v);
    }
    function absorb(v) {
      if (!v || hits[v.inf]) return;
      add(v);
      (realStems[v.inf] || []).forEach(function (s) {
        stems[s] = 1;
        (aliasMap[s] || []).forEach(absorb);
      });
    }
    (aliasMap[q] || []).forEach(absorb);
    verbs.some(function (v) {
      if (v.inf !== q || v.kl !== "w") return false;
      absorb(v);
      return true;
    });
    var inf;
    for (inf in realStems) {
      if (realStems[inf].indexOf(q) >= 0) stems[q] = 1;
    }
    Object.keys(stems).forEach(function (s) {
      var built = infinitiveFromRoot(s);
      if (!built || built === s) return;
      var v = regular(built);
      if (v && v.gen) add(v);
    });
    return list;
  }

  function fromRoot(root) {
    root = String(root || "").trim().toLowerCase();
    if (/[^aeiouäöü]{2,}l$/.test(root)) return null;
    if (verbs.some(function (v) { return v.inf.length > root.length && v.inf.indexOf(root) === 0; })) return null;
    var inf = infinitiveFromRoot(root);
    if (!inf || inf === root) return null;
    var v = regular(inf);
    return v && v.gen ? v : null;
  }

  function vesc(s) {
    return String(s).replace(/[&<>"]/g, function (ch) {
      return ch === "&" ? "&amp;" : ch === "<" ? "&lt;" : ch === ">" ? "&gt;" : "&quot;";
    });
  }
  // Подсветка: окончание — .pat, смена гласной — .pat2, как в опорных таблицах.
  var VOW = /^[aeiouäöüy]+/i;
  function vstem(v) {
    var w = v.inf.replace(/^sich /, "");
    if (v.sep && w.indexOf(v.sep) === 0) w = w.slice(v.sep.length);
    return w.replace(/e?n$/, "");
  }
  function vdiff(a, b) {
    var p = 0;
    while (p < a.length && p < b.length && a.charAt(p) === b.charAt(p)) p++;
    if (p >= a.length || p >= b.length) return null;
    if (p === 0 && !(VOW.test(a.charAt(0)) && VOW.test(b.charAt(0)))) return null;
    var m = a.slice(p).match(VOW);
    return m ? { at: p, len: m[0].length } : null;
  }
  function paint(word, end, diff) {
    var body = end ? word.slice(0, word.length - end.length) : word;
    var h = diff && diff.at + diff.len <= body.length
      ? vesc(body.slice(0, diff.at)) + "<span class=\"pat2\">" + vesc(body.substr(diff.at, diff.len)) + "</span>" + vesc(body.slice(diff.at + diff.len))
      : vesc(body);
    return h + (end ? "<span class=\"pat\">" + vesc(end) + "</span>" : "");
  }
  function pick(word, list) {
    for (var k = 0; k < list.length; k++) {
      var e = list[k];
      if (word.length > e.length + 1 && word.slice(-e.length) === e) return e;
    }
    return "";
  }
  function presEnd(v, word, i) {
    var st = vstem(v);
    if (i === 0) return pick(word, ["e"]);
    if (i === 1) return pick(word, /[sßzx]$/.test(st) ? ["t"] : ["est", "st"]);
    if (i === 2 || i === 4) return pick(word, ["et", "t"]);
    return pick(word, ["en", "n"]);
  }
  function rest(parts, from) {
    return parts.length > from ? " " + vesc(parts.slice(from).join(" ")) : "";
  }
  function markCell(v, c, key, i, text) {
    if (!text || text === "—") return vesc(text);
    var parts = text.split(" ");
    var w = parts[0];
    var st = vstem(v);
    if (key === "pres") {
      var e = presEnd(v, w, i);
      var d = i === 1 || i === 2 ? vdiff(w.slice(0, w.length - e.length), st) : null;
      return paint(w, e, d) + rest(parts, 1);
    }
    if (key === "praet" || (key === "k2" && !/^würd/.test(w))) {
      var base = c[key][0].split(" ")[0];
      var end = w.indexOf(base) === 0 ? w.slice(base.length) : "";
      var ref = key === "praet" ? st : c.praet[0].split(" ")[0];
      return paint(w, end, vdiff(base, ref)) + rest(parts, 1);
    }
    if (key === "k2") {
      var m = w.match(/^(w)(ü)(rd)(e|est|en|et)$/);
      return m ? "w<span class=\"pat2\">ü</span>rd<span class=\"pat\">" + m[4] + "</span>" + rest(parts, 1) : vesc(text);
    }
    if (key === "perf") {
      var p = parts[parts.length - 1], pre = "";
      if (v.sep && p.indexOf(v.sep) === 0) { pre = v.sep; p = p.slice(v.sep.length); }
      var ge = "";
      if (v.kind !== "i" && p.indexOf("ge") === 0 && (st.indexOf("ge") !== 0 || p.indexOf("gege") === 0)) { ge = "ge"; p = p.slice(2); }
      var pe = /t$/.test(p) ? "t" : /en$/.test(p) ? "en" : /n$/.test(p) ? "n" : "";
      var part = vesc(pre) + (ge ? "<span class=\"pat\">ge</span>" : "") + paint(p, pe, null);
      return vesc(parts.slice(0, -1).join(" ")) + " " + part;
    }
    if (key === "imp") {
      var out;
      if (i === 0) out = paint(w, /e$/.test(w) && !/e$/.test(st) && w.length > st.length ? "e" : "", vdiff(w, st));
      else if (i === 1) out = paint(w, pick(w, ["et", "t"]), null);
      else out = paint(w, pick(w, ["en", "n"]), null);
      return out + parts.slice(1).map(function (x) {
        return " " + (x === "Sie" ? "<span class=\"pat\">Sie</span>" : vesc(x));
      }).join("");
    }
    return vesc(text);
  }

  root.VERBEN = { list: verbs, conjugate: conjugate, examples: examples, regular: regular, meaning: meaning, matches: matches, family: family, fromRoot: fromRoot, mark: markCell };

  if (typeof module !== "undefined" && module.exports) module.exports = root.VERBEN;
})(typeof window !== "undefined" ? window : globalThis);
