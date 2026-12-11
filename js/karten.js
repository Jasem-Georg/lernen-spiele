window.KARTEN = [
  {
    id: "ks.der", kind: "table", title: "ks.der", page: "ks.h",
    href: "/lernen/integration/regeln/kasus.html#ks.der",
    near: ["ks.ein", "ks.kein", "ks.noun", "pr.per"],
    bits: [
      ["Nominativ der das die die", "ks.nom"],
      ["Genitiv des des der der", "ks.gen"],
      ["Dativ dem dem der den", "ks.dat"],
      ["Akkusativ den das die die", "ks.acc"]
    ]
  },
  {
    id: "ks.ein", kind: "table", title: "ks.ein", page: "ks.h",
    href: "/lernen/integration/regeln/kasus.html#ks.ein",
    near: ["ks.der", "ks.kein", "pr.pos"],
    keys: ["ks.ein.no"],
    bits: [
      ["Nominativ ein ein eine", "ks.nom"],
      ["Genitiv eines eines einer", "ks.gen"],
      ["Dativ einem einem einer", "ks.dat"],
      ["Akkusativ einen ein eine", "ks.acc"]
    ]
  },
  {
    id: "ks.kein", kind: "table", title: "ks.kein", page: "ks.h",
    href: "/lernen/integration/regeln/kasus.html#ks.kein",
    near: ["ks.ein", "ks.der", "pr.pos"],
    keys: ["ks.note"],
    bits: [
      ["Nominativ kein kein keine keine", "ks.nom"],
      ["Genitiv keines keines keiner keiner", "ks.gen"],
      ["Dativ keinem keinem keiner keinen", "ks.dat"],
      ["Akkusativ keinen kein keine keine", "ks.acc"]
    ]
  },
  {
    id: "ks.noun", kind: "rule", title: "ks.noun", page: "ks.h",
    href: "/lernen/integration/regeln/kasus.html#ks.noun",
    near: ["ks.der", "ks.ein"],
    keys: ["ks.noun.t"],
    bits: [
      ["Genitiv des Mannes des Kindes der Frau der Kinder", "ks.gen"],
      ["Dativ dem Mann dem Kind der Frau den Kindern", "ks.dat"]
    ]
  },
  {
    id: "pr.per", kind: "table", title: "pr.per", page: "pr.h",
    href: "/lernen/integration/regeln/pronomen.html#pr.per",
    near: ["ks.der", "pr.pos", "pr.other", "qw.h"],
    keys: ["pr.note"],
    bits: [
      ["Nominativ ich du er sie es wir ihr sie Sie", "ks.nom", "pn1", "pn2", "pn3m", "pn3f"],
      ["Genitiv meiner deiner seiner ihrer unser euer Ihrer", "ks.gen"],
      ["Dativ mir dir ihm ihr uns euch ihnen Ihnen", "ks.dat"],
      ["Akkusativ mich dich ihn sie es uns euch Sie", "ks.acc"]
    ]
  },
  {
    id: "pr.pos", kind: "table", title: "pr.pos", page: "pr.h",
    href: "/lernen/integration/regeln/pronomen.html#pr.pos",
    near: ["pr.per", "ks.ein", "ks.kein"],
    keys: ["pr.pos.t"],
    bits: [
      ["mein dein sein ihr unser euer Ihr", "pr.my", "pr.your", "pr.his", "pr.her", "pr.our", "pr.yours", "pr.their", "pr.yourf"]
    ]
  },
  {
    id: "pr.dem", kind: "table", title: "pr.dem", page: "pr.h",
    href: "/lernen/integration/regeln/pronomen.html#pr.dem",
    near: ["pr.dem.cases", "pr.per", "ks.der"],
    keys: ["pr.dem.t"],
    bits: [
      ["dieser dieses diese", "pr.this"],
      ["jener jenes jene", "pr.that"],
      ["solcher solches solche", "pr.such"],
      ["derselbe dasselbe dieselbe dieselben", "pr.same"],
      ["derjenige dasjenige diejenige diejenigen", "pr.one"]
    ]
  },
  {
    id: "pr.dem.cases", kind: "table", title: "pr.dem.cases", page: "pr.h",
    href: "/lernen/integration/regeln/pronomen.html#pr.dem.cases",
    near: ["pr.dem", "ks.der"],
    bits: [
      ["Nominativ dieser dieses diese diese", "ks.nom"],
      ["Genitiv dieses dieses dieser dieser", "ks.gen"],
      ["Dativ diesem diesem dieser diesen", "ks.dat"],
      ["Akkusativ diesen dieses diese diese", "ks.acc"]
    ]
  },
  {
    id: "pr.other", kind: "table", title: "pr.other", page: "pr.h",
    href: "/lernen/integration/regeln/pronomen.html#pr.other",
    near: ["pr.per", "pr.dem"],
    keys: ["pr.das.t", "pr.es.t"],
    bits: [
      ["das dies", "pr.das"],
      ["es Es regnet", "pr.es"],
      ["man sieht einen einem", "pr.man", "pr.man.a"]
    ]
  },
  {
    id: "qw.h", kind: "table", title: "qw.h", page: "qw.h",
    href: "/lernen/integration/regeln/fragen.html#qw.h",
    near: ["qw.not", "pr.per", "ks.der", "pp.place"],
    keys: ["qw.note", "qw.lead"],
    bits: [
      ["wer Wer ist das?", "qw.wer", "qe.wer"],
      ["wen Wen siehst du?", "qw.wen", "qe.wen"],
      ["wem Wem gehört das Buch?", "qw.wem", "qe.wem"],
      ["wessen Wessen Tasche ist das?", "qw.wessen", "qe.wessen"],
      ["was Was hast du gesagt?", "qw.was", "qe.was"],
      ["wo Wo ist das Badezimmer?", "qw.wo", "qe.wo"],
      ["wohin Wohin gehst du?", "qw.wohin", "qe.wohin"],
      ["woher Woher kommst du?", "qw.woher", "qe.woher"],
      ["wann Wann beginnt die Vorstellung?", "qw.wann", "qe.wann"],
      ["wie Wie geht es dir?", "qw.wie", "qe.wie"],
      ["warum Warum hast du das gemacht?", "qw.warum", "qe.warum"],
      ["wofür Wofür benutzt du das Messer?", "qw.wofuer", "qe.wofuer"],
      ["wozu Wozu brauchst du das Geld?", "qw.wozu", "qe.wozu"],
      ["welcher welche welches Welcher Tag ist heute?", "qw.welcher", "qe.welcher"],
      ["wie viel Wie viel kostet das?", "qw.viel", "qe.viel"],
      ["wie lange Wie lange dauert der Film?", "qw.lange", "qe.lange"],
      ["wie oft Wie oft gehst du ins Kino?", "qw.oft", "qe.oft"],
      ["inwiefern Inwiefern hat das dein Leben verändert?", "qw.inw", "qe.inw"],
      ["womit Womit öffnest du die Flasche?", "qw.womit", "qe.womit"],
      ["mit wem Mit wem gehst du ins Kino?", "qw.mitwem", "qe.mitwem"],
      ["durch wen Durch wen wurde der Unfall verursacht?", "qw.durch", "qe.durch"],
      ["auf wen Auf wen wartest du?", "qw.auf", "qe.auf"],
      ["gegen wen Gegen wen spielst du morgen?", "qw.gegen", "qe.gegen"],
      ["um wen Um wen handelt es sich?", "qw.um", "qe.um"]
    ]
  },
  {
    id: "qw.not", kind: "rule", title: "qw.not", page: "qw.h",
    href: "/lernen/integration/regeln/fragen.html#qw.not",
    near: ["qw.h"],
    bits: [["wenn Wenn ich Zeit habe, komme ich.", "qw.wenn", "qe.wenn"]]
  },
  {
    id: "pp.time", kind: "table", title: "pp.time", page: "pp.h",
    href: "/lernen/integration/regeln/praepositionen.html#pp.time",
    near: ["zt.days", "zt.parts", "zt.rel", "pp.dat"],
    bits: [
      ["am Montag am Vormittag", "pp.am", "pe.am"],
      ["in der Nacht", "pp.nacht", "pe.nacht"],
      ["um 8 Uhr um halb 10", "pp.um", "pe.um"],
      ["vor Viertel vor acht Vor der Arbeit Vor zehn Minuten", "pp.vor", "pe.vor"],
      ["nach zehn nach acht Nach der Arbeit", "pp.nach", "pe.nach"],
      ["seit einem Jahr seit 4 Jahren", "pp.seit", "pe.seit"],
      ["bis 22 Uhr", "pp.bis", "pe.bis"],
      ["von bis von 20 Uhr bis 22 Uhr", "pp.vonbis", "pe.vonbis"],
      ["ab Montag", "pp.ab", "pe.ab"],
      ["gegen 8 Uhr", "pp.gegen", "pe.gegen"]
    ]
  },
  {
    id: "pp.place", kind: "table", title: "pp.place", page: "pp.h",
    href: "/lernen/integration/regeln/praepositionen.html#pp.place",
    near: ["pp.two", "pp.dat", "pp.acc", "qw.h"],
    keys: ["pp.note", "pp.place.t"],
    bits: [
      ["in Berlin Sehenswürdigkeiten", "pp.in", "pe.in"],
      ["bei beim Friseur", "pp.bei", "pe.bei"],
      ["nach Berlin", "pp.nachw", "pe.nachw"],
      ["zu zum Bahnhof", "pp.zu", "pe.zu"],
      ["aus Italien", "pp.aus", "pe.aus"],
      ["von der Arbeit", "pp.von", "pe.von"]
    ]
  },
  {
    id: "pp.dat", kind: "table", title: "pp.dat", page: "pp.h",
    href: "/lernen/integration/regeln/praepositionen.html#pp.dat",
    near: ["pp.acc", "pp.place", "ks.der", "pp.two"],
    bits: [
      ["aus dem Haus", "pe.haus"],
      ["bei meinen Eltern", "pe.eltern"],
      ["mit dem Bus", "pp.mit", "pe.bus"],
      ["nach dem Deutschkurs Arbeit suchen", "pe.kurs"],
      ["seit einem Jahr in Deutschland", "pe.jahr"],
      ["von der Haltestelle zu Fuß", "pe.halt"],
      ["zur Sprachschule", "pe.schule"],
      ["außer mir", "pp.ausser", "pe.ausser"]
    ]
  },
  {
    id: "pp.acc", kind: "table", title: "pp.acc", page: "pp.h",
    href: "/lernen/integration/regeln/praepositionen.html#pp.acc",
    near: ["pp.dat", "pp.two", "ks.der"],
    keys: ["pp.ohne"],
    bits: [
      ["für den Antrag einen Pass", "pp.fuer", "pe.fuer"],
      ["um den See wandern", "pp.umher", "pe.see"],
      ["durch den Tunnel", "pp.durch", "pe.tunnel"],
      ["ohne Zucker den Kaffee", "pp.ohne", "pe.ohne"],
      ["gegen den Wind", "pp.gegena", "pe.wind"]
    ]
  },
  {
    id: "pp.two", kind: "table", title: "pp.two", page: "pp.h",
    href: "/lernen/integration/regeln/praepositionen.html#pp.two",
    near: ["pp.place", "pp.dat", "pp.acc", "qw.h"],
    keys: ["pp.two.t", "pp.unt"],
    bits: [
      ["in der Bäckerei in die Bäckerei", "pp.in", "qw.wo", "qw.wohin"],
      ["an der Ampel an die Ampel", "pp.an"],
      ["auf dem Platz auf den Platz", "pp.auf"],
      ["unter dem Baum unter den Baum", "pp.unter"],
      ["über der Post über die Post", "pp.ueber"],
      ["vor dem Supermarkt vor den Supermarkt", "pp.vorn"],
      ["hinter dem Café hinter das Café", "pp.hinter"],
      ["neben dem Kino neben das Kino", "pp.neben"],
      ["zwischen den Bäumen zwischen die Bäume", "pp.zwischen"]
    ]
  },
  {
    id: "pp.con", kind: "table", title: "pp.con", page: "pp.h",
    href: "/lernen/integration/regeln/praepositionen.html#pp.con",
    near: ["pp.place", "pp.dat"],
    bits: [
      ["an dem = am"],
      ["in dem = im"],
      ["bei dem = beim"],
      ["zu dem = zum"],
      ["von dem = vom"],
      ["zu der = zur"],
      ["an das = ans"],
      ["in das = ins"],
      ["auf das = aufs"]
    ]
  },
  {
    id: "zt.days", kind: "table", title: "zt.days", page: "zt.h",
    href: "/lernen/integration/regeln/zeit.html#zt.days",
    near: ["zt.rel", "zt.parts", "pp.time"],
    keys: ["zt.note"],
    bits: [
      ["Montag Mo", "zt.mo"],
      ["Dienstag Di", "zt.di"],
      ["Mittwoch Mi", "zt.mi"],
      ["Donnerstag Do", "zt.do"],
      ["Freitag Fr", "zt.fr"],
      ["Samstag Sonnabend Sa", "zt.sa"],
      ["Sonntag So", "zt.so"]
    ]
  },
  {
    id: "zt.rel", kind: "table", title: "zt.rel", page: "zt.h",
    href: "/lernen/integration/regeln/zeit.html#zt.rel",
    near: ["zt.days", "zt.parts", "zt.freq"],
    bits: [
      ["vorgestern", "zt.vorgestern"],
      ["gestern", "zt.gestern"],
      ["heute", "zt.heute"],
      ["morgen", "zt.morgen"],
      ["übermorgen", "zt.ueber"],
      ["jetzt", "zt.jetzt"],
      ["dann", "zt.dann"],
      ["sofort direkt", "zt.sofort"],
      ["bald", "zt.bald"],
      ["früher", "zt.frueher"],
      ["später", "zt.spaeter"],
      ["letzte Woche", "zt.lw"],
      ["letzten Monat", "zt.lm"],
      ["letztes Jahr", "zt.lj"],
      ["diese Woche", "zt.dw"],
      ["diesen Monat", "zt.dm"],
      ["dieses Jahr", "zt.dj"],
      ["nächste Woche", "zt.nw"],
      ["nächsten Monat", "zt.nm"],
      ["nächstes Jahr", "zt.nj"]
    ]
  },
  {
    id: "zt.parts", kind: "table", title: "zt.parts", page: "zt.h",
    href: "/lernen/integration/regeln/zeit.html#zt.parts",
    near: ["zt.days", "zt.rel", "pp.time"],
    keys: ["zt.morgen.t"],
    bits: [
      ["der Morgen", "zt.pmo"],
      ["der Vormittag", "zt.vorm"],
      ["der Mittag", "zt.mittag"],
      ["der Nachmittag", "zt.nachm"],
      ["der Abend", "zt.abend"],
      ["die Nacht", "zt.nacht"]
    ]
  },
  {
    id: "zt.freq", kind: "table", title: "zt.freq", page: "zt.h",
    href: "/lernen/integration/regeln/zeit.html#zt.freq",
    near: ["zt.rel", "qw.h"],
    bits: [
      ["immer", "zt.immer"],
      ["fast immer nahezu immer", "zt.fastimmer"],
      ["meistens", "zt.meistens"],
      ["sehr oft", "zt.sehroft"],
      ["oft häufig recht oft", "zt.oft"],
      ["manchmal", "zt.manchmal"],
      ["gelegentlich ab und zu", "zt.geleg"],
      ["selten", "zt.selten"],
      ["fast nie", "zt.fastnie"],
      ["nie niemals", "zt.nie"]
    ]
  },
  {
    id: "vb.sheet.pres", kind: "table", title: "vb.sheet.pres", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/tafeln.html#vb.sheet.pres",
    near: ["sch1", "sch4", "sch5", "sch6", "vb.reg"],
    keys: ["vb.sheet.pres.t"],
    bits: [
      ["ich lerne arbeite heiße ändere gebe lese fahre stoße laufe"],
      ["du lernst arbeitest heißt änderst gibst liest fährst stößt läufst"],
      ["er sie es lernt arbeitet heißt ändert gibt liest fährt stößt läuft"],
      ["wir lernen arbeiten heißen ändern geben lesen fahren stoßen laufen"],
      ["ihr lernt arbeitet heißt ändert gebt lest fahrt stoßt lauft"],
      ["sie Sie lernen arbeiten heißen ändern geben lesen fahren stoßen laufen"]
    ]
  },
  {
    id: "vb.sein", kind: "table", titleText: "sein", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/tafeln.html#vb.sein",
    near: ["sch8", "vb.haben", "pf.h2"],
    gloss: ["vb.sein"],
    bits: [
      ["sein war gewesen"],
      ["ich bin war bin gewesen werde sein"],
      ["du bist warst bist gewesen wirst sein Sei"],
      ["er ist war ist gewesen wird sein"],
      ["wir sind waren sind gewesen werden sein"],
      ["ihr seid wart seid gewesen werdet sein Seid"],
      ["sie Sie sind waren sind gewesen werden sein Seien Sie"]
    ]
  },
  {
    id: "vb.haben", kind: "table", titleText: "haben", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/tafeln.html#vb.haben",
    near: ["sch8", "vb.sein", "pf.h1"],
    gloss: ["vb.haben"],
    bits: [
      ["haben hatte gehabt"],
      ["ich habe hatte habe gehabt werde haben"],
      ["du hast hattest hast gehabt wirst haben Hab"],
      ["er hat hatte hat gehabt wird haben"],
      ["wir haben hatten haben gehabt werden haben"],
      ["ihr habt hattet habt gehabt werdet haben Habt"],
      ["sie Sie haben hatten haben gehabt werden haben Haben Sie"]
    ]
  },
  {
    id: "vb.mod", kind: "table", title: "vb.sheet.mod", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/tafeln.html#vb.sheet.mod",
    near: ["sch7", "vb.irr"],
    keys: ["vb.sheet.mod.t"],
    bits: [
      ["ich darf kann soll muss will mag weiß möchte"],
      ["du darfst kannst sollst musst willst magst weißt möchtest"],
      ["er darf kann soll muss will mag weiß möchte"],
      ["wir dürfen können sollen müssen wollen mögen wissen möchten"],
      ["ihr dürft könnt sollt müsst wollt mögt wisst möchtet"],
      ["dürfen können sollen müssen wollen mögen wissen möchten", "md.duerfen", "md.koennen", "md.sollen", "md.muessen", "md.wollen", "md.moegen", "md.wissen", "md.moechten"]
    ]
  },
  {
    id: "vb.reg", kind: "rule", title: "vb.reg.h", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#vb.reg.h",
    near: ["sch1", "sch2", "sch3", "vb.ex.reg", "vb.irr"],
    keys: ["vb.reg.t"]
  },
  {
    id: "vb.ex.reg", kind: "table", title: "vb.ex.reg", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#vb.ex.reg",
    near: ["vb.reg", "sch1"],
    bits: [
      ["Ich lerne Deutsch."],
      ["Du lernst schnell."],
      ["Wir haben gestern Fußball gespielt."],
      ["Ich arbeite heute."],
      ["Du arbeitest am Abend."],
      ["Öffne bitte das Fenster."],
      ["Ich heiße Markus."],
      ["Wie heißt du?"],
      ["Sie hat Medizin studiert."],
      ["Kauf bitte Brot."],
      ["Ich hole das Kind ab."],
      ["Hast du schon eingekauft?"],
      ["Ich atme ruhig."],
      ["Du öffnest das Fenster."],
      ["Ich sammle Briefmarken."],
      ["Ich ändere den Plan."]
    ]
  },
  {
    id: "vb.irr", kind: "rule", title: "vb.irr.h", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#vb.irr.h",
    near: ["sch4", "sch5", "sch6", "sch7", "vb.ex.irr", "vb.reg"],
    keys: ["vb.irr.t"]
  },
  {
    id: "vb.ex.irr", kind: "table", title: "vb.ex.irr", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#vb.ex.irr",
    near: ["vb.irr", "sch4"],
    bits: [
      ["Ich fahre nach München."],
      ["Du fährst zu schnell."],
      ["Er ist mit dem Bus gefahren."],
      ["Ich gebe dir das Buch."],
      ["Gib mir bitte das Buch."],
      ["Ich lese die Nachricht."],
      ["Du liest laut."],
      ["Ich kann schwimmen."],
      ["Ich weiß die Antwort nicht."],
      ["Ich bin müde."],
      ["Ich denke an die Prüfung."],
      ["Ich rufe dich später an."]
    ]
  },
  {
    id: "sch1", kind: "rule", title: "sch1.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-1",
    near: ["sch2", "vb.reg", "vb.sheet.pres"],
    keys: ["sch1.d"]
  },
  {
    id: "sch2", kind: "rule", title: "sch2.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-2",
    near: ["sch1", "sch3", "vb.reg"],
    keys: ["sch2.d"]
  },
  {
    id: "sch3", kind: "rule", title: "sch3.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-3",
    near: ["sch1", "sch2", "vb.reg"],
    keys: ["sch3.d"]
  },
  {
    id: "sch4", kind: "rule", title: "sch4.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-4",
    near: ["sch5", "sch6", "vb.irr", "vb.sheet.pres"],
    keys: ["sch4.d"]
  },
  {
    id: "sch5", kind: "rule", title: "sch5.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-5",
    near: ["sch4", "sch6", "vb.irr"],
    keys: ["sch5.d"]
  },
  {
    id: "sch6", kind: "rule", title: "sch6.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-6",
    near: ["sch4", "sch5", "vb.irr"],
    keys: ["sch6.d"]
  },
  {
    id: "sch7", kind: "rule", title: "sch7.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-7",
    near: ["vb.mod", "vb.irr", "sch8"],
    keys: ["sch7.d"]
  },
  {
    id: "sch8", kind: "rule", title: "sch8.n", page: "vb.h",
    href: "/lernen/integration/regeln/konjugation/regeln.html#sch-8",
    near: ["vb.sein", "vb.haben", "sch7"],
    keys: ["sch8.d"]
  },
  {
    id: "pf.short", kind: "rule", title: "pf.short", page: "pf.h",
    href: "/lernen/integration/perfekt/index.html#pf.short",
    near: ["pf.h1", "pf.h2", "pf.h3", "vb.haben", "vb.sein"],
    keys: ["pf.p1", "pf.p2", "pf.p3", "pf.p4"],
    bits: [
      ["Ich habe Pizza gegessen."],
      ["Ich bin nach Hause gegangen."]
    ]
  },
  {
    id: "pf.h1", kind: "table", title: "pf.h1", page: "pf.h",
    href: "/lernen/integration/perfekt/index.html#pf.h1",
    near: ["pf.short", "vb.haben", "pf.h3"],
    bits: [
      ["Ich habe gestern Pizza gegessen.", "pe1"],
      ["Wir haben einen Film gesehen.", "pe2"],
      ["Ich habe Deutsch gelernt.", "pe3"],
      ["Sie hat einen Brief geschrieben.", "pe4"],
      ["Er hat Kaffee getrunken.", "pe5"],
      ["Ich habe meine Mutter angerufen.", "pe6"],
      ["Ich habe das Buch gelesen.", "pe7"],
      ["Sie hat lange geschlafen.", "pe8"],
      ["Ich habe das Fenster geschlossen.", "pe9"],
      ["Er hat die Tür aufgemacht.", "pe10"],
      ["Ich habe eingekauft.", "pe11"]
    ]
  },
  {
    id: "pf.h2", kind: "table", title: "pf.h2", page: "pf.h",
    href: "/lernen/integration/perfekt/index.html#pf.h2",
    near: ["pf.short", "vb.sein", "tr.h2"],
    bits: [
      ["Ich bin nach Hause gegangen.", "pe12"],
      ["Wir sind mit dem Bus gefahren.", "pe13"],
      ["Er ist spät gekommen.", "pe14"],
      ["Ich bin zu Hause geblieben.", "pe15"],
      ["Sie ist um sieben aufgestanden.", "pe16"],
      ["Das Kind ist schnell eingeschlafen.", "pe17"],
      ["Ich bin krank geworden.", "pe18"],
      ["Was ist passiert?", "pe19"]
    ]
  },
  {
    id: "pf.h3", kind: "table", title: "pf.h3", page: "pf.h",
    href: "/lernen/integration/perfekt/index.html#pf.h3",
    near: ["pf.short", "tr.h3", "pf.h1"],
    bits: [
      ["Ich habe mit dem Chef telefoniert.", "pe20"],
      ["Wir haben unsere Freunde besucht.", "pe21"],
      ["Der Lehrer hat die Regel erklärt.", "pe22"]
    ]
  },
  {
    id: "tr.short", kind: "rule", title: "tr.short", page: "tr.h",
    href: "/lernen/integration/trennbare/index.html#tr.short",
    near: ["tr.h1", "tr.h2", "tr.h3"],
    keys: ["tr.p1", "tr.p2", "tr.p3", "tr.p4"],
    bits: [
      ["Ich stehe um sieben auf."],
      ["Kommst du mit?"]
    ]
  },
  {
    id: "tr.h1", kind: "table", title: "tr.h1", page: "tr.h",
    href: "/lernen/integration/trennbare/index.html#tr.h1",
    near: ["tr.short", "tr.h2", "sch4"],
    bits: [
      ["aufstehen Ich stehe um sieben auf.", "sv1"],
      ["anfangen Der Film fängt um acht an.", "sv2"],
      ["anrufen Ich rufe meine Mutter an.", "sv3"],
      ["ankommen Wir kommen um zehn an.", "sv4"],
      ["anziehen Ich ziehe die Jacke an.", "sv5"],
      ["aufmachen Er macht die Tür auf.", "sv6"],
      ["aufhören Der Kurs hört um acht auf.", "sv7"],
      ["aufschreiben Schreib bitte die Nummer auf.", "sv8"],
      ["aussehen Du siehst müde aus.", "sv9"],
      ["ausfüllen Sie füllt das Formular aus.", "sv10"],
      ["aussteigen Ich steige hier aus.", "sv11"],
      ["ausziehen Er zieht die Schuhe aus.", "sv12"],
      ["einkaufen Ich kaufe nach der Arbeit ein.", "sv13"],
      ["einladen Ich lade dich zum Kaffee ein.", "sv14"],
      ["einsteigen Wir steigen in den Bus ein.", "sv15"],
      ["mitkommen Kommst du mit?", "sv16"],
      ["mitbringen Bringst du den Kuchen mit?", "sv17"],
      ["zumachen Sie macht das Fenster zu.", "sv18"],
      ["zurückkommen Er kommt um sechs zurück.", "sv19"],
      ["fernsehen Wir sehen abends fern.", "sv20"],
      ["weggehen Sie geht jetzt weg.", "sv21"],
      ["abholen Ich hole dich um fünf ab.", "sv22"]
    ]
  },
  {
    id: "tr.h2", kind: "table", title: "tr.h2", page: "tr.h",
    href: "/lernen/integration/trennbare/index.html#tr.h2",
    near: ["tr.h1", "pf.h2", "tr.short"],
    bits: [
      ["aufstehen Ich bin um sieben aufgestanden.", "sp1"],
      ["anrufen Ich habe meine Mutter angerufen.", "sp2"],
      ["einsteigen Wir sind in den Bus eingestiegen.", "sp3"]
    ]
  },
  {
    id: "tr.h3", kind: "rule", title: "tr.h3", page: "tr.h",
    href: "/lernen/integration/trennbare/index.html#tr.h3",
    near: ["tr.short", "pf.h3", "vb.reg"],
    keys: ["tr.p5", "tr.p6", "tr.p7"],
    bits: [
      ["be- ge- er- ver- zer- ent- emp- miss-"],
      ["besuchen Ich besuche meine Freunde.", "ix1"],
      ["bezahlen Ich bezahle die Rechnung.", "ix2"],
      ["bekommen Ich bekomme einen Brief.", "ix3"],
      ["gehören Das Buch gehört mir.", "ix4"],
      ["gefallen Das Spiel gefällt mir.", "ix5"],
      ["erzählen Sie erzählt eine Geschichte.", "ix6"],
      ["erklären Der Lehrer erklärt die Regel.", "ix7"],
      ["erreichen Ich erreiche den Bus.", "ix8"],
      ["verstehen Ich verstehe die Frage.", "ix9"],
      ["verkaufen Er verkauft sein Auto.", "ix10"],
      ["vergessen Ich vergesse den Namen.", "ix11"],
      ["zerbrechen Das Glas zerbricht.", "ix12"],
      ["entschuldigen Ich entschuldige mich.", "ix13"],
      ["entscheiden Sie entscheidet sich für den Kurs.", "ix14"],
      ["empfehlen Ich empfehle das Restaurant.", "ix15"],
      ["missverstehen Ich missverstehe die Frage.", "ix16"]
    ]
  }
];
