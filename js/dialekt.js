(function () {
  function t(ru, uk, de, ar, sy, ku, tr) {
    return { ru: ru, uk: uk, de: de, ar: ar, sy: sy, ku: ku, tr: tr };
  }

  window.DIALEKT = {
    h: t(
      "Франконский и баварский",
      "Франконська і баварська",
      "Fränkisch und Bairisch",
      "الفرنكونية والبافارية",
      "الفرنكوني والبافاري",
      "فرانکۆنی و باڤاری",
      "Frankonca ve Bavyeraca"
    ),
    lead: t(
      "Несмотря на то, что Франкония административно входит в состав Баварии, франконский и баварский — это два разных диалекта, и местные жители, особенно франконцы, очень трепетно относятся к этим различиям. Ниже — ходовые выражения из повседневной речи. Запись — один из обычных вариантов: от города к городу звук чуть меняется.",
      "Попри те, що Франконія адміністративно входить до Баварії, франконський і баварський — два різні діалекти, і місцеві, особливо франконці, дуже трепетно ставляться до цієї різниці. Нижче — ходові вирази з повсякденної мови. Запис — один зі звичних варіантів: від міста до міста звук трохи змінюється.",
      "Franken gehört verwaltungsmäßig zu Bayern, aber Fränkisch und Bairisch sind zwei verschiedene Dialekte. Gerade in Franken achtet man sehr auf diesen Unterschied. Unten stehen Ausdrücke aus dem Alltag. Die Schreibung ist eine übliche Variante: von Ort zu Ort klingt es etwas anders.",
      "فرانكونيا تتبع بافاريا إداريًا، لكن الفرنكونية والبافارية لهجتان مختلفتان، والسكان ولا سيما الفرنكونيون يحرصون على هذا الفرق. فيما يلي عبارات شائعة في الكلام اليومي. الكتابة هنا وجه من الوجوه المعتادة: الصوت يتغير قليلًا من مدينة إلى مدينة.",
      "فرانكونيا إداريًا تبع بافاريا، بس الفرنكوني والبافاري لهجتين مختلفين، والناس وخصوصًا الفرنكونيين كتير متمسكين بهالفرق. تحت في تعابير من الحكي اليومي. الكتابة هون شكل من الأشكال المعتادة: الصوت بيتغير شوي من مدينة لمدينة.",
      "فرانکۆنیا بەڕێوەبەرایەتی لە باڤاریایە، بەڵام فرانکۆنی و باڤاری دوو زاراوەی جیاوازن، و خەڵکی ناوچەکە، بەتایبەتی فرانکۆنییەکان، زۆر گرنگی بەم جیاوازییە دەدەن. لە خوارەوە دەستەواژەی ڕۆژانەن. نووسینەکە یەکێکە لە شێوە باوەکان: لە شارێکەوە بۆ شارێکی تر دەنگەکە کەمێک دەگۆڕێت.",
      "Frankonya idari olarak Bavyera’ya bağlı olsa da Frankonca ve Bavyeraca iki ayrı lehçedir ve özellikle Frankonyalılar bu farka çok önem verir. Aşağıda günlük dilden sık kullanılan ifadeler var. Yazım, yaygın biçimlerden biridir: ses şehirden şehre biraz değişir."
    ),
    compare: t(
      "Базовые фразы",
      "Базові фрази",
      "Grundlegende Sätze",
      "العبارات الأساسية",
      "الجمل الأساسية",
      "دەستەواژە سەرەکییەکان",
      "Temel cümleler"
    ),
    cols: {
      sit: t("Ситуация", "Ситуація", "Situation", "الموقف", "الموقف", "دۆخ", "Durum"),
      fr: t("Франконский", "Франконська", "Fränkisch", "الفرنكونية", "فرنكوني", "فرانکۆنی", "Frankonca"),
      ba: t("Баварский", "Баварська", "Bairisch", "البافارية", "بافاري", "باڤاری", "Bavyeraca"),
      mean: t("Значение", "Значення", "Bedeutung", "المعنى", "المعنى", "واتا", "Anlamı")
    },
    frH: t(
      "Чисто франконские выражения",
      "Чисто франконські вирази",
      "Rein fränkische Ausdrücke",
      "عبارات فرنكونية خالصة",
      "تعابير فرنكونية بحتة",
      "دەستەواژەی تەنها فرانکۆنی",
      "Yalnızca Frankonca ifadeler"
    ),
    frLead: t(
      "Франконский, особенно вокруг Нюрнберга, Бамберга и Шайнфельда, смягчает согласные: p становится b, t — d, а k — g. Это называют fränkische Konsonantenschwächung. Частица fei звучит почти в каждой фразе и усиливает смысл: «ведь», «между прочим», «кстати».",
      "Франконська, особливо навколо Нюрнберга, Бамберга і Шайнфельда, пом’якшує приголосні: p стає b, t — d, а k — g. Це називають fränkische Konsonantenschwächung. Частка fei звучить майже в кожній фразі і посилює сенс: «адже», «між іншим», «до речі».",
      "Vor allem um Nürnberg, Bamberg und Scheinfeld werden die Verschlusslaute weich: p wird zu b, t zu d und k zu g. Das heißt fränkische Konsonantenschwächung. Die Partikel fei steht fast in jedem Satz und verstärkt: übrigens, nämlich, doch.",
      "الفرنكونية، ولا سيما حول نورنبرغ وبامبرغ وشاينفلد، تليّن الحروف الانفجارية: p تصير b، وt تصير d، وk تصير g. يسمون ذلك fränkische Konsonantenschwächung. الأداة fei تكاد تدخل كل جملة وتقوّي المعنى، نحو «بالمناسبة» و«أصلًا».",
      "الفرنكوني، وخصوصًا حوالين نورنبرغ وبامبرغ وشاينفلد، بيليّن الحروف: p بتصير b، وt بتصير d، وk بتصير g. بيسموه fränkische Konsonantenschwächung. كلمة fei تقريبًا بكل جملة وبتقوّي المعنى، متل «بالمناسبة» و«أصلًا».",
      "فرانکۆنی، بەتایبەتی دەوروبەری نورنبێرگ و بامبێرگ و شاینفێلد، پیتی کپتاو نەرم دەکات: p دەبێتە b، t دەبێتە d، و k دەبێتە g. ئەمەیان پێ دەڵێن fränkische Konsonantenschwächung. ئامرازی fei لە نزیکەی هەموو ڕستەیەکدایە و واتا بەهێز دەکات: «بەڕاستی»، «بەم بۆنەیەوە».",
      "Frankonca, özellikle Nürnberg, Bamberg ve Scheinfeld çevresinde, ünsüzleri yumuşatır: p b olur, t d olur, k g olur. Buna fränkische Konsonantenschwächung denir. fei sözcüğü neredeyse her cümlede duyulur ve anlamı güçlendirir: «yani», «bu arada», «hani»."
    ),
    baH: t(
      "Чисто баварские выражения",
      "Чисто баварські вирази",
      "Rein bairische Ausdrücke",
      "عبارات بافارية خالصة",
      "تعابير بافارية بحتة",
      "دەستەواژەی تەنها باڤاری",
      "Yalnızca Bavyeraca ifadeler"
    ),
    baLead: t(
      "Баварский певучее и часто срезает окончания. Многие слова здесь — местная гордость: их узнают с первого слога и не путают с франконскими.",
      "Баварська співучіша і часто зрізає закінчення. Багато слів тут — місцева гордість: їх впізнають з першого складу і не плутають із франконськими.",
      "Bairisch klingt melodischer und kürzt die Endungen oft. Viele Wörter sind hier ein Stück Stolz: man erkennt sie an der ersten Silbe und verwechselt sie nicht mit dem Fränkischen.",
      "البافارية أكثر غناءً وكثيرًا ما تقصّر أواخر الكلمات. كثير من هذه الكلمات فخر محلي: تُعرف من المقطع الأول ولا تُخلط بالفرنكونية.",
      "البافاري أغنّى وكتير بيقصّر آخر الكلمة. كتير من هالكلمات فخر محلي: بينعرفوا من أول مقطع وما بينخلطوا مع الفرنكوني.",
      "باڤاری سەنگینترە و زۆرجار کۆتایی وشە کورت دەکاتەوە. زۆرێک لەم وشانە شانازیی ناوخۆیین: لە یەکەم بڕگەوە دەناسرێنەوە و لەگەڵ فرانکۆنی تێکەڵ نابن.",
      "Bavyeraca daha ezgilidir ve sonekleri sık sık kısaltır. Buradaki birçok kelime yerel bir gururdur: ilk heceden tanınır ve Frankonca ile karıştırılmaz."
    ),
    kaHBa: t("Koa Ahnung", "Koa Ahnung", "Koa Ahnung", "Koa Ahnung", "Koa Ahnung", "Koa Ahnung", "Koa Ahnung"),
    kaH: t("Ka Ahnung", "Ka Ahnung", "Ka Ahnung", "Ka Ahnung", "Ka Ahnung", "Ka Ahnung", "Ka Ahnung"),
    kaLead: t(
      "Ka Ahnung — классика в обоих регионах. В литературном немецком это keine Ahnung, «понятия не имею».",
      "Ka Ahnung — класика в обох регіонах. У літературній німецькій це keine Ahnung, «гадки не маю».",
      "Ka Ahnung ist in beiden Regionen klassisch. Hochdeutsch heißt es keine Ahnung.",
      "Ka Ahnung كلاسيكية في المنطقتين. بالفصحى keine Ahnung، أي «لا فكرة لدي».",
      "Ka Ahnung كلاسيك بالمنطقتين. بالفصحى keine Ahnung، يعني «ما عندي فكرة».",
      "Ka Ahnung لە هەردوو ناوچەدا کلاسیکە. بە ئەڵمانی ستاندارد keine Ahnungە، واتە «هیچم لەبارەوە نییە».",
      "Ka Ahnung iki bölgede de klasiktir. Standart Almancada keine Ahnung, yani «hiçbir fikrim yok»."
    ),
    kaFr: t(
      "Во Франконии чаще пишут Ka Ahnung, в беглой речи Ka Agnung или Ka Ahning: гласную «а» тянут мягко. Часто добавляют частицу fei: «I hob fei ka Ahnung!» — «Я, между прочим, понятия не имею».",
      "У Франконії частіше пишуть Ka Ahnung, у швидкій мові Ka Agnung або Ka Ahning: голосний «а» тягнуть м’яко. Часто додають частку fei: «I hob fei ka Ahnung!» — «Я, між іншим, гадки не маю».",
      "In Franken schreibt man meist Ka Ahnung, in flotter Rede Ka Agnung oder Ka Ahning: das a wird weich gedehnt. Oft kommt fei dazu: I hob fei ka Ahnung!",
      "في فرانكونيا تُكتب غالبًا Ka Ahnung، وفي الكلام السريع Ka Agnung أو Ka Ahning: يُمدّون حرف a برفق. وكثيرًا ما يضيفون fei: I hob fei ka Ahnung! أي «أنا بالمناسبة لا فكرة لدي».",
      "بفرانكونيا غالبًا بينكتب Ka Ahnung، وبالحكي السريع Ka Agnung أو Ka Ahning: بيمطّوا الـ a بنعومة. وكتير بيضيفوا fei: I hob fei ka Ahnung! يعني «أنا بالمناسبة ما عندي فكرة».",
      "لە فرانکۆنیا زۆرتر Ka Ahnung دەنووسرێت، لە قسەی خێرادا Ka Agnung یان Ka Ahning: دەنگی a بە نەرمی درێژ دەکرێتەوە. زۆرجار feiیشی پێوە دەنرێت: I hob fei ka Ahnung! واتە «من بەڕاستی هیچم لەبارەوە نییە».",
      "Frankonya’da çoğunlukla Ka Ahnung yazılır, hızlı konuşmada Ka Agnung ya da Ka Ahning denir: a yumuşakça uzatılır. Sık sık fei eklenir: «I hob fei ka Ahnung!», yani «Bu arada hiçbir fikrim yok»."
    ),
    kaBa: t(
      "В Баварии пишут Koa Ahnung: «а» становится дифтонгом «оа», «h» почти не слышно, в речи это звучит как «коа анунг».",
      "У Баварії пишуть Koa Ahnung: «а» стає дифтонгом «оа», «h» майже не чути, у мові це звучить як «коа анунґ».",
      "In Bayern schreibt man Koa Ahnung: aus a wird der Diphthong oa, das h hört man kaum, gesprochen etwa koa anung.",
      "في بافاريا تُكتب Koa Ahnung: تصير a مقطعًا oa، والـ h تكاد لا تُسمع، فتُنطق تقريبًا koa anung.",
      "ببافاريا بينكتب Koa Ahnung: الـ a بتصير oa، والـ h تقريبًا ما بينسمع، وبالنطق متل koa anung.",
      "لە باڤاریا Koa Ahnung دەنووسرێت: a دەبێتە oa، و h بەزۆری نابیسترێت، لە قسەدا وەک koa anung دەردەچێت.",
      "Bavyera’da Koa Ahnung yazılır: a, oa ikili ünlüsüne döner, h neredeyse duyulmaz, söylenişi yaklaşık koa anung’dur."
    ),
    knowH: t(
      "Как ещё сказать «не знаю»",
      "Як ще сказати «не знаю»",
      "Weitere Arten, „ich weiß es nicht“ zu sagen",
      "طرق أخرى لقول «لا أعرف»",
      "طرق تانية لتقول «ما بعرف»",
      "شێوازی تری وتنی «نازانی»",
      "«Bilmiyorum» demenin başka yolları"
    ),
    rows: [],
    fr: [],
    ba: [],
    know: []
  };

  var D = window.DIALEKT;

  D.rows = [
    { id: "dk01", sit: t("Приветствие", "Привітання", "Gruß", "تحية", "تحية", "سڵاو", "Selamlaşma"), fr: "Allmächd! / Grüß Gott / Servus", ba: "Servus / Griaß di / Griaß God", hd: "Hallo / Guten Tag", ru: "Привет / Здравствуйте", uk: "Привіт / Добрий день", ar: "مرحبًا", sy: "مرحبا", ku: "سڵاو", tr: "Merhaba / İyi günler" },
    { id: "dk02", frM: t("Пока / До свидания.", "Бувай / До побачення.", "Tschüss. / Auf Wiedersehen.", "إلى اللقاء.", "باي.", "خواحافیز.", "Hoşça kal / Hoşça kalın."), sit: t("Прощание", "Прощання", "Abschied", "وداع", "توديع", "ماڵاوایی", "Vedalaşma"), fr: "Ade!", ba: "Pfiat di! / Pfiat Eahna!", hd: "Tschüss. Pfiat di zur du-Form, Pfiat Eahna zur Sie-Form.", ru: "Пока / До свидания. Pfiat di — на «ты», Pfiat Eahna — на «вы».", uk: "Бувай / До побачення. Pfiat di — на «ти», Pfiat Eahna — на «ви».", ar: "إلى اللقاء. Pfiat di للمفرد المخاطب، وPfiat Eahna للاحترام.", sy: "باي. Pfiat di للمفرد، وPfiat Eahna للاحترام.", ku: "خواحافیز. Pfiat di بۆ «تۆ»، Pfiat Eahna بۆ ڕێز.", tr: "Hoşça kal / Hoşça kalın. Pfiat di «sen», Pfiat Eahna «siz» içindir." },
    { id: "dk03", sit: t("Высшая похвала", "Найвища похвала", "Höchstes Lob", "أعلى مدح", "أقوى مديح", "بەرزترین ستایش", "En büyük övgü"), fr: "Bassd scho.", ba: "Basst scho.", hd: "Wörtlich „es passt schon“, gemeint ist: ausgezeichnet.", ru: "«Нормально» — на деле «отлично, лучше не бывает».", uk: "«Нормально» — насправді «чудово, краще не буває».", ar: "حرفيًا «مناسب»، والمقصود «ممتاز، لا أفضل من ذلك».", sy: "حرفيًا «ماشي الحال»، والمقصود «ممتاز، أحسن من هيك ما في».", ku: "بە پیتی «باشە»، مەبەست «نایابە، لەمە باشتر نییە».", tr: "«Fena değil»; aslında «harika, daha iyisi olmaz» demektir." },
    { id: "dk04", sit: t("Удивление", "Здивування", "Überraschung", "دهشة", "استغراب", "سەرسوڕمان", "Şaşırma"), fr: "Allmächd (na)!", ba: "Sakra! / Mei! / Zefix!", hd: "Mein Gott! / Donnerwetter! / Verflixt!", ru: "Боже мой! / Вот это да! / Чёрт побери!", uk: "Боже мій! / Оце так! / От халепа!", ar: "يا إلهي! / يا للعجب! / تباً!", sy: "يا إلهي! / شو هاد! / لعنة!", ku: "ئەی خودایە! / ئەمە چییە! / نەفرەت!", tr: "Aman Tanrım! / Vay canına! / Lanet olsun!" },
    { id: "dk05", sit: t("Всё равно", "Все одно", "Gleichgültig", "لا يهم", "ما بيفرق", "گرنگ نییە", "Fark etmez"), fr: "Des is mer worschd.", ba: "Des is ma wurscht.", hd: "Das ist mir wurst. Gemeint: das ist mir egal.", ru: "Мне всё равно. Буквально «мне колбаса».", uk: "Мені все одно. Буквально «мені ковбаса».", ar: "لا يهمني. حرفيًا «هذا سجق بالنسبة لي».", sy: "ما بيفرق معي. حرفيًا «هاد سجق إلي».", ku: "گرنگ نییە بۆم. بە پیتی «ئەمە گۆشتە بۆ من».", tr: "Bana fark etmez. Kelimesi kelimesine «bana sosis»." },
    { id: "dk06", sit: t("Немного", "Трохи", "Ein bisschen", "قليل", "شوي", "کەمێک", "Biraz"), fr: "a weng", ba: "a bisserl", hd: "ein wenig / ein bisschen", ru: "немного, чуть-чуть", uk: "трохи, трішки", ar: "قليلًا", sy: "شوي", ku: "کەمێک", tr: "biraz, azıcık" },
    { id: "dk07", frM: t("Seidla — пол-литра.", "Seidla — пів літра.", "Seidla: ein halber Liter.", "Seidla نصف لتر.", "Seidla نص لتر.", "Seidla نیو لیترە.", "Seidla yarım litre."), baM: t("Maß — литр, Hoibe — пол-литра.", "Maß — літр, Hoibe — пів літра.", "Maß: ein Liter. Hoibe: ein halber Liter.", "Maß لتر، وHoibe نصف لتر.", "Maß لتر، وHoibe نص لتر.", "Maß لیترێکە، Hoibe نیو لیترە.", "Maß bir litre, Hoibe yarım litre."), sit: t("Мера пива", "Міра пива", "Biermenge", "مقدار البيرة", "مقدار البيرة", "پێوانەی بیرە", "Bira ölçüsü"), fr: "a Seidla", ba: "a Maß / a Hoibe", hd: "Seidla: ein halber Liter. Maß: ein Liter. Hoibe: ein halber Liter.", ru: "Seidla — пол-литра. Maß — литр, Hoibe — пол-литра.", uk: "Seidla — пів літра. Maß — літр, Hoibe — пів літра.", ar: "Seidla نصف لتر. Maß لتر، وHoibe نصف لتر.", sy: "Seidla نص لتر. Maß لتر، وHoibe نص لتر.", ku: "Seidla نیو لیترە. Maß لیترێکە، Hoibe نیو لیترە.", tr: "Seidla yarım litre. Maß bir litre, Hoibe yarım litre." },
    { id: "dk08", sit: t("Папа", "Тато", "Vater", "أب", "بابا", "باوک", "Baba"), fr: "der Babba", ba: "da Vadda", hd: "der Papa / der Vater", ru: "папа", uk: "тато", ar: "أبي", sy: "بابا", ku: "باوک", tr: "baba" },
    { id: "dk09", sit: t("Девушка", "Дівчина", "Mädchen", "فتاة", "بنت", "کچ", "Kız"), fr: "a Mädla", ba: "a Madl", hd: "ein Mädchen", ru: "девушка", uk: "дівчина", ar: "فتاة", sy: "بنت", ku: "کچ", tr: "kız" },
    { id: "dk10", sit: t("Парень", "Хлопець", "Junge", "فتى", "شب", "کوڕ", "Erkek çocuk"), fr: "a Bou", ba: "a Bua", hd: "ein Junge", ru: "парень, мальчик", uk: "хлопець", ar: "فتى", sy: "شب", ku: "کوڕ", tr: "oğlan, erkek çocuk" },
    { id: "dk11", sit: t("Отрицание", "Заперечення", "Verneinung", "نفي", "نفي", "نەرێ", "Olumsuzluk"), fr: "net", ba: "ned", hd: "nicht", ru: "не", uk: "не", ar: "لا / ليس", sy: "مو", ku: "نا", tr: "değil, -me" },
    { id: "dk12", sit: t("Хорошо", "Добре", "Gut", "جيد", "منيح", "باش", "İyi"), fr: "gud", ba: "guad", hd: "gut", ru: "хорошо, хороший", uk: "добре, хороший", ar: "جيد", sy: "منيح", ku: "باش", tr: "iyi" },
    { id: "dk13", sit: t("Маленький", "Малий", "Klein", "صغير", "صغير", "بچووک", "Küçük"), fr: "klaa", ba: "kloa", hd: "klein", ru: "маленький", uk: "маленький", ar: "صغير", sy: "صغير", ku: "بچووک", tr: "küçük" },
    { id: "dk14", sit: t("Булочка", "Булочка", "Brötchen", "كعكة خبز", "قرص", "نانە", "Küçük ekmek"), fr: "a Weggla", ba: "a Semmel", hd: "ein Brötchen", ru: "булочка", uk: "булочка", ar: "خبز صغير", sy: "قرص خبز", ku: "نانە", tr: "küçük ekmek" },
    { id: "dk15", sit: t("Конечно", "Авжеж", "Natürlich", "طبعًا", "طبعًا", "بێگومان", "Elbette"), fr: "Freilich!", ba: "Freili!", hd: "natürlich! / selbstverständlich!", ru: "конечно, разумеется", uk: "авжеж, звичайно", ar: "طبعًا", sy: "طبعًا", ku: "بێگومان", tr: "elbette, tabii ki" },
    { id: "dk16", sit: t("Правда ведь?", "Правда ж?", "Nicht wahr?", "أليس كذلك؟", "مو هيك؟", "وا نییە؟", "Değil mi?"), fr: "Gell?", ba: "Gel?", hd: "nicht wahr? / oder?", ru: "не так ли?, правда ведь?", uk: "чи не так?, правда ж?", ar: "أليس كذلك؟", sy: "مو هيك؟", ku: "وا نییە؟", tr: "değil mi?, öyle değil mi?" },
    { id: "dk17", sit: t("Не знаю", "Не знаю", "Ich weiß es nicht", "لا أعرف", "ما بعرف", "نازانی", "Bilmiyorum"), fr: "Waaß i net.", ba: "Woaß i ned.", hd: "Ich weiß es nicht.", ru: "Я не знаю.", uk: "Я не знаю.", ar: "لا أعرف.", sy: "ما بعرف.", ku: "نازانی.", tr: "Bilmiyorum." },
    { id: "dk18", sit: t("Сегодня", "Сьогодні", "Heute", "اليوم", "اليوم", "ئەمڕۆ", "Bugün"), fr: "heid", ba: "heit", hd: "heute", ru: "сегодня", uk: "сьогодні", ar: "اليوم", sy: "اليوم", ku: "ئەمڕۆ", tr: "bugün" },
    { id: "dk19", sit: t("Домой", "Додому", "Nach Hause", "إلى البيت", "عالبيت", "بۆ ماڵەوە", "Eve"), fr: "hääm", ba: "hoam", hd: "heim / nach Hause", ru: "домой", uk: "додому", ar: "إلى البيت", sy: "عالبيت", ku: "بۆ ماڵەوە", tr: "eve" },
    { id: "dk20", sit: t("Что-то", "Щось", "Etwas", "شيء", "شي", "شتێک", "Bir şey"), fr: "ebbes", ba: "eppas", hd: "etwas", ru: "что-то", uk: "щось", ar: "شيء ما", sy: "شي", ku: "شتێک", tr: "bir şey" },
    { id: "dk21", sit: t("Кто-то", "Хтось", "Jemand", "أحد", "حدا", "کەسێک", "Biri"), fr: "ebber", ba: "ebba", hd: "jemand", ru: "кто-то", uk: "хтось", ar: "أحد ما", sy: "حدا", ku: "کەسێک", tr: "biri" },
    { id: "dk22", sit: t("Уже не", "Вже не", "Nicht mehr", "لم يعد", "ما عاد", "ئیتر نا", "Artık değil"), fr: "nimmer", ba: "nimmer", hd: "nicht mehr", ru: "больше не, уже не", uk: "більше не, вже не", ar: "لم يعد", sy: "ما عاد", ku: "ئیتر نا", tr: "artık değil" },
    { id: "dk23", sit: t("Скоро", "Скоро", "Gleich", "قريبًا", "هلأ", "ئێستا", "Birazdan"), fr: "glei", ba: "glei", hd: "gleich / bald", ru: "скоро, вот-вот", uk: "скоро, от-от", ar: "حالاً / قريبًا", sy: "هلأ / بعد شوي", ku: "ئێستا / دوایی", tr: "birazdan, yakında" }
  ];

  D.fr = [
    { id: "df01", de: "Allmächd!", hd: "Von Allmächtiger. Der fränkische Allzweck-Ausruf: Staunen, Freude, Schreck, Enttäuschung.", ru: "От Allmächtiger, «Всемогущий». Главное слово-универсал во Франконии: от лёгкого удивления и восторга до ужаса и разочарования.", uk: "Від Allmächtiger, «Всемогутній». Головне слово-універсал у Франконії: від легкого здивування й захвату до жаху й розчарування.", ar: "من Allmächtiger، «القدير». الكلمة الجامعة في فرانكونيا: من الدهشة الخفيفة والإعجاب إلى الفزع وخيبة الأمل.", sy: "من Allmächtiger، «القدير». الكلمة يلي بتلبّق لكل شي بفرانكونيا: من استغراب خفيف وانبهار لحد الخوف وخيبة الأمل.", ku: "لە Allmächtiger، «بەتوانا». وشەی گشتیی فرانکۆنیایە: لە سەرسوڕمانی سووک و خۆشحاڵییەوە تا ترس و نیومێدی.", tr: "Allmächtiger, yani «Her şeye gücü yeten» sözünden. Frankonya’nın her yere uyan ünlemi: hafif şaşkınlık ve sevinçten korku ve hayal kırıklığına kadar." },
    { id: "df02", de: "Des is fei wergli wahr!", hd: "Das ist übrigens wirklich wahr. fei verstärkt: übrigens, nämlich.", ru: "«Это, между прочим, чистая правда». Частица fei усиливает: «ведь», «между прочим», «кстати».", uk: "«Це, між іншим, чиста правда». Частка fei посилює: «адже», «між іншим», «до речі».", ar: "«هذه بالمناسبة حقيقة خالصة». الأداة fei تقوّي الكلام: «أصلًا»، «بالمناسبة».", sy: "«هاد بالمناسبة حقيقة». كلمة fei بتقوّي الحكي: «أصلًا»، «بالمناسبة».", ku: "«ئەمە بەڕاستی ڕاستییەکی پوختە». fei واتا بەهێز دەکات: «بەڕاستی»، «بەم بۆنەیەوە».", tr: "«Bu arada, bu gerçekten doğru». fei anlamı güçlendirir: «yani», «bu arada», «hani»." },
    { id: "df03", de: "Schau mer mal, dann seh mer scho.", hd: "Schauen wir mal, dann sehen wir schon. Wir werden sehen.", ru: "«Поживём — увидим». Буквально: «посмотрим, тогда и увидим».", uk: "«Поживемо — побачимо». Буквально: «подивимось, тоді й побачимо».", ar: "«سنرى». حرفيًا: «لننظر، وعندها سنرى».", sy: "«منشوف». حرفيًا: «خلينا نشوف، وبعدين منعرف».", ku: "«دەبینین». بە پیتی: «با بڕوانین، ئینجا دەبینین».", tr: "«Bekleyelim, görürüz». Kelimesi kelimesine: «bir bakalım, o zaman görürüz»." },
    { id: "df04", de: "a weng", ex: "Gib mer mal a weng Wasser.", hd: "ein wenig. Gib mir mal ein wenig Wasser.", ru: "Немного, чуть-чуть, вместо ein wenig. «Gib mer mal a weng Wasser» — «Дай-ка мне немного воды».", uk: "Трохи, замість ein wenig. «Gib mer mal a weng Wasser» — «Дай-но мені трохи води».", ar: "قليل، بدل ein wenig. «Gib mer mal a weng Wasser» أي «أعطني قليلًا من الماء».", sy: "شوي، بدل ein wenig. «Gib mer mal a weng Wasser» يعني «عطيني شوي مي».", ku: "کەمێک، لە جیاتی ein wenig. «Gib mer mal a weng Wasser» واتە «کەمێک ئاوم بدەرێ».", tr: "Biraz, azıcık; ein wenig yerine. «Gib mer mal a weng Wasser»: «Bana biraz su ver»." },
    { id: "df05", de: "a wengala", hd: "ein winziges bisschen, Verkleinerung von a weng.", ru: "Совсем чуть-чуть. Уменьшительное от a weng.", uk: "Зовсім трішки. Зменшувальне від a weng.", ar: "مقدار ضئيل جدًا. تصغير a weng.", sy: "شوي صغيرة. تصغير a weng.", ku: "زۆر کەم. بچووککراوەی a weng.", tr: "Azıcık, birazcık. a weng sözünün küçültmesi." },
    { id: "df06", de: "Gell?", hd: "nicht wahr? Steht am Satzende.", ru: "Не так ли? Правда ведь? Стоит в конце фразы.", uk: "Чи не так? Правда ж? Стоїть у кінці фрази.", ar: "أليس كذلك؟ تأتي في آخر الجملة.", sy: "مو هيك؟ بتيجي بآخر الجملة.", ku: "وا نییە؟ لە کۆتایی ڕستە دێت.", tr: "Değil mi? Cümlenin sonunda durur." },
    { id: "df07", de: "Freilich!", hd: "natürlich! selbstverständlich!", ru: "Конечно! Разумеется!", uk: "Авжеж! Звичайно!", ar: "طبعًا! بالتأكيد!", sy: "طبعًا! أكيد!", ku: "بێگومان! دڵنیابە!", tr: "Elbette! Tabii ki!" },
    { id: "df08", de: "Fei ned!", hd: "Bloß nicht! fei verstärkt das Verbot.", ru: "«Вот уж нет» или «не вздумай». fei здесь усиливает запрет.", uk: "«Оце вже ні» або «не здумай». fei тут посилює заборону.", ar: "«أبدًا» أو «إياك». هنا fei تقوّي النهي.", sy: "«أبدًا» أو «لا تتجرّأ». هون fei بتقوّي المنع.", ku: "«هەرگیز نا» یان «مەیکە». لێرە fei قەدەغە بەهێز دەکات.", tr: "«Sakın ha» ya da «kesinlikle hayır». fei burada yasağı güçlendirir." },
    { id: "df09", de: "Bassd scho, gell?", hd: "Es passt schon, nicht wahr? Gemeint ist höchstes Lob.", ru: "«Нормально, правда?» На деле это высшая похвала: лучше не бывает.", uk: "«Нормально, правда?» Насправді це найвища похвала: краще не буває.", ar: "«مناسب، أليس كذلك؟» والمقصود أعلى مدح.", sy: "«ماشي، مو هيك؟» والمقصود أقوى مديح.", ku: "«باشە، وا نییە؟» مەبەست بەرزترین ستایشە.", tr: "«Fena değil, değil mi?» Aslında en büyük övgüdür: daha iyisi olmaz." },
    { id: "df10", de: "Drei im Weggla", hd: "Drei Nürnberger Bratwürste im Brötchen. Weggla ist das fränkische Brötchen.", ru: "Три нюрнбергские колбаски в булочке. Классическая еда Нюрнберга. Weggla — франконская булочка.", uk: "Три нюрнберзькі ковбаски в булочці. Класична їжа Нюрнберга. Weggla — франконська булочка.", ar: "ثلاث نقانق نورنبرغ في خبزة. أكلة نورنبرغ الكلاسيكية. Weggla هي الخبزة الفرنكونية.", sy: "ثلاث سجقات نورنبرغ بقرص. أكلة نورنبرغ الكلاسيكية. Weggla هي القرص الفرنكوني.", ku: "سێ گۆشتی برژاوی نورنبێرگ لە نانەدا. خواردنی کلاسیکی نورنبێرگە. Weggla نانەی فرانکۆنییە.", tr: "Küçük ekmek içinde üç Nürnberg sosisi. Nürnberg’in klasik yiyeceği. Weggla, Frankonya’nın küçük ekmeğidir." },
    { id: "df11", de: "das Schäufele", hd: "Gebratene Schweineschulter, ein festliches fränkisches Gericht.", ru: "Свиная лопатка. Праздничное франконское блюдо, часто с клёцками.", uk: "Свиняча лопатка. Святкова франконська страва, часто з кльоцками.", ar: "كتف خنزير مشوي. طبخة فرنكونية للأعياد، غالبًا مع الزلابية.", sy: "كتف خنزير. أكلة فرنكونية للأعياد، غالبًا مع الزلابية.", ku: "شانی بەراز. خواردنی ئاهەنگی فرانکۆنییە، زۆرجار لەگەڵ کلۆتسکە.", tr: "Fırınlanmış domuz kürek eti. Frankonya’nın bayram yemeği, çoğunlukla hamur köftesiyle." },
    { id: "df12", de: "Vergelts Gott!", hd: "Vergelte es Gott. Ein herzliches Danke, vor allem im katholischen Franken. In Bayern hört man es auch.", ru: "«Да воздаст Бог». Обычное тёплое спасибо, особенно в католической Франконии. В Баварии тоже встречается.", uk: "«Хай Бог віддячить». Звичайне тепле дякую, особливо в католицькій Франконії. У Баварії теж трапляється.", ar: "«جزاك الله». شكر دافئ شائع، خصوصًا في فرانكونيا الكاثوليكية. يُسمع في بافاريا أيضًا.", sy: "«الله يجازيك». شكر دافي شائع، وخصوصًا بفرانكونيا الكاثوليكية. ببافاريا كمان بينسمع.", ku: "«خوا پاداشتت بداتەوە». سوپاسی گەرمە، بەتایبەتی لە فرانکۆنیای کاسۆلیکیدا. لە باڤاریاش دەبیسترێت.", tr: "«Tanrı karşılığını versin». Özellikle Katolik Frankonya’da içten bir teşekkür. Bavyera’da da duyulur." },
    { id: "df13", de: "I bin vo Nämberch.", hd: "Ich bin aus Nürnberg. Nämberch ist der fränkische Name der Stadt.", ru: "«Я из Нюрнберга». Nämberch — франконское имя города.", uk: "«Я з Нюрнберга». Nämberch — франконська назва міста.", ar: "«أنا من نورنبرغ». Nämberch هو الاسم الفرنكوني للمدينة.", sy: "«أنا من نورنبرغ». Nämberch هو الاسم الفرنكوني للمدينة.", ku: "«من لە نورنبێرگم». Nämberch ناوی فرانکۆنیی شارەکەیە.", tr: "«Ben Nürnbergliyim». Nämberch şehrin Frankonca adıdır." },
    { id: "df14", de: "Des gähd fei net.", hd: "Das geht übrigens nicht. So wird das nichts.", ru: "«Так, между прочим, не пойдёт».", uk: "«Так, між іншим, не вийде».", ar: "«هكذا بالمناسبة لا يجوز».", sy: "«هيك بالمناسبة ما بمشي».", ku: "«بەم شێوەیە بەڕاستی ناڕوات».", tr: "«Bu arada, böyle olmaz»." },
    { id: "df15", de: "Schee war's!", hd: "Schön war es. Sagt man beim Abschied nach einem Treffen.", ru: "«Было здорово». Так говорят на прощание после встречи.", uk: "«Було гарно». Так кажуть на прощання після зустрічі.", ar: "«كان جميلًا». تُقال عند الوداع بعد لقاء.", sy: "«كانت حلوة». بينقالوا وقت الوداع بعد اللمة.", ku: "«جوان بوو». لە ماڵاوایی دوای کۆبوونەوە دەوترێت.", tr: "«Çok güzeldi». Buluşmadan sonra vedalaşırken söylenir." },
    { id: "df16", de: "Wos machstn?", hd: "Was machst du denn?", ru: "«Что делаешь?» n на конце — частица denn.", uk: "«Що робиш?» n у кінці — частка denn.", ar: "«ماذا تفعل؟» الـ n في الآخر أداة denn.", sy: "«شو عم تعمل؟» الـ n بالآخر أداة denn.", ku: "«چی دەکەیت؟» nی کۆتایی ئامرازی dennە.", tr: "«Ne yapıyorsun?» Sondaki n, denn sözcüğüdür." },
    { id: "df17", de: "I hob fei ka Ahnung!", hd: "Ich habe übrigens keine Ahnung.", ru: "«Я, между прочим, понятия не имею».", uk: "«Я, між іншим, гадки не маю».", ar: "«أنا بالمناسبة لا فكرة لدي».", sy: "«أنا بالمناسبة ما عندي فكرة».", ku: "«من بەڕاستی هیچم لەبارەوە نییە».", tr: "«Bu arada hiçbir fikrim yok»." }
  ];

  D.ba = [
    { id: "db01", de: "Mia san mia.", hd: "Wir sind wir. Der inoffizielle Wahlspruch Bayerns: Selbstbewusstsein und Stolz auf die eigenen Traditionen.", ru: "«Мы — это мы». Неофициальный девиз Баварии: уверенность в себе, гордость за свои традиции и независимость.", uk: "«Ми — це ми». Неофіційне гасло Баварії: впевненість у собі, гордість за свої традиції і незалежність.", ar: "«نحن نحن». الشعار غير الرسمي لبافاريا: ثقة بالنفس وفخر بالتقاليد والاستقلال.", sy: "«نحنا نحنا». الشعار غير الرسمي لبافاريا: ثقة بالنفس وفخر بالتقاليد والاستقلال.", ku: "«ئێمە ئێمەین». دروشمی نافەرمی باڤاریایە: متمانە بە خۆ، شانازی بە نەریت و سەربەخۆیی.", tr: "«Biz biziz». Bavyera’nın resmî olmayan sloganı: özgüven, geleneklerle gurur ve bağımsızlık." },
    { id: "db02", de: "O'zapft is!", hd: "Angezapft ist es! Der Satz zum ersten Fass auf dem Oktoberfest. Im Alltag: jetzt geht es los.", ru: "«Откупорено!» Главная фраза Октоберфеста: так говорят, вбивая кран в первую бочку. В быту — когда дело пошло или праздник начался.", uk: "«Відкорковано!» Головна фраза Октоберфесту: так кажуть, забиваючи кран у першу бочку. У побуті — коли справа пішла або свято почалося.", ar: "«فُتح البرميل!» عبارة أكتوبرفست حين يُدق الحنفية في أول برميل. في الحياة: بدأ الأمر أو بدأ العيد.", sy: "«انفتح!» جملة أكتوبرفست لما يدقوا الحنفية بأول برميل. بالحياة: بلشت الشغلة أو بلش العيد.", ku: "«کرایەوە!» دەستەواژەی ئۆکتۆبەرفێستە کاتێک شیر دەدەنە یەکەم بەرمیل. لە ژیاندا: کارەکە ڕۆیشت یان ئاهەنگ دەستی پێکرد.", tr: "«Fıçı açıldı!» Oktoberfest’in baş cümlesi: ilk fıçıya musluk çakılırken söylenir. Günlük dilde: iş başladı, eğlence başladı." },
    { id: "db03", de: "I mog di.", hd: "Ich mag dich. Je nach Lage auch: ich hab dich lieb.", ru: "«Ты мне нравишься» или «я тебя люблю» — по ситуации.", uk: "«Ти мені подобаєшся» або «я тебе люблю» — за ситуацією.", ar: "«تعجبني» أو «أحبك»، حسب السياق.", sy: "«بتعجبني» أو «بحبك»، حسب الموقف.", ku: "«پێم خۆشی» یان «خۆشم دەوێیت»، بەپێی دۆخ.", tr: "Duruma göre «senden hoşlanıyorum» ya da «seni seviyorum»." },
    { id: "db04", de: "I hob di gern.", hd: "Ich hab dich gern. Wärmer und weicher als ein direktes I mog di.", ru: "«Ты мне дорог». Мягче, чем I mog di: тепло, без обязательного громкого признания.", uk: "«Ти мені дорогий». М’якше за I mog di: тепло, без обов’язкового гучного зізнання.", ar: "«أنت عزيز علي». ألين من I mog di: دفء بلا تصريح صاخب.", sy: "«إنت غالي علي». أنعم من I mog di: دفء من دون تصريح قوي.", ku: "«لات پێ گرنگە». نەرمترە لە I mog di: گەرمییە، بێ ناچارکردنی دانپێدانانی بەرز.", tr: "«Seni severim». I mog di sözünden daha yumuşak: sıcak, büyük bir itiraf olmadan." },
    { id: "db05", de: "Schmarrn!", ex: "Red koan Schmarrn!", hd: "Unsinn. Red keinen Schmarrn: red keinen Unsinn.", ru: "Ерунда, чепуха. «Red koan Schmarrn!» — «Не неси чепуху».", uk: "Дурниця. «Red koan Schmarrn!» — «Не неси дурниць».", ar: "هراء. «Red koan Schmarrn!» أي «لا تتكلم هراء».", sy: "حكي فاضي. «Red koan Schmarrn!» يعني «ما تحكي هبل».", ku: "پووچەڵ. «Red koan Schmarrn!» واتە «پووچەڵ مەڵێ».", tr: "Saçmalık. «Red koan Schmarrn!»: «Saçmalama»." },
    { id: "db06", de: "a Gaudi", ex: "Des war a Gaudi!", hd: "ein Spaß, ein Vergnügen. Des war a Gaudi: das war lustig.", ru: "Веселье, забава. «Des war a Gaudi!» — «Вот это было весело».", uk: "Веселощі, забава. «Des war a Gaudi!» — «Оце було весело».", ar: "مرح وتسلية. «Des war a Gaudi!» أي «كان هذا ممتعًا».", sy: "فرفشة. «Des war a Gaudi!» يعني «كانت كتير حلوة».", ku: "خۆشی و یاری. «Des war a Gaudi!» واتە «زۆر خۆش بوو».", tr: "Eğlence. «Des war a Gaudi!»: «Çok eğlenceliydi»." },
    { id: "db07", de: "der Spezl", hd: "der enge Freund, der Kumpel.", ru: "Близкий друг, приятель.", uk: "Близький друг, приятель.", ar: "صديق مقرب.", sy: "رفيق قريب.", ku: "هاوڕێی نزیک.", tr: "Yakın arkadaş, dost." },
    { id: "db08", de: "die Brotzeit", hd: "Die bairische Jause: Brot, Wurst, Käse, Rettich und Bier. Das Wort kennt man in Franken auch.", ru: "Традиционный баварский перекус: хлеб, колбаски, сыр, редис и пиво. Слово знают и во Франконии.", uk: "Традиційний баварський перекус: хліб, ковбаски, сир, редиска і пиво. Слово знають і у Франконії.", ar: "وجبة بافارية خفيفة: خبز ونقانق وجبن وفجل وبيرة. الكلمة معروفة في فرانكونيا أيضًا.", sy: "سناك بافاري: خبز وسجق وجبنة وفجل وبيرة. الكلمة معروفة بفرانكونيا كمان.", ku: "نانەوانەی باڤاری: نان، گۆشت، پەنیر، تورووب و بیرە. وشەکە لە فرانکۆنیاش ناسراوە.", tr: "Geleneksel Bavyera atıştırması: ekmek, sosis, peynir, turp ve bira. Kelime Frankonya’da da bilinir." },
    { id: "db09", de: "a Maß", ex: "a Hoibe", hd: "eine Maß: ein Liter Bier. Eine Hoibe: ein halber Liter.", ru: "Литр пива. Пол-литра — a Hoibe.", uk: "Літр пива. Пів літра — a Hoibe.", ar: "لتر من البيرة. نصف اللتر هو a Hoibe.", sy: "لتر بيرة. نص اللتر هو a Hoibe.", ku: "لیترێک بیرە. نیو لیتر a Hoibeیە.", tr: "Bir litre bira. Yarım litre: a Hoibe." },
    { id: "db10", de: "Habedere!", hd: "Habe die Ehre. Gruß und Abschied zugleich.", ru: "«Моё почтение», от habe die Ehre. И привет, и прощание.", uk: "«Моя пошана», від habe die Ehre. І привітання, і прощання.", ar: "«تشريف»، من habe die Ehre. تحية ووداع معًا.", sy: "«تشريف»، من habe die Ehre. تحية ووداع مع بعض.", ku: "«ڕێزتان هەبێت»، لە habe die Ehre. هەم سڵاوە هەم ماڵاوایی.", tr: "«Saygılar», habe die Ehre sözünden. Hem selam hem veda." },
    { id: "db11", de: "An Guadn!", hd: "Einen Guten. Guten Appetit, manchmal auch ein Gruß.", ru: "«Приятного», от einen Guten. Так желают аппетита и иногда здороваются.", uk: "«Смачного», від einen Guten. Так бажають апетиту і часом вітаються.", ar: "«بالهنا»، من einen Guten. دعاء بشهية، وأحيانًا تحية.", sy: "«صحة»، من einen Guten. دعوة بالهنا، وأحيانًا تحية.", ku: "«بە خێر»، لە einen Guten. هیوای ئارەزووی خواردنە، هەندێکجار سڵاویشە.", tr: "«Afiyet olsun», einen Guten sözünden. Bazen selam olarak da söylenir." },
    { id: "db12", de: "Mahlzeit!", hd: "Mittagsgruß in Süddeutschland, in Bayern ganz alltäglich. In Franken hört man es auch.", ru: "В обед заменяет приветствие. По всей южной Германии так говорят, в Баварии это обычное дело. Во Франконии тоже слышно.", uk: "У обід замінює привітання. Так кажуть по всій південній Німеччині, у Баварії це звичайна річ. У Франконії теж чути.", ar: "تحية الظهر في جنوب ألمانيا، وفي بافاريا أمر يومي. تُسمع في فرانكونيا أيضًا.", sy: "تحية الظهر بجنوب ألمانيا، وببافاريا شي يومي. بفرانكونيا كمان بينسمع.", ku: "سڵاوی نیوەڕۆ لە باشووری ئەڵمانیا، لە باڤاریا ئاساییە. لە فرانکۆنیاش دەبیسترێت.", tr: "Öğle vaktinde selam yerine geçer. Bütün Güney Almanya’da söylenir, Bavyera’da çok olağandır. Frankonya’da da duyulur." },
    { id: "db13", de: "Host mi?", hd: "Hast du mich? Gemeint: hast du verstanden?", ru: "«Понял?» Буквально «ты меня имеешь?».", uk: "«Зрозумів?» Буквально «ти мене маєш?».", ar: "«فهمت؟» حرفيًا «هل تملكني؟».", sy: "«فهمت؟» حرفيًا «ممسكني؟».", ku: "«تێگەیشتی؟» بە پیتی «هەتمە؟».", tr: "«Anladın mı?» Kelimesi kelimesine «beni tuttun mu?»." },
    { id: "db14", de: "Pack ma's!", hd: "Packen wir es an. Los, das schaffen wir.", ru: "«Давай, сделаем это».", uk: "«Нумо, зробимо це».", ar: "«هيا، لننجز ذلك».", sy: "«يلا، منعملها».", ku: "«با بیکەین».", tr: "«Hadi, yapalım şunu»." },
    { id: "db15", de: "Geh weida!", hd: "Geh weiter. Ansporn oder Unglaube: ach, komm.", ru: "«Да ладно» или «продолжай». И подбадривание, и недоверие.", uk: "«Та ну» або «давай далі». І підбадьорення, і недовіра.", ar: "«تابع» أو «يا رجل». تشجيع أو عدم تصديق.", sy: "«كمل» أو «يا زلمة». تشجيع أو ما مصدق.", ku: "«بەردەوام بە» یان «باوەڕ ناکەم». هەم هاندانییە هەم بڕوا نەکردن.", tr: "«Hadi canım» ya da «devam et». Hem yüreklendirme hem inanmama." },
    { id: "db16", de: "Schleich di!", hd: "Scher dich weg. Auch: erzähl mir nichts.", ru: "«Проваливай» или «да ну тебя». Буквально «уползи».", uk: "«Забирайся» або «та ну тебе». Буквально «повзи геть».", ar: "«انصرف» أو «دعك من هذا». حرفيًا «تسلل».", sy: "«روح من هون» أو «بلاها». حرفيًا «انسلّ».", ku: "«بڕۆ» یان «واز لێ بهێنە». بە پیتی «خۆت بکشێنە».", tr: "«Defol» ya da «bırak bu işleri». Kelimesi kelimesine «sıvış»." },
    { id: "db17", de: "Jo mei.", hd: "Tja. Ein Seufzer: da ist nichts zu machen.", ru: "«Ну что ж». Вздох: сделать уже ничего нельзя.", uk: "«Ну що ж». Зітхання: вже нічого не вдієш.", ar: "«ما العمل». تنهيدة: لم يعد هناك ما يُفعل.", sy: "«شو بدنا نعمل». تنهيدة: ما ضل شي نعمله.", ku: "«ئەی چی». هەناسەیەک: ئیتر هیچ ناکرێت.", tr: "«Ne yapalım». Bir iç çekiş: yapacak bir şey yok." },
    { id: "db18", de: "Sauber!", hd: "Sauber gemacht. Lob: ausgezeichnet, nicht nur über das Putzen.", ru: "«Чисто сработано», «отлично». Похвала, не только про уборку.", uk: "«Чисто зроблено», «чудово». Похвала, не лише про прибирання.", ar: "«عمل نظيف»، «ممتاز». مدح، لا يقتصر على التنظيف.", sy: "«شغل نظيف»، «ممتاز». مديح، مو بس عن التنظيف.", ku: "«پاک کراوە»، «نایاب». ستایشە، تەنها بۆ پاککردنەوە نییە.", tr: "«Tertemiz iş», «harika». Övgüdür, yalnızca temizlik için söylenmez." },
    { id: "db19", de: "grantig", hd: "mürrisch, schlecht gelaunt.", ru: "Ворчливый, не в духе.", uk: "Буркітливий, не в гуморі.", ar: "عابس، في مزاج سيئ.", sy: "مكشّر، مو مبسوط.", ku: "تووڕە، بێزار.", tr: "Huysuz, keyfi kaçık." },
    { id: "db20", de: "Servus beinand!", hd: "Servus beieinander. Ein Gruß an die ganze Runde.", ru: "«Всем привет». Когда здороваются сразу со всей компанией.", uk: "«Усім привіт». Коли вітаються одразу з усією компанією.", ar: "«مرحبًا بالجميع». حين يُحى الجمع كله دفعة واحدة.", sy: "«مرحبا بالكل». لما يسلموا على كل الشلة مع بعض.", ku: "«سڵاو لە هەمووتان». کاتێک یەکجار سڵاو لە هەموو کۆمەڵەکە دەکرێت.", tr: "«Herkese merhaba». Bütün topluluğa birden selam verirken." },
    { id: "db21", de: "Griaß di God!", hd: "Grüß dich Gott. Zur Sie-Form: Griaß Eana God.", ru: "«Здравствуй», буквально «привет тебе Бог». На «вы» — Griaß Eana God.", uk: "«Здоров будь», буквально «вітає тебе Бог». На «ви» — Griaß Eana God.", ar: "«حيّاك الله». للاحترام: Griaß Eana God.", sy: "«الله يحييك». للاحترام: Griaß Eana God.", ku: "«خوا سڵاوت لێ بکات». بۆ ڕێز: Griaß Eana God.", tr: "«Merhaba», kelimesi kelimesine «Tanrı selamlasın». «Siz» için Griaß Eana God." },
    { id: "db22", de: "Pfiat di God!", hd: "Behüte dich Gott. Ein warmes Lebewohl. Zur Sie-Form: Pfiat Eana God.", ru: "«С Богом», тёплое до свидания. На «вы» — Pfiat Eana God.", uk: "«З Богом», тепле до побачення. На «ви» — Pfiat Eana God.", ar: "«في رعاية الله»، وداع دافئ. للاحترام: Pfiat Eana God.", sy: "«الله معك»، وداع دافي. للاحترام: Pfiat Eana God.", ku: "«خوا لەگەڵت»، ماڵاواییەکی گەرم. بۆ ڕێز: Pfiat Eana God.", tr: "«Tanrı’ya emanet ol», sıcak bir veda. «Siz» için Pfiat Eana God." },
    { id: "db23", de: "a Brezn", hd: "eine Brezel. Zum Bier und zur Brotzeit.", ru: "Крендель. К пиву и к перекусу Brotzeit.", uk: "Крендель. До пива і до перекусу Brotzeit.", ar: "خبزة البريتسل. مع البيرة ووجبة Brotzeit.", sy: "بريتسل. مع البيرة ومع Brotzeit.", ku: "برێتسل. لەگەڵ بیرە و Brotzeit.", tr: "Brezel, tuzlu simit. Biranın ve Brotzeit atıştırmasının yanında." },
    { id: "db24", de: "a Radi", hd: "ein Rettich. Klassisch zur Brotzeit, oft mit Salz und Bier.", ru: "Редис. Классика баварского перекуса, часто с солью и пивом.", uk: "Редиска. Класика баварського перекусу, часто з сіллю і пивом.", ar: "فجل. من كلاسيكيات الوجبة الخفيفة، غالبًا مع الملح والبيرة.", sy: "فجل. من كلاسيكيات السناك، غالبًا مع ملح وبيرة.", ku: "تورووب. کلاسیکی نانەوانەیە، زۆرجار لەگەڵ خوێ و بیرە.", tr: "Turp. Bavyera atıştırmasının klasiği, çoğunlukla tuz ve birayla." },
    { id: "db25", de: "der Obatzda", hd: "Ein Käseaufstrich aus reifem Käse, Butter, Paprika und Zwiebel.", ru: "Баварская намазка из спелого сыра, масла, паприки и лука.", uk: "Баварська намазка зі стиглого сиру, масла, паприки і цибулі.", ar: "دهن جبن بافاري من جبن ناضج وزبدة وبابريكا وبصل.", sy: "لبنة جبنة بافارية من جبنة معتقة وزبدة وبابريكا وبصل.", ku: "مەلەوی پەنیری باڤاری لە پەنیری گەییو، کەرە، پاپریکا و پیاز.", tr: "Olgun peynir, tereyağı, toz biber ve soğandan yapılan Bavyera ezmesi." },
    { id: "db26", de: "die Weißwurst", hd: "Die weiße Wurst. Nach Brauch isst man sie vor dem Mittag, mit Senf und Brezel.", ru: "Белая колбаса. По обычаю её едят до полудня, с горчицей и кренделем.", uk: "Біла ковбаса. За звичаєм її їдять до полудня, з гірчицею і кренделем.", ar: "النقانق البيضاء. جرت العادة على أكلها قبل الظهر، مع الخردل والبريتسل.", sy: "السجق الأبيض. العادة ياكلوه قبل الظهر، مع خردل وبريتسل.", ku: "گۆشتی سپی. بە نەریت پێش نیوەڕۆ دەخورێت، لەگەڵ خەردەل و برێتسل.", tr: "Beyaz sosis. Geleneğe göre öğleden önce, hardal ve brezelle yenir." },
    { id: "db27", de: "a bisserl", hd: "ein bisschen. Das bairische Gegenstück zum fränkischen a weng.", ru: "Немножко. Баварский ответ франконскому a weng.", uk: "Трішки. Баварська пара до франконського a weng.", ar: "قليلًا. مقابل a weng الفرنكونية.", sy: "شوي. مقابل a weng الفرنكونية.", ku: "کەمێک. بەرامبەری a wengی فرانکۆنییە.", tr: "Birazcık. Frankonca a weng sözünün Bavyeraca karşılığı." },
    { id: "db28", de: "Koa Ahnung!", hd: "Keine Ahnung. Das a wird zum Diphthong oa: etwa koa anung.", ru: "«Понятия не имею». «А» звучит как дифтонг «оа»: «коа анунг».", uk: "«Гадки не маю». «А» звучить як дифтонг «оа»: «коа анунґ».", ar: "«لا فكرة لدي». تُنطق a كمقطع oa: تقريبًا koa anung.", sy: "«ما عندي فكرة». الـ a بتنلفظ oa: تقريبًا koa anung.", ku: "«هیچم لەبارەوە نییە». a وەک oa دەردەچێت: نزیکەی koa anung.", tr: "«Hiçbir fikrim yok». a, oa ikili ünlüsü gibi duyulur: yaklaşık koa anung." }
  ];

  D.know = [
    { id: "dn01", fr: "Waaß i net.", ba: "Woaß i ned.", hd: "Ich weiß es nicht.", ru: "Я не знаю.", uk: "Я не знаю.", ar: "لا أعرف.", sy: "ما بعرف.", ku: "نازانی.", tr: "Bilmiyorum." },
    { id: "dn02", fr: "Konn i der net song.", ba: "Ko i da ned sogn.", hd: "Ich kann es dir nicht sagen.", ru: "Не могу тебе сказать.", uk: "Не можу тобі сказати.", ar: "لا أستطيع أن أقول لك.", sy: "ما فيني قلك.", ku: "ناتوانم پێت بڵێم.", tr: "Sana söyleyemem." },
    { id: "dn03", fr: "Bin i überfrogt.", ba: "Bin i überfrogd.", hd: "Da bin ich überfragt. Ich weiß nicht, was ich antworten soll.", ru: "Даже не знаю, что ответить. Буквально: меня поставили в тупик вопросом.", uk: "Навіть не знаю, що відповісти. Буквально: мене поставили в глухий кут питанням.", ar: "لا أدري بما أجيب. حرفيًا: أُحرَجت بالسؤال.", sy: "ما بعرف شو جاوب. حرفيًا: السؤال حرجني.", ku: "نازانم چی وەڵام بدەمەوە. بە پیتی: پرسیارەکە تێکی داوم.", tr: "Ne cevap vereceğimi bilmiyorum. Kelimesi kelimesine: bu soru beni aşıyor." },
    { id: "dn04", fr: "Des waas i net.", ba: "Des woaß i ned.", hd: "Das weiß ich nicht.", ru: "Этого я не знаю.", uk: "Цього я не знаю.", ar: "هذا لا أعرفه.", sy: "هاد ما بعرفه.", ku: "ئەمە نازانم.", tr: "Bunu bilmiyorum." },
    { id: "dn05", fr: "I kenn mi da net aus.", ba: "I kenn mi da ned aus.", hd: "Da kenne ich mich nicht aus.", ru: "Я в этом не разбираюсь.", uk: "Я в цьому не розбираюся.", ar: "لا أفقه في هذا.", sy: "ما بفهم بهالموضوع.", ku: "لەمەدا تێناگەم.", tr: "Bu konudan anlamam." }
  ];
})();
