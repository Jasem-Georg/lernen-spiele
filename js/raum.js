// Предлоги места и движения: сцены, фразы и анимация.
// В немецкой фразе {…} — предлог, […] — артикль. Переводы: ru, uk, ar, sy, ku, tr.
(function (root) {
  "use strict";

  var LANGS = ["ru", "uk", "ar", "sy", "ku", "tr", "en"];
  var GROUND = 215;

  // Слова по порядку кнопок. no — что нельзя ставить рядом в вариантах: на картинке тоже подошло бы.
  var WORDS = [
    { id: "auf", de: "auf", g: ["на", "на", "على", "على", "لەسەر", "üstünde, üstüne", "on"], no: [] },
    { id: "in", de: "in", g: ["в", "в", "في، إلى داخل", "بـ، لجوّا", "لە ناو", "içinde, içine", "in"], no: [] },
    { id: "unter", de: "unter", g: ["под", "під", "تحت", "تحت", "لەژێر", "altında, altına", "under"], no: [] },
    { id: "ueber", de: "über", g: ["над, через", "над, через", "فوق، عبر", "فوق، من فوق", "لەسەرووی، بەسەر", "üzerinde, üzerinden", "above, over"], no: ["vorbei", "entlang"] },
    { id: "vor", de: "vor", g: ["перед", "перед", "أمام", "قدّام", "لەپێش", "önünde, önüne", "in front of"], no: ["an", "vorbei", "zu", "neben"] },
    { id: "hinter", de: "hinter", g: ["за, позади", "за, позаду", "خلف", "ورا", "لەپشت", "arkasında, arkasına", "behind"], no: ["um", "neben", "rechts", "an"] },
    { id: "neben", de: "neben", g: ["рядом с", "поруч із", "بجانب", "جنب", "لەتەنیشت", "yanında, yanına", "next to"], no: ["links", "rechts", "an", "vorbei", "zu"] },
    { id: "zwischen", de: "zwischen", g: ["между", "між", "بين", "بين", "لەنێوان", "arasında, arasına", "between"], no: ["neben", "links", "rechts", "ueber"] },
    { id: "an", de: "an", g: ["на (стене), у", "на (стіні), біля", "على (الحائط)، عند", "على (الحيط)، عند", "بە (دیوار)، لای", "-de (duvarda), yanında", "on (the wall), at"], no: ["neben", "vor", "zu", "auf", "gegen"] },
    { id: "links", de: "links", g: ["слева, налево", "ліворуч", "يسارًا", "عاليسار", "چەپ", "solda, sola", "on the left, to the left"], no: ["neben", "an", "vorbei", "zu"] },
    { id: "rechts", de: "rechts", g: ["справа, направо", "праворуч", "يمينًا", "عاليمين", "ڕاست", "sağda, sağa", "on the right, to the right"], no: ["neben", "an", "vorbei", "zu"] },
    { id: "durch", de: "durch", g: ["сквозь, через", "крізь, через", "عبر، من خلال", "من جوّا، عبر", "بەناو", "içinden", "through"], no: ["in", "aus", "vorbei", "entlang"] },
    { id: "um", de: "um", g: ["вокруг", "навколо", "حول", "حوالين", "بەدەوری", "etrafında", "around"], no: ["hinter", "vor", "vorbei"] },
    { id: "vorbei", de: "an … vorbei", g: ["мимо", "повз", "بمحاذاة، مرورًا بـ", "من جنب", "بەلای … دا", "önünden, yanından", "past"], no: ["entlang", "vor", "neben", "an"] },
    { id: "entlang", de: "entlang", g: ["вдоль", "уздовж", "على طول", "على طول", "بەدرێژایی", "boyunca", "along"], no: ["vorbei", "vor", "an", "neben"] },
    { id: "aus", de: "aus", g: ["из", "з", "من داخل", "من جوّا", "لە ناو … ەوە", "içinden (dışarı)", "out of"], no: ["von", "ueber"] },
    { id: "von", de: "von", g: ["с, от", "з, від", "من، من على", "من، عن", "لە، لەسەر … ەوە", "-den, üstünden", "from, off"], no: ["aus"] },
    { id: "zu", de: "zu", g: ["к", "до", "إلى", "لعند", "بۆ لای", "-e, -e doğru", "to"], no: ["an", "neben", "links", "rechts", "gegen", "vor", "in"] },
    { id: "gegen", de: "gegen", g: ["в, об (с ударом)", "в, об (з ударом)", "بـ (اصطدام)", "بـ (خبطة)", "بەر (پێکدادان)", "-e (çarparak)", "against, into (with a bump)"], no: ["an", "zu", "auf"] }
  ];

  // q: wo — стоит на месте, wohin / woher / move — движется. c — падеж. alt — неверный артикль.
  // scene — предметы, who — кто, at — где стоит, path — как движется.
  var STATES = [
    { w: "auf", q: "wo", c: "dat", alt: "den", de: "Die Katze sitzt {auf} [dem] Tisch.", tr: ["Кошка сидит на столе.", "Кішка сидить на столі.", "القطة جالسة على الطاولة.", "القطة قاعدة عالطاولة.", "پشیلەکە لەسەر مێزەکە دانیشتووە.", "Kedi masanın üstünde oturuyor.", "The cat is sitting on the table."],
      scene: "tisch", who: "katze", at: [200, 140] },
    { w: "auf", q: "wohin", c: "akk", alt: "dem", de: "Die Katze springt {auf} [den] Tisch.", tr: ["Кошка прыгает на стол.", "Кішка стрибає на стіл.", "القطة تقفز على الطاولة.", "القطة عم تنط عالطاولة.", "پشیلەکە باز دەداتە سەر مێزەکە.", "Kedi masanın üstüne atlıyor.", "The cat jumps onto the table."],
      scene: "tisch", who: "katze", at: [35, 215], path: [{ to: [80, 215], d: 600 }, { to: [200, 140], d: 800, h: 50 }] },

    { w: "in", q: "wo", c: "dat", alt: "die", de: "Die Katze sitzt {in} [der] Kiste.", tr: ["Кошка сидит в ящике.", "Кішка сидить у ящику.", "القطة جالسة في الصندوق.", "القطة قاعدة بالصندوق.", "پشیلەکە لە ناو سندوقەکەدا دانیشتووە.", "Kedi sandığın içinde oturuyor.", "The cat is sitting in the box."],
      scene: "kiste", who: "katze", at: [200, 196], back: true },
    { w: "in", q: "wohin", c: "akk", alt: "der", de: "Die Katze springt {in} [die] Kiste.", tr: ["Кошка прыгает в ящик.", "Кішка стрибає в ящик.", "القطة تقفز إلى داخل الصندوق.", "القطة عم تنط جوّا الصندوق.", "پشیلەکە باز دەداتە ناو سندوقەکە.", "Kedi sandığın içine atlıyor.", "The cat jumps into the box."],
      scene: "kiste", who: "katze", at: [35, 215], path: [{ to: [85, 215], d: 600 }, { to: [200, 196], d: 900, h: 85, back: true }] },

    { w: "unter", q: "wo", c: "dat", alt: "den", de: "Die Katze sitzt {unter} [dem] Tisch.", tr: ["Кошка сидит под столом.", "Кішка сидить під столом.", "القطة جالسة تحت الطاولة.", "القطة قاعدة تحت الطاولة.", "پشیلەکە لەژێر مێزەکە دانیشتووە.", "Kedi masanın altında oturuyor.", "The cat is sitting under the table."],
      scene: "tisch", who: "katze", at: [200, 215], back: true },
    { w: "unter", q: "wohin", c: "akk", alt: "dem", de: "Die Katze läuft {unter} [den] Tisch.", tr: ["Кошка бежит под стол.", "Кішка біжить під стіл.", "القطة تركض إلى تحت الطاولة.", "القطة عم تركض لتحت الطاولة.", "پشیلەکە ڕادەکاتە ژێر مێزەکە.", "Kedi masanın altına koşuyor.", "The cat runs under the table."],
      scene: "tisch", who: "katze", at: [35, 215], back: true, path: [{ to: [200, 215], d: 1500, back: true }] },

    { w: "ueber", q: "wo", c: "dat", alt: "das", de: "Der Vogel fliegt {über} [dem] Haus.", tr: ["Птица летает над домом.", "Птах літає над будинком.", "الطائر يطير فوق البيت.", "العصفور عم يطير فوق البيت.", "باڵندەکە لەسەرووی ماڵەکە دەفڕێت.", "Kuş evin üzerinde uçuyor.", "The bird is flying above the house."],
      scene: "haus", who: "vogel", at: [200, 48], hover: true },
    { w: "ueber", q: "wohin", c: "akk", alt: "dem", de: "Der Vogel fliegt {über} [das] Haus.", tr: ["Птица перелетает через дом.", "Птах перелітає через будинок.", "الطائر يطير عابرًا فوق البيت.", "العصفور عم يقطع من فوق البيت.", "باڵندەکە بەسەر ماڵەکەدا دەفڕێت.", "Kuş evin üzerinden uçup geçiyor.", "The bird flies over the house."],
      scene: "haus", who: "vogel", at: [30, 110], path: [{ to: [370, 110], d: 2000, h: 68 }] },
    { w: "ueber", q: "move", c: "akk", alt: "dem", de: "Die Katze springt {über} [den] Zaun.", tr: ["Кошка прыгает через забор.", "Кішка стрибає через паркан.", "القطة تقفز فوق السياج.", "القطة عم تنط من فوق السور.", "پشیلەکە بەسەر پەرژینەکەدا باز دەدات.", "Kedi çitin üzerinden atlıyor.", "The cat jumps over the fence."],
      scene: "zaun", who: "katze", at: [30, 215], path: [{ to: [100, 215], d: 600 }, { to: [300, 215], d: 1000, h: 95 }, { to: [365, 215], d: 600 }] },

    { w: "vor", q: "wo", c: "dat", alt: "den", de: "Die Katze sitzt {vor} [dem] Baum.", tr: ["Кошка сидит перед деревом.", "Кішка сидить перед деревом.", "القطة جالسة أمام الشجرة.", "القطة قاعدة قدّام الشجرة.", "پشیلەکە لەپێش دارەکە دانیشتووە.", "Kedi ağacın önünde oturuyor.", "The cat is sitting in front of the tree."],
      scene: "baum", who: "katze", at: [200, 232] },
    { w: "vor", q: "wohin", c: "akk", alt: "dem", de: "Die Katze läuft {vor} [den] Baum.", tr: ["Кошка бежит и встаёт перед деревом.", "Кішка біжить і стає перед деревом.", "القطة تركض إلى أمام الشجرة.", "القطة عم تركض لقدّام الشجرة.", "پشیلەکە ڕادەکاتە پێش دارەکە.", "Kedi ağacın önüne koşuyor.", "The cat runs to a place in front of the tree."],
      scene: "baum", who: "katze", at: [35, 232], path: [{ to: [200, 232], d: 1500 }] },

    { w: "hinter", q: "wo", c: "dat", alt: "den", de: "Die Katze sitzt {hinter} [dem] Baum.", tr: ["Кошка сидит за деревом.", "Кішка сидить за деревом.", "القطة جالسة خلف الشجرة.", "القطة قاعدة ورا الشجرة.", "پشیلەکە لەپشت دارەکە دانیشتووە.", "Kedi ağacın arkasında oturuyor.", "The cat is sitting behind the tree."],
      scene: "baum", who: "katze", at: [213, 205], back: true },
    { w: "hinter", q: "wohin", c: "akk", alt: "dem", de: "Die Katze läuft {hinter} [den] Baum.", tr: ["Кошка убегает за дерево.", "Кішка забігає за дерево.", "القطة تركض إلى خلف الشجرة.", "القطة عم تركض لورا الشجرة.", "پشیلەکە ڕادەکاتە پشت دارەکە.", "Kedi ağacın arkasına koşuyor.", "The cat runs behind the tree."],
      scene: "baum", who: "katze", at: [365, 205], back: true, path: [{ to: [213, 205], d: 1500, back: true }] },

    { w: "neben", q: "wo", c: "dat", alt: "die", de: "Die Katze sitzt {neben} [der] Kiste.", tr: ["Кошка сидит рядом с ящиком.", "Кішка сидить поруч із ящиком.", "القطة جالسة بجانب الصندوق.", "القطة قاعدة جنب الصندوق.", "پشیلەکە لەتەنیشت سندوقەکە دانیشتووە.", "Kedi sandığın yanında oturuyor.", "The cat is sitting next to the box."],
      scene: "kiste", who: "katze", at: [287, 215] },
    { w: "neben", q: "wohin", c: "akk", alt: "der", de: "Die Katze setzt sich {neben} [die] Kiste.", tr: ["Кошка садится рядом с ящиком.", "Кішка сідає поруч із ящиком.", "القطة تجلس إلى جانب الصندوق.", "القطة عم تقعد جنب الصندوق.", "پشیلەکە لەتەنیشت سندوقەکە دادەنیشێت.", "Kedi sandığın yanına oturuyor.", "The cat sits down next to the box."],
      scene: "kiste", who: "katze", at: [372, 215], path: [{ to: [287, 215], d: 1200 }] },

    { w: "zwischen", q: "wo", c: "dat", alt: "die", de: "Die Katze sitzt {zwischen} [den] Kisten.", tr: ["Кошка сидит между ящиками.", "Кішка сидить між ящиками.", "القطة جالسة بين الصندوقين.", "القطة قاعدة بين الصندوقين.", "پشیلەکە لەنێوان سندوقەکاندا دانیشتووە.", "Kedi sandıkların arasında oturuyor.", "The cat is sitting between the boxes."],
      scene: "kisten", who: "katze", at: [200, 215] },
    { w: "zwischen", q: "wohin", c: "akk", alt: "den", de: "Die Katze springt {zwischen} [die] Kisten.", tr: ["Кошка прыгает и оказывается между ящиками.", "Кішка стрибає й опиняється між ящиками.", "القطة تقفز إلى ما بين الصندوقين.", "القطة عم تنط لبين الصندوقين.", "پشیلەکە باز دەداتە نێوان سندوقەکان.", "Kedi sandıkların arasına atlıyor.", "The cat jumps in between the boxes."],
      scene: "kisten", who: "katze", at: [28, 215], path: [{ to: [200, 215], d: 1200, h: 110 }] },

    { w: "an", q: "wo", c: "dat", alt: "die", de: "Das Bild hängt {an} [der] Wand.", tr: ["Картина висит на стене.", "Картина висить на стіні.", "الصورة معلّقة على الحائط.", "الصورة معلّقة عالحيط.", "وێنەکە بە دیوارەکەوە هەڵواسراوە.", "Resim duvarda asılı.", "The picture is hanging on the wall."],
      scene: "wand", who: "bild", at: [200, 125] },
    { w: "an", q: "wohin", c: "akk", alt: "der", de: "Ich hänge das Bild {an} [die] Wand.", tr: ["Я вешаю картину на стену.", "Я вішаю картину на стіну.", "أعلّق الصورة على الحائط.", "عم علّق الصورة عالحيط.", "وێنەکە بە دیوارەکەوە هەڵدەواسم.", "Resmi duvara asıyorum.", "I hang the picture on the wall."],
      scene: "wand", who: "bild", at: [70, 232], path: [{ to: [200, 125], d: 1500, h: 20 }] },

    { w: "links", q: "wo", c: "dat", alt: "die", lab: "links von", de: "Die Katze sitzt {links von} [der] Kiste.", tr: ["Кошка сидит слева от ящика.", "Кішка сидить ліворуч від ящика.", "القطة جالسة على يسار الصندوق.", "القطة قاعدة على يسار الصندوق.", "پشیلەکە لە لای چەپی سندوقەکە دانیشتووە.", "Kedi sandığın solunda oturuyor.", "The cat is sitting to the left of the box."],
      scene: "kiste", who: "katze", at: [75, 215], mark: "l" },
    { w: "links", q: "wohin", c: "", lab: "nach links", de: "Die Katze läuft {nach links}.", tr: ["Кошка бежит налево.", "Кішка біжить ліворуч.", "القطة تركض نحو اليسار.", "القطة عم تركض عاليسار.", "پشیلەکە بەرەو چەپ ڕادەکات.", "Kedi sola koşuyor.", "The cat runs to the left."],
      scene: "leer", who: "katze", at: [350, 215], path: [{ to: [60, 215], d: 2000 }] },

    { w: "rechts", q: "wo", c: "dat", alt: "die", lab: "rechts von", de: "Die Katze sitzt {rechts von} [der] Kiste.", tr: ["Кошка сидит справа от ящика.", "Кішка сидить праворуч від ящика.", "القطة جالسة على يمين الصندوق.", "القطة قاعدة على يمين الصندوق.", "پشیلەکە لە لای ڕاستی سندوقەکە دانیشتووە.", "Kedi sandığın sağında oturuyor.", "The cat is sitting to the right of the box."],
      scene: "kiste", who: "katze", at: [325, 215], mark: "r" },
    { w: "rechts", q: "wohin", c: "", lab: "nach rechts", de: "Die Katze läuft {nach rechts}.", tr: ["Кошка бежит направо.", "Кішка біжить праворуч.", "القطة تركض نحو اليمين.", "القطة عم تركض عاليمين.", "پشیلەکە بەرەو ڕاست ڕادەکات.", "Kedi sağa koşuyor.", "The cat runs to the right."],
      scene: "leer", who: "katze", at: [50, 215], path: [{ to: [340, 215], d: 2000 }] },

    { w: "durch", q: "move", c: "akk", only: true, alt: "dem", de: "Die Katze läuft {durch} [den] Tunnel.", tr: ["Кошка бежит через туннель.", "Кішка біжить крізь тунель.", "القطة تركض عبر النفق.", "القطة عم تركض من جوّا النفق.", "پشیلەکە بەناو تونێلەکەدا ڕادەکات.", "Kedi tünelin içinden koşuyor.", "The cat runs through the tunnel."],
      scene: "tunnel", who: "katze", at: [35, 215], back: true, path: [{ to: [365, 215], d: 2600, back: true }] },
    { w: "um", q: "move", c: "akk", only: true, alt: "dem", de: "Die Katze läuft {um} [den] Baum.", tr: ["Кошка бежит вокруг дерева.", "Кішка біжить навколо дерева.", "القطة تركض حول الشجرة.", "القطة عم تركض حوالين الشجرة.", "پشیلەکە بەدەوری دارەکەدا ڕادەکات.", "Kedi ağacın etrafında koşuyor.", "The cat runs around the tree."],
      scene: "baum", who: "katze", at: [95, 216], path: [{ to: [305, 216], d: 1500, h: 14, back: true }, { to: [95, 216], d: 1500, h: -18 }] },
    { w: "vorbei", q: "move", c: "dat", only: true, de: "Die Katze läuft {am} Baum {vorbei}.", tr: ["Кошка пробегает мимо дерева.", "Кішка пробігає повз дерево.", "القطة تركض مارّةً بالشجرة.", "القطة عم تركض من جنب الشجرة.", "پشیلەکە بەلای دارەکەدا ڕادەکات.", "Kedi ağacın önünden koşup geçiyor.", "The cat runs past the tree."],
      scene: "baum", who: "katze", at: [30, 232], path: [{ to: [370, 232], d: 2400 }] },
    { w: "entlang", q: "move", c: "akk", only: true, alt: "dem", de: "Die Katze läuft [den] Zaun {entlang}.", tr: ["Кошка бежит вдоль забора.", "Кішка біжить уздовж паркану.", "القطة تركض على طول السياج.", "القطة عم تركض على طول السور.", "پشیلەکە بەدرێژایی پەرژینەکە ڕادەکات.", "Kedi çit boyunca koşuyor.", "The cat runs along the fence."],
      scene: "zaunlang", who: "katze", at: [30, 232], path: [{ to: [370, 232], d: 2600 }] },
    { w: "aus", q: "woher", c: "dat", only: true, alt: "die", de: "Die Katze springt {aus} [der] Kiste.", tr: ["Кошка выпрыгивает из ящика.", "Кішка вистрибує з ящика.", "القطة تقفز من الصندوق.", "القطة عم تنط من الصندوق.", "پشیلەکە لە ناو سندوقەکەوە باز دەداتە دەرەوە.", "Kedi sandıktan dışarı atlıyor.", "The cat jumps out of the box."],
      scene: "kiste", who: "katze", at: [200, 196], back: true, path: [{ to: [310, 215], d: 900, h: 85, back: true }, { to: [365, 215], d: 600 }] },
    { w: "von", q: "woher", c: "dat", only: true, de: "Die Katze springt {vom} Tisch.", tr: ["Кошка спрыгивает со стола.", "Кішка зістрибує зі столу.", "القطة تقفز من على الطاولة.", "القطة عم تنط من عالطاولة.", "پشیلەکە لەسەر مێزەکەوە باز دەداتە خوارەوە.", "Kedi masadan aşağı atlıyor.", "The cat jumps off the table."],
      scene: "tisch", who: "katze", at: [200, 140], path: [{ to: [318, 215], d: 800, h: 35 }, { to: [365, 215], d: 500 }] },
    { w: "zu", q: "wohin", c: "dat", only: true, de: "Die Katze läuft {zum} Haus.", tr: ["Кошка бежит к дому.", "Кішка біжить до будинку.", "القطة تركض إلى البيت.", "القطة عم تركض لعند البيت.", "پشیلەکە بەرەو ماڵەکە ڕادەکات.", "Kedi eve doğru koşuyor.", "The cat runs to the house."],
      scene: "hausrechts", who: "katze", at: [30, 215], path: [{ to: [205, 215], d: 1700 }] },
    { w: "gegen", q: "wohin", c: "akk", only: true, alt: "der", de: "Der Ball fliegt {gegen} [die] Wand.", tr: ["Мяч летит в стену.", "М'яч летить у стіну.", "الكرة تصطدم بالحائط.", "الطابة عم تخبط بالحيط.", "تۆپەکە بەر دیوارەکە دەکەوێت.", "Top duvara çarpıyor.", "The ball flies against the wall."],
      scene: "mauer", who: "ball", at: [40, 190], path: [{ to: [284, 150], d: 800, h: 30 }, { to: [190, 203], d: 600, h: 18 }, { to: [150, 203], d: 400, h: 10 }] }
  ];

  STATES.forEach(function (s, i) { s.id = s.w + "-" + s.q; s.n = i; });

  // ---- рисунок ----
  var WOOD = "#b98a58", WOOD2 = "#8f6538", WOOD3 = "#d3a673";

  function kiste(x, w) {
    var l = x - w / 2, r = x + w / 2;
    return {
      back: '<path d="M' + (l + 8) + " 152H" + (r - 8) + "L" + r + " 163H" + l + 'Z" fill="#5d4022"/>',
      front: '<rect x="' + l + '" y="163" width="' + w + '" height="52" rx="3" fill="' + WOOD + '"/><path d="M' + l + " 180H" + r + "M" + l + " 198H" + r + '" stroke="' + WOOD2 + '" stroke-width="2"/><rect x="' + l + '" y="163" width="9" height="52" fill="' + WOOD3 + '"/><rect x="' + (r - 9) + '" y="163" width="9" height="52" fill="' + WOOD3 + '"/>'
    };
  }
  function zaun(from, to) {
    var s = '<path d="M' + from + " 178H" + to + "M" + from + " 200H" + to + '" stroke="' + WOOD2 + '" stroke-width="6"/>';
    for (var x = from + 4; x <= to - 4; x += 20) s += '<path d="M' + (x - 6) + " 215V164L" + x + " 156L" + (x + 6) + ' 164V215Z" fill="' + WOOD3 + '"/>';
    return s;
  }
  function haus(x) {
    return '<rect x="' + (x - 55) + '" y="135" width="110" height="80" fill="#d8c3a0"/><path d="M' + (x - 68) + " 137L" + x + " 88L" + (x + 68) + ' 137Z" fill="#b5523f"/><rect x="' + (x - 12) + '" y="172" width="24" height="43" rx="2" fill="#6d4a2b"/><circle cx="' + (x + 7) + '" cy="194" r="2" fill="#f0d27a"/><rect x="' + (x - 44) + '" y="153" width="22" height="20" fill="#8fc1de" stroke="#fff" stroke-width="2"/><rect x="' + (x + 22) + '" y="153" width="22" height="20" fill="#8fc1de" stroke="#fff" stroke-width="2"/>';
  }
  var SCENES = {
    leer: function () { return { back: "", front: "" }; },
    tisch: function () {
      return {
        back: '<path d="M152 148V206M248 148V206" stroke="' + WOOD2 + '" stroke-width="8"/>',
        front: '<rect x="126" y="140" width="148" height="11" rx="3" fill="' + WOOD3 + '"/><path d="M134 151V215M266 151V215" stroke="' + WOOD + '" stroke-width="9"/>'
      };
    },
    kiste: function () { return kiste(200, 116); },
    kisten: function () { var a = kiste(105, 84), b = kiste(295, 84); return { back: a.back + b.back, front: a.front + b.front }; },
    baum: function () {
      return { back: "", front: '<path d="M184 215C189 190 187 160 188 120H212C213 160 211 190 216 215Z" fill="#7a5433"/><circle cx="200" cy="72" r="46" fill="#4f8a4c"/><circle cx="165" cy="94" r="30" fill="#5c9a57"/><circle cx="236" cy="92" r="31" fill="#467c45"/>' };
    },
    haus: function () { return { back: haus(200), front: "" }; },
    hausrechts: function () { return { back: haus(300), front: "" }; },
    zaun: function () { return { back: zaun(162, 238), front: "" }; },
    zaunlang: function () { return { back: zaun(16, 384), front: "" }; },
    wand: function () {
      var s = '<rect width="400" height="200" fill="#6f7f92"/>';
      for (var x = 20; x < 400; x += 40) s += '<path d="M' + x + ' 0V200" stroke="#7b8b9e" stroke-width="8"/>';
      return { back: s + '<rect y="194" width="400" height="9" fill="#e2d9c8"/><rect y="203" width="400" height="47" fill="#8a6642"/><circle cx="200" cy="62" r="3" fill="#222"/>', front: "" };
    },
    mauer: function () {
      var s = '<rect x="300" y="60" width="52" height="155" fill="#a65443"/>';
      for (var y = 60, i = 0; y < 215; y += 15.5, i++) {
        s += '<path d="M300 ' + y + "H352M" + (i % 2 ? 326 : 313) + " " + y + "v15.5" + (i % 2 ? "" : "M339 " + y + "v15.5") + '" stroke="#d6b3a6" stroke-width="2"/>';
      }
      return { back: s, front: "" };
    },
    tunnel: function () {
      return {
        back: '<ellipse cx="280" cy="180" rx="14" ry="42" fill="#27506b"/><path d="M120 138H280V222H120Z" fill="#27506b"/><ellipse cx="120" cy="180" rx="14" ry="42" fill="#1b3a4f"/>',
        front: '<path d="M120 138H280A14 42 0 0 1 280 222H120A14 42 0 0 0 120 138Z" fill="#4f9dcb" opacity=".5"/><g fill="none" stroke="#a8d8f2" stroke-width="3"><path d="M120 138H280M120 222H280"/><path d="M120 138A14 42 0 0 1 120 222M160 138A14 42 0 0 1 160 222M200 138A14 42 0 0 1 200 222M240 138A14 42 0 0 1 240 222M280 138A14 42 0 0 1 280 222"/></g>'
      };
    }
  };

  var FUR = "#ee9d55", FUR2 = "#c9732f", CREAM = "#fbe3c4";
  function face(x, y, r) {
    return '<path d="M' + (x - r) + " " + (y - 2) + "L" + (x - r + 1) + " " + (y - r - 9) + "L" + (x - 3) + " " + (y - r + 1) + "M" + (x + r) + " " + (y - 2) + "L" + (x + r - 1) + " " + (y - r - 9) + "L" + (x + 3) + " " + (y - r + 1) + '" fill="' + FUR + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + FUR + '"/><ellipse cx="' + x + '" cy="' + (y + 5) + '" rx="6.5" ry="4.5" fill="' + CREAM + '"/><circle cx="' + (x - 5) + '" cy="' + (y - 2) + '" r="2" fill="#2a1a10"/><circle cx="' + (x + 5) + '" cy="' + (y - 2) + '" r="2" fill="#2a1a10"/><path d="M' + (x - 2) + " " + (y + 2) + "h4l-2 2.5z" + '" fill="#b4484a"/><path d="M' + (x - 6) + " " + (y + 5) + "l-10 -2m10 4l-10 2M" + (x + 6) + " " + (y + 5) + 'l10 -2m-10 4l10 2" stroke="#fff" stroke-width=".9" opacity=".8"/>';
  }
  var WHO = {
    katze: '<g data-p="sit"><path data-p="tail" d="M14 -6C34 -4 34 -22 26 -26" fill="none" stroke="' + FUR2 + '" stroke-width="6" stroke-linecap="round"/><path d="M-17 0C-21 -24 -10 -36 0 -36S21 -24 17 0Z" fill="' + FUR + '"/><ellipse cx="0" cy="-14" rx="8" ry="12" fill="' + CREAM + '"/><ellipse cx="-9" cy="-2" rx="7" ry="3.5" fill="' + CREAM + '"/><ellipse cx="9" cy="-2" rx="7" ry="3.5" fill="' + CREAM + '"/>' + face(0, -43, 14) + "</g>" +
      '<g data-p="run"><path data-p="tail2" d="M-24 -28C-38 -32 -34 -46 -42 -50" fill="none" stroke="' + FUR2 + '" stroke-width="6" stroke-linecap="round"/><g stroke="' + FUR2 + '" stroke-width="6" stroke-linecap="round"><path data-p="l1" d="M-17 -20V-3"/><path data-p="l2" d="M13 -20V-3"/></g><rect x="-28" y="-36" width="50" height="20" rx="10" fill="' + FUR + '"/><g stroke="' + FUR + '" stroke-width="6" stroke-linecap="round"><path data-p="l3" d="M-21 -20V-3"/><path data-p="l4" d="M17 -20V-3"/></g>' + face(26, -41, 12) + "</g>",
    vogel: '<path d="M-20 0L-34 -7L-32 5Z" fill="#3f78ad"/><ellipse cx="0" cy="0" rx="22" ry="12" fill="#5fa3dd"/><circle cx="19" cy="-7" r="9" fill="#5fa3dd"/><circle cx="22" cy="-9" r="2" fill="#14202b"/><path d="M27 -8L37 -5L27 -2Z" fill="#f2b545"/><path data-p="wing" d="M-8 -3C-14 -30 -2 -34 8 -3Z" fill="#8cc4f0"/>',
    ball: '<g data-p="spin"><circle r="12" fill="#e65b56"/><path d="M-12 0A16 16 0 0 1 12 0M0 -12V12" stroke="#fff" stroke-width="2.5" fill="none"/></g>',
    bild: '<path d="M-22 -28L0 -62L22 -28" fill="none" stroke="#ddd" stroke-width="1.5"/><rect x="-38" y="-28" width="76" height="56" rx="2" fill="#d9a441"/><rect x="-31" y="-21" width="62" height="42" fill="#9fd0ea"/><path d="M-31 21V8L-12 -9L4 8L14 -1L31 13V21Z" fill="#4f8a4c"/><circle cx="18" cy="-11" r="5" fill="#ffe08a"/>'
  };

  function arc(a, b, h, p) {
    return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - 4 * h * p * (1 - p)];
  }

  function trail(s) {
    if (!s.path) return "";
    var lift = s.who === "katze" ? 22 : 0;
    var from = s.at, d = "", end, prev;
    s.path.forEach(function (g) {
      for (var i = 0; i <= 24; i++) {
        var q = arc(from, g.to, g.h || 0, i / 24);
        d += (d ? "L" : "M") + q[0].toFixed(1) + " " + (q[1] - lift).toFixed(1);
        prev = end; end = q;
      }
      from = g.to;
    });
    var ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]) * 180 / Math.PI;
    return '<path d="' + d + '" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/><path d="M-9 -7L5 0L-9 7Z" fill="#ffe08a" transform="translate(' + end[0].toFixed(1) + " " + (end[1] - lift).toFixed(1) + ") rotate(" + ang.toFixed(1) + ')"/>';
  }

  function mount(svg) {
    var raf = 0, cur = null;
    var calm = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)");
    svg.setAttribute("viewBox", "0 0 400 250");

    function draw(s) {
      var sc = SCENES[s.scene]();
      var base = s.scene === "wand" ? "" : '<rect width="400" height="250" fill="#33475a"/><circle cx="352" cy="38" r="17" fill="#ffe08a" opacity=".85"/><path d="M0 192H400V250H0Z" fill="#48623f"/>';
      var mark = s.mark ? '<path d="' + (s.mark === "l" ? "M134 120H52M66 109L50 120L66 131" : "M266 120H348M334 109L350 120L334 131") + '" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' : "";
      svg.innerHTML = base + sc.back + '<g data-s="back"></g>' + sc.front + '<g data-s="trail" opacity="0">' + trail(s) + '</g><g data-s="front"></g>' + mark;
      var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.innerHTML = '<ellipse data-p="shade" cx="0" cy="0" rx="22" ry="4" fill="#000" opacity="' + (s.who === "katze" ? ".22" : "0") + '"/>' + WHO[s.who];
      var parts = {};
      g.querySelectorAll("[data-p]").forEach(function (el) { parts[el.getAttribute("data-p")] = el; });
      return { g: g, p: parts, back: svg.querySelector('[data-s="back"]'), front: svg.querySelector('[data-s="front"]'), trail: svg.querySelector('[data-s="trail"]') };
    }

    function place(a, s, x, y, back, moving, dir, ms, air) {
      var slot = back ? a.back : a.front;
      if (a.g.parentNode !== slot) slot.appendChild(a.g);
      var p = a.p;
      if (s.who === "katze") {
        p.sit.style.display = moving ? "none" : "";
        p.run.style.display = moving ? "" : "none";
        p.shade.style.display = air ? "none" : "";
        if (moving) {
          var sw = air ? 0 : Math.sin(ms / 70) * 28;
          p.l1.setAttribute("transform", "rotate(" + (air ? 45 : -sw) + " -17 -20)");
          p.l3.setAttribute("transform", "rotate(" + (air ? 50 : sw) + " -21 -20)");
          p.l2.setAttribute("transform", "rotate(" + (air ? -50 : sw) + " 13 -20)");
          p.l4.setAttribute("transform", "rotate(" + (air ? -45 : -sw) + " 17 -20)");
          p.tail2.setAttribute("transform", "rotate(" + Math.sin(ms / 160) * 8 + " -24 -28)");
        } else p.tail.setAttribute("transform", "rotate(" + Math.sin(ms / 420) * 7 + " 14 -6)");
      }
      if (s.who === "vogel") p.wing.setAttribute("transform", "translate(0 -3) scale(1 " + Math.cos(ms / 90).toFixed(3) + ") translate(0 3)");
      if (s.who === "ball") p.spin.setAttribute("transform", "rotate(" + (x * 4).toFixed(0) + ")");
      a.g.setAttribute("transform", "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" + (dir < 0 && moving && s.who !== "bild" ? " scale(-1 1)" : ""));
    }

    function still(a, s, ms) {
      if (s.path) {
        var last = s.path[s.path.length - 1];
        place(a, s, last.to[0], last.to[1], last.back, false, 1, ms);
      } else if (s.hover) {
        place(a, s, s.at[0] + Math.sin(ms / 700) * 34, s.at[1] + Math.sin(ms / 350) * 5, false, true, Math.cos(ms / 700), ms);
      } else place(a, s, s.at[0], s.at[1], s.back, false, 1, ms);
    }

    function play(s, done) {
      cancelAnimationFrame(raf);
      cur = s;
      var a = draw(s), t0 = 0, told = false, LOOPS = 2, WAIT = 450, REST = 1100;
      function finish() { if (!told) { told = true; if (done) done(s); } }
      if (calm && calm.matches) {
        still(a, s, 0);
        a.trail.setAttribute("opacity", "1");
        finish();
        return;
      }
      var total = 0;
      (s.path || []).forEach(function (g) { total += g.d; });
      function frame(now) {
        if (!svg.isConnected || cur !== s) return;
        if (!t0) t0 = now;
        var ms = now - t0;
        raf = requestAnimationFrame(frame);
        if (!s.path) {
          still(a, s, ms);
          if (ms > 600) finish();
          if (ms > 12000) cancelAnimationFrame(raf);
          return;
        }
        var round = total + WAIT + REST;
        var k = Math.floor(ms / round), m = ms - k * round;
        if (k >= LOOPS || (k === LOOPS - 1 && m >= WAIT + total)) {
          still(a, s, ms);
          a.trail.setAttribute("opacity", "1");
          finish();
          if (ms > LOOPS * round + 8000) cancelAnimationFrame(raf);
          return;
        }
        a.trail.setAttribute("opacity", k || m > WAIT + total ? "1" : "0");
        if (m < WAIT) { place(a, s, s.at[0], s.at[1], s.back, false, 1, ms); return; }
        if (m >= WAIT + total) { finish(); still(a, s, ms); return; }
        m -= WAIT;
        var from = s.at;
        for (var i = 0; i < s.path.length; i++) {
          var g = s.path[i];
          if (m < g.d) {
            var q = arc(from, g.to, g.h || 0, m / g.d);
            place(a, s, q[0], q[1], g.back, true, g.to[0] - from[0], ms, Math.abs(g.h || 0) > 20);
            return;
          }
          m -= g.d;
          from = g.to;
        }
      }
      raf = requestAnimationFrame(frame);
    }
    return { play: play, replay: function (done) { if (cur) play(cur, done); } };
  }

  // Фраза кусками: {t: текст, k: "" | "prep" | "art"}
  function parts(s) {
    return s.de.split(/(\{[^}]*\}|\[[^\]]*\])/).filter(Boolean).map(function (x) {
      if (x[0] === "{") return { t: x.slice(1, -1), k: "prep" };
      if (x[0] === "[") return { t: x.slice(1, -1), k: "art" };
      return { t: x, k: "" };
    });
  }
  function word(id) { return WORDS.filter(function (w) { return w.id === id; })[0]; }
  function pick(list, lang) { var i = LANGS.indexOf(lang); return i < 0 ? "" : list[i]; }

  root.Raum = { WORDS: WORDS, STATES: STATES, SCENES: SCENES, mount: mount, parts: parts, word: word, pick: pick };
  if (typeof module !== "undefined" && module.exports) module.exports = root.Raum;
})(typeof window !== "undefined" ? window : globalThis);
