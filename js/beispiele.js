/*
 * Примеры к ячейкам таблиц. Нажатие на ячейку открывает под таблицей панель;
 * на странице открыта только одна.
 *
 * Ячейка связывается с примерами одним из двух способов:
 * 1. data-b="ключ" на ячейке. Примеры лежат в js/bsp-*.js, строка на пример:
 *      de | ru | uk | ar | sy | ku | tr | en
 *    Слово, ради которого пример написан, отмечено прямо в немецком тексте:
 *      Ich helfe [dem@der.dat.m] Mann.
 *    Один пример может служить нескольким ячейкам: [Sei@im.sein.du,sein.imp.du].
 *    Строка "= lernen" задаёт начало ключа: дальше [Lernst@.du] значит lernen.du.
 * 2. data-bsp на таблице: ячейка ищется по своему тексту в BEISPIELE ниже.
 *    Запись там: [de, ru, uk, ar, sy, ku, tr, en].
 */
(function () {
  var LANGS = ["de", "ru", "uk", "ar", "sy", "ku", "tr", "en"];

  window.BEISPIELE = {
    "schnell": [
      ["Das Auto ist schnell.", "Машина быстрая.", "Машина швидка.", "السيارة سريعة.", "السيارة سريعة.", "ئۆتۆمبێلەکە خێرایە.", "Araba hızlı.", "The car is fast."],
      ["Sie lernt so schnell wie ihr Bruder.", "Она учится так же быстро, как её брат.", "Вона вчиться так само швидко, як її брат.", "تتعلم بسرعة مثل أخيها.", "بتتعلم بسرعة متل أخوها.", "بە خێرایی براکەی فێر دەبێت.", "Kardeşi kadar hızlı öğreniyor.", "She learns as fast as her brother."]
    ],
    "schneller": [
      ["Mit dem Zug bin ich schneller als mit dem Bus.", "На поезде я доберусь быстрее, чем на автобусе.", "Потягом я доберуся швидше, ніж автобусом.", "بالقطار أصل أسرع من الحافلة.", "بالقطار بوصل أسرع من الباص.", "بە شەمەندەفەر خێراتر دەگەم وەک لە پاس.", "Trenle otobüsten daha hızlı varırım.", "I'm faster by train than by bus."],
      ["Kannst du bitte schneller gehen?", "Можешь, пожалуйста, идти быстрее?", "Можеш, будь ласка, йти швидше?", "هل يمكنك أن تمشي أسرع من فضلك؟", "فيك تمشي أسرع لو سمحت؟", "دەتوانیت تکایە خێراتر بڕۆیت؟", "Lütfen daha hızlı yürür müsün?", "Could you walk faster, please?"]
    ],
    "am schnellsten": [
      ["Mit der U-Bahn kommst du am schnellsten ins Zentrum.", "На метро ты быстрее всего попадёшь в центр.", "На метро ти найшвидше потрапиш у центр.", "بالمترو تصل إلى المركز أسرع ما يمكن.", "بالمترو بتوصل عالمركز أسرع شي.", "بە مەترۆ لە هەمووی خێراتر دەگەیتە ناوەندی شار.", "Merkeze en hızlı metroyla gidersin.", "The underground is the fastest way to the centre."],
      ["Von uns allen läuft Markus am schnellsten.", "Из всех нас быстрее всех бегает Маркус.", "З усіх нас найшвидше бігає Маркус.", "ماركوس أسرعنا جميعًا في الجري.", "ماركوس أسرع واحد فينا بالركض.", "لە هەموومان مارکوس خێراتر ڕادەکات.", "Hepimizin arasında en hızlı Markus koşar.", "Markus runs the fastest of all of us."]
    ],
    "klein": [
      ["Unsere Wohnung ist klein.", "Наша квартира маленькая.", "Наша квартира маленька.", "شقتنا صغيرة.", "بيتنا صغير.", "شوقەکەمان بچووکە.", "Dairemiz küçük.", "Our flat is small."],
      ["Das Zimmer ist zu klein für uns.", "Комната для нас слишком маленькая.", "Кімната для нас замала.", "الغرفة صغيرة جدًا علينا.", "الأوضة صغيرة كتير علينا.", "ژوورەکە بۆ ئێمە زۆر بچووکە.", "Oda bizim için fazla küçük.", "The room is too small for us."]
    ],
    "kleiner": [
      ["Falkenried ist kleiner als Lindenhain.", "Falkenried меньше, чем Lindenhain.", "Falkenried менший, ніж Lindenhain.", "Falkenried أصغر من Lindenhain.", "Falkenried أصغر من Lindenhain.", "Falkenried لە Lindenhain بچووکترە.", "Falkenried, Lindenhain’dan daha küçük.", "Falkenried is smaller than Lindenhain."],
      ["Haben Sie die Hose eine Nummer kleiner?", "У вас есть эти брюки на размер меньше?", "У вас є ці штани на розмір менші?", "هل لديكم هذا البنطال أصغر بمقاس واحد؟", "عندكن هالبنطلون أصغر بنمرة؟", "ئەم پانتۆڵەتان بە یەک ژمارە بچووکتر هەیە؟", "Bu pantolonun bir beden küçüğü var mı?", "Do you have the trousers one size smaller?"]
    ],
    "am kleinsten": [
      ["Das Zimmer der Kinder ist am kleinsten.", "Детская — самая маленькая комната.", "Дитяча кімната — найменша.", "غرفة الأطفال هي الأصغر.", "أوضة الولاد أصغر وحدة.", "ژووری منداڵەکان لە هەمووان بچووکترە.", "En küçük oda çocukların odası.", "The children's room is the smallest."],
      ["In meiner Familie bin ich am kleinsten.", "В моей семье я самый маленький.", "У моїй родині я найменший.", "أنا الأقصر في عائلتي.", "أنا أقصر واحد بعيلتي.", "لە خێزانەکەمدا من لە هەمووان کورتترم.", "Ailemde en kısa boylu benim.", "I'm the smallest in my family."]
    ],
    "billig": [
      ["Das Gemüse ist heute billig.", "Овощи сегодня дешёвые.", "Овочі сьогодні дешеві.", "الخضار رخيصة اليوم.", "الخضرة رخيصة اليوم.", "سەوزە ئەمڕۆ هەرزانە.", "Sebze bugün ucuz.", "The vegetables are cheap today."],
      ["Der Flug war nicht so billig wie der Bus.", "Самолёт был не такой дешёвый, как автобус.", "Літак був не такий дешевий, як автобус.", "لم تكن الطائرة رخيصة مثل الحافلة.", "الطيارة ما كانت رخيصة متل الباص.", "فڕۆکە وەک پاس هەرزان نەبوو.", "Uçak, otobüs kadar ucuz değildi.", "The flight wasn't as cheap as the bus."]
    ],
    "billiger": [
      ["Im Angebot ist der Käse billiger.", "По акции сыр дешевле.", "За акцією сир дешевший.", "الجبن أرخص في العرض.", "الجبنة أرخص بالعرض.", "پەنیر لە ئۆفەردا هەرزانترە.", "Peynir indirimde daha ucuz.", "The cheese is cheaper on special offer."],
      ["Hier ist es billiger als im Zentrum.", "Здесь дешевле, чем в центре.", "Тут дешевше, ніж у центрі.", "هنا أرخص من المركز.", "هون أرخص من المركز.", "ئێرە لە ناوەندی شار هەرزانترە.", "Burası merkezden daha ucuz.", "It's cheaper here than in the centre."]
    ],
    "am billigsten": [
      ["Auf dem Markt ist das Obst am billigsten.", "На рынке фрукты дешевле всего.", "На ринку фрукти найдешевші.", "الفواكه في السوق هي الأرخص.", "الفواكه بالسوق أرخص شي.", "میوە لە بازاڕ لە هەموو شوێنێک هەرزانترە.", "Meyve en ucuz pazarda.", "Fruit is cheapest at the market."],
      ["Mit der Monatskarte fährst du am billigsten.", "С месячным проездным ездить дешевле всего.", "З місячним квитком їздити найдешевше.", "بالبطاقة الشهرية يكون التنقل أرخص ما يمكن.", "بالبطاقة الشهرية بتتنقل بأرخص سعر.", "بە کارتی مانگانە لە هەمووی هەرزانتر هاتوچۆ دەکەیت.", "En ucuz aylık kartla yolculuk edersin.", "Travelling with a monthly pass is cheapest."]
    ],
    "teuer": [
      ["Die Miete ist sehr teuer.", "Аренда очень дорогая.", "Оренда дуже дорога.", "الإيجار غالٍ جدًا.", "الأجار غالي كتير.", "کرێ زۆر گرانە.", "Kira çok pahalı.", "The rent is very expensive."],
      ["Das Kleid ist mir zu teuer.", "Это платье для меня слишком дорогое.", "Ця сукня для мене задорога.", "هذا الفستان غالٍ جدًا عليّ.", "هالفستان غالي كتير عليّ.", "ئەم کراسە بۆ من زۆر گرانە.", "Bu elbise benim için fazla pahalı.", "The dress is too expensive for me."]
    ],
    "teurer": [
      ["Butter ist teurer geworden.", "Масло подорожало.", "Масло подорожчало.", "صار سعر الزبدة أغلى.", "الزبدة صارت أغلى.", "کەرە گرانتر بووە.", "Tereyağı pahalandı.", "Butter has become more expensive."],
      ["Die neue Wohnung ist teurer als die alte.", "Новая квартира дороже старой.", "Нова квартира дорожча за стару.", "الشقة الجديدة أغلى من القديمة.", "البيت الجديد أغلى من القديم.", "شوقە نوێیەکە لە کۆنەکە گرانترە.", "Yeni daire eskisinden daha pahalı.", "The new flat is more expensive than the old one."]
    ],
    "am teuersten": [
      ["Im Zentrum sind die Wohnungen am teuersten.", "В центре квартиры самые дорогие.", "У центрі квартири найдорожчі.", "الشقق في المركز هي الأغلى.", "البيوت بالمركز أغلى شي.", "لە ناوەندی شار شوقەکان لە هەمووان گرانترن.", "En pahalı daireler merkezde.", "Flats are most expensive in the centre."],
      ["Von allen Handys ist dieses am teuersten.", "Из всех телефонов этот самый дорогой.", "З усіх телефонів цей найдорожчий.", "هذا الهاتف أغلى الهواتف كلها.", "هالموبايل أغلى واحد فيهن.", "لە هەموو مۆبایلەکان ئەمەیان گرانترینە.", "Bütün telefonların arasında en pahalısı bu.", "This is the most expensive of all the mobile phones."]
    ],
    "lang": [
      ["Der Tag war lang.", "День был длинный.", "День був довгий.", "كان اليوم طويلًا.", "النهار كان طويل.", "ڕۆژەکە درێژ بوو.", "Gün uzundu.", "The day was long."],
      ["Ihre Haare sind so lang wie meine.", "Её волосы такие же длинные, как мои.", "Її волосся таке ж довге, як моє.", "شعرها طويل مثل شعري.", "شعرها طويل متل شعري.", "قژی ئەو وەک قژی من درێژە.", "Onun saçları benimki kadar uzun.", "Her hair is as long as mine."]
    ],
    "länger": [
      ["Dieser Weg ist länger als der andere.", "Эта дорога длиннее, чем другая.", "Ця дорога довша, ніж інша.", "هذا الطريق أطول من الآخر.", "هالطريق أطول من التاني.", "ئەم ڕێگایە لەوەی تر درێژترە.", "Bu yol diğerinden daha uzun.", "This way is longer than the other one."],
      ["Im Sommer sind die Tage länger.", "Летом дни длиннее.", "Влітку дні довші.", "في الصيف تكون الأيام أطول.", "بالصيف النهار أطول.", "لە هاویندا ڕۆژەکان درێژترن.", "Yazın günler daha uzun.", "The days are longer in summer."]
    ],
    "am längsten": [
      ["Im Juni sind die Tage am längsten.", "В июне дни самые длинные.", "У червні дні найдовші.", "في يونيو تكون الأيام هي الأطول.", "بحزيران النهار أطول شي.", "لە حوزەیراندا ڕۆژەکان لە هەمووی درێژترن.", "Günler en uzun haziranda.", "The days are longest in June."],
      ["Durch die Stadt ist der Weg am längsten.", "Через город дорога самая длинная.", "Через місто дорога найдовша.", "الطريق عبر المدينة هو الأطول.", "الطريق من جوّا المدينة أطول شي.", "ڕێگای ناو شار لە هەمووان درێژترە.", "En uzun yol şehrin içinden geçen.", "The way through the town is the longest."]
    ],
    "alt": [
      ["Wie alt sind Sie?", "Сколько вам лет?", "Скільки вам років?", "كم عمرك؟", "قدّيش عمرك؟", "تەمەنت چەندە؟", "Kaç yaşındasınız?", "How old are you?"],
      ["Das Haus ist sehr alt.", "Дом очень старый.", "Будинок дуже старий.", "البيت قديم جدًا.", "البيت قديم كتير.", "خانووەکە زۆر کۆنە.", "Ev çok eski.", "The house is very old."]
    ],
    "älter": [
      ["Meine Schwester ist älter als ich.", "Моя сестра старше меня.", "Моя сестра старша за мене.", "أختي أكبر مني.", "أختي أكبر مني.", "خوشکەکەم لە من گەورەترە.", "Kız kardeşim benden daha büyük.", "My sister is older than I am."],
      ["Mein Auto ist älter als deins.", "Моя машина старее твоей.", "Моя машина старіша за твою.", "سيارتي أقدم من سيارتك.", "سيارتي أقدم من سيارتك.", "ئۆتۆمبێلەکەم لە هی تۆ کۆنترە.", "Benim arabam seninkinden daha eski.", "My car is older than yours."]
    ],
    "am ältesten": [
      ["Von den Geschwistern bin ich am ältesten.", "Из братьев и сестёр я самый старший.", "З братів і сестер я найстарший.", "أنا الأكبر بين إخوتي.", "أنا أكبر واحد بإخواتي.", "لە نێوان خوشک و براکانمدا من گەورەترینم.", "Kardeşlerin en büyüğü benim.", "I'm the oldest of the brothers and sisters."],
      ["In unserer Straße ist dieses Haus am ältesten.", "На нашей улице этот дом самый старый.", "На нашій вулиці цей будинок найстаріший.", "هذا البيت هو الأقدم في شارعنا.", "هالبيت أقدم واحد بشارعنا.", "لە شەقامەکەماندا ئەم خانووە کۆنترینە.", "Sokağımızdaki en eski ev bu.", "This house is the oldest in our street."]
    ],
    "jung": [
      ["Unsere Lehrerin ist noch jung.", "Наша учительница ещё молодая.", "Наша вчителька ще молода.", "معلمتنا ما زالت شابة.", "معلمتنا لسا شابة.", "مامۆستاکەمان هێشتا گەنجە.", "Öğretmenimiz daha genç.", "Our teacher is still young."],
      ["Er ist so jung wie mein Sohn.", "Он такой же молодой, как мой сын.", "Він такий же молодий, як мій син.", "هو شاب في عمر ابني.", "هو شب من عمر ابني.", "ئەو وەک کوڕەکەم گەنجە.", "Oğlum kadar genç.", "He is as young as my son."]
    ],
    "jünger": [
      ["Mein Bruder ist drei Jahre jünger als ich.", "Мой брат на три года младше меня.", "Мій брат на три роки молодший за мене.", "أخي أصغر مني بثلاث سنوات.", "أخي أصغر مني بتلات سنين.", "براکەم سێ ساڵ لە من بچووکترە.", "Erkek kardeşim benden üç yaş küçük.", "My brother is three years younger than I am."],
      ["Mit der neuen Frisur sieht sie jünger aus.", "С новой причёской она выглядит моложе.", "З новою зачіскою вона виглядає молодшою.", "تبدو أصغر سنًا بتسريحتها الجديدة.", "بالتسريحة الجديدة مبينة أصغر.", "بە شێوازی قژی نوێ گەنجتر دیارە.", "Yeni saç modeliyle daha genç görünüyor.", "She looks younger with the new haircut."]
    ],
    "am jüngsten": [
      ["Im Kurs bin ich am jüngsten.", "На курсе я самый младший.", "На курсі я наймолодший.", "أنا الأصغر سنًا في الدورة.", "أنا أصغر واحد بالكورس.", "لە کۆرسەکەدا من لە هەمووان گەنجترم.", "Kurstaki en genç kişi benim.", "I'm the youngest in the course."],
      ["Von den drei Kolleginnen ist Lina am jüngsten.", "Из трёх коллег Лина самая молодая.", "З трьох колежанок Ліна наймолодша.", "لينا هي الأصغر بين الزميلات الثلاث.", "لينا أصغر وحدة من الزميلات التلاتة.", "لە سێ هاوکارەکە لینا گەنجترینە.", "Üç iş arkadaşının en genci Lina.", "Lina is the youngest of the three colleagues."]
    ],
    "warm": [
      ["Die Suppe ist noch warm.", "Суп ещё тёплый.", "Суп ще теплий.", "ما زال الحساء دافئًا.", "الشوربة لسا دافية.", "شۆرباکە هێشتا گەرمە.", "Çorba hâlâ sıcak.", "The soup is still warm."],
      ["Heute ist es so warm wie im Sommer.", "Сегодня так же тепло, как летом.", "Сьогодні так само тепло, як улітку.", "الجو اليوم دافئ كأنه صيف.", "اليوم الجو دافي متل الصيف.", "ئەمڕۆ وەک هاوین گەرمە.", "Bugün hava yazdaki kadar sıcak.", "Today it's as warm as in summer."]
    ],
    "wärmer": [
      ["Morgen wird es wärmer.", "Завтра будет теплее.", "Завтра буде тепліше.", "غدًا يصير الجو أدفأ.", "بكرا بيصير الجو أدفى.", "سبەی گەرمتر دەبێت.", "Yarın hava daha sıcak olacak.", "It'll be warmer tomorrow."],
      ["In der Küche ist es wärmer als im Bad.", "На кухне теплее, чем в ванной.", "На кухні тепліше, ніж у ванній.", "المطبخ أدفأ من الحمام.", "المطبخ أدفى من الحمام.", "مەتبەخ لە حەمام گەرمترە.", "Mutfak banyodan daha sıcak.", "It's warmer in the kitchen than in the bathroom."]
    ],
    "am wärmsten": [
      ["Im Juli ist es am wärmsten.", "В июле теплее всего.", "У липні найтепліше.", "يكون الجو أدفأ ما يمكن في يوليو.", "بتموز الجو أدفى شي.", "لە تەممووزدا لە هەمووی گەرمترە.", "Hava en sıcak temmuzda.", "It's warmest in July."],
      ["Diese Jacke ist am wärmsten.", "Эта куртка самая тёплая.", "Ця куртка найтепліша.", "هذه السترة هي الأدفأ.", "هالجاكيت أدفى واحد.", "ئەم چاکەتە لە هەمووان گەرمترە.", "En sıcak tutan ceket bu.", "This jacket is the warmest."]
    ],
    "kurz": [
      ["Die Pause ist kurz.", "Перерыв короткий.", "Перерва коротка.", "الاستراحة قصيرة.", "الفرصة قصيرة.", "پشووەکە کورتە.", "Mola kısa.", "The break is short."],
      ["Der Rock ist mir zu kurz.", "Эта юбка мне слишком короткая.", "Ця спідниця мені закоротка.", "هذه التنورة قصيرة جدًا عليّ.", "هالتنورة قصيرة كتير عليّ.", "ئەم تەنوورەیە بۆ من زۆر کورتە.", "Bu etek bana fazla kısa.", "The skirt is too short for me."]
    ],
    "kürzer": [
      ["Dieser Weg ist kürzer.", "Эта дорога короче.", "Ця дорога коротша.", "هذا الطريق أقصر.", "هالطريق أقصر.", "ئەم ڕێگایە کورتترە.", "Bu yol daha kısa.", "This way is shorter."],
      ["Im Winter sind die Tage kürzer als im Sommer.", "Зимой дни короче, чем летом.", "Узимку дні коротші, ніж улітку.", "الأيام في الشتاء أقصر منها في الصيف.", "بالشتي النهار أقصر من الصيف.", "لە زستاندا ڕۆژەکان لە هاوین کورتترن.", "Kışın günler yazdan daha kısa.", "The days are shorter in winter than in summer."]
    ],
    "am kürzesten": [
      ["Im Dezember sind die Tage am kürzesten.", "В декабре дни самые короткие.", "У грудні дні найкоротші.", "في ديسمبر تكون الأيام هي الأقصر.", "بكانون الأول النهار أقصر شي.", "لە کانوونی یەکەمدا ڕۆژەکان لە هەمووی کورتترن.", "Günler en kısa aralıkta.", "The days are shortest in December."],
      ["Durch den Park ist der Weg am kürzesten.", "Через парк дорога самая короткая.", "Через парк дорога найкоротша.", "الطريق عبر الحديقة هو الأقصر.", "الطريق من الحديقة أقصر شي.", "ڕێگای ناو پارکەکە لە هەمووان کورتترە.", "En kısa yol parkın içinden geçen.", "The way through the park is the shortest."]
    ],
    "gut": [
      ["Dein Deutsch ist gut.", "Твой немецкий хороший.", "Твоя німецька добра.", "لغتك الألمانية جيدة.", "الألماني تبعك منيح.", "ئەڵمانییەکەت باشە.", "Almancan iyi.", "Your German is good."],
      ["Das Essen schmeckt so gut wie zu Hause.", "Еда такая же вкусная, как дома.", "Їжа така ж смачна, як удома.", "الطعام لذيذ مثل طعام البيت.", "الأكل طيب متل أكل البيت.", "خواردنەکە وەک هی ماڵەوە خۆشە.", "Yemek evdeki kadar güzel.", "The food tastes as good as at home."]
    ],
    "besser": [
      ["Heute geht es mir besser.", "Сегодня мне лучше.", "Сьогодні мені краще.", "أنا اليوم أحسن حالًا.", "اليوم أنا أحسن.", "ئەمڕۆ باشترم.", "Bugün daha iyiyim.", "I feel better today."],
      ["Der Kaffee hier ist besser als im Büro.", "Кофе здесь лучше, чем в офисе.", "Кава тут краща, ніж в офісі.", "القهوة هنا أفضل من قهوة المكتب.", "القهوة هون أطيب من المكتب.", "قاوەی ئێرە لە هی ئۆفیس باشترە.", "Buradaki kahve ofistekinden daha iyi.", "The coffee here is better than in the office."]
    ],
    "am besten": [
      ["Am besten rufen Sie morgen an.", "Лучше всего позвоните завтра.", "Найкраще зателефонуйте завтра.", "من الأفضل أن تتصل غدًا.", "أحسن شي تتصل بكرا.", "باشترین شت ئەوەیە سبەی تەلەفۆن بکەیت.", "En iyisi yarın arayın.", "It's best if you call tomorrow."],
      ["Der Kuchen meiner Mutter schmeckt am besten.", "Пирог моей мамы вкуснее всех.", "Пиріг моєї мами найсмачніший.", "كعكة أمي هي الألذ.", "كاتو أمي أطيب شي.", "کێکی دایکم لە هەمووان خۆشترە.", "En lezzetli kek annemin keki.", "My mother's cake tastes best."]
    ],
    "gern": [
      ["Ich koche gern.", "Я люблю готовить.", "Я люблю готувати.", "أحب الطبخ.", "بحب أطبخ.", "حەزم لە چێشتلێنانە.", "Yemek yapmayı severim.", "I like cooking."],
      ["Ich helfe Ihnen gern.", "Я с удовольствием вам помогу.", "Я залюбки вам допоможу.", "يسرّني أن أساعدك.", "بكل سرور بساعدك.", "بە خۆشحاڵییەوە یارمەتیت دەدەم.", "Size memnuniyetle yardım ederim.", "I'm happy to help you."]
    ],
    "lieber": [
      ["Ich fahre lieber mit dem Zug als mit dem Auto.", "Я охотнее езжу на поезде, чем на машине.", "Я радше їжджу потягом, ніж машиною.", "أفضّل السفر بالقطار على السيارة.", "بفضّل سافر بالقطار على السيارة.", "پێم باشترە بە شەمەندەفەر بڕۆم وەک لە ئۆتۆمبێل.", "Arabayla değil, trenle gitmeyi tercih ederim.", "I'd rather go by train than by car."],
      ["Möchten Sie lieber am Montag oder am Dienstag kommen?", "Вам удобнее прийти в понедельник или во вторник?", "Вам зручніше прийти в понеділок чи у вівторок?", "هل تفضّل أن تأتي يوم الاثنين أم الثلاثاء؟", "بتفضّل تجي التنين ولا التلاتا؟", "پێت باشترە دووشەممە بێیت یان سێشەممە؟", "Pazartesi mi, salı mı gelmeyi tercih edersiniz?", "Would you rather come on Monday or on Tuesday?"]
    ],
    "am liebsten": [
      ["Am liebsten esse ich Pizza.", "Больше всего я люблю пиццу.", "Найбільше я люблю піцу.", "أكثر ما أحب أكله البيتزا.", "أكتر شي بحب آكل بيتزا.", "لە هەمووی زیاتر حەزم لە پیتزایە.", "En çok pizza yemeyi severim.", "I like pizza best."],
      ["Im Urlaub bin ich am liebsten am Meer.", "В отпуске мне больше всего нравится у моря.", "У відпустці мені найбільше подобається біля моря.", "في الإجازة أحب أكثر شيء أن أكون عند البحر.", "بالعطلة أكتر شي بحب كون عالبحر.", "لە پشوودا لە هەمووی زیاتر حەزم لە کەنار دەریایە.", "Tatilde en çok deniz kenarında olmayı severim.", "On holiday I like being at the seaside best."]
    ],
    "viel": [
      ["Ich habe heute viel Arbeit.", "У меня сегодня много работы.", "У мене сьогодні багато роботи.", "لدي عمل كثير اليوم.", "عندي شغل كتير اليوم.", "ئەمڕۆ کارم زۆرە.", "Bugün çok işim var.", "I have a lot of work today."],
      ["Er arbeitet so viel wie sie.", "Он работает столько же, сколько она.", "Він працює стільки ж, скільки вона.", "هو يعمل بقدر ما تعمل هي.", "هو بيشتغل قد ما هي بتشتغل.", "ئەو پیاوە بەقەد ئەو ژنە کار دەکات.", "O da onun kadar çok çalışıyor.", "He works as much as she does."]
    ],
    "mehr": [
      ["Ich brauche mehr Zeit.", "Мне нужно больше времени.", "Мені потрібно більше часу.", "أحتاج إلى وقت أكثر.", "بدي وقت أكتر.", "کاتی زیاترم پێویستە.", "Daha fazla zamana ihtiyacım var.", "I need more time."],
      ["Sie verdient mehr als früher.", "Она зарабатывает больше, чем раньше.", "Вона заробляє більше, ніж раніше.", "تكسب أكثر من قبل.", "بتقبض أكتر من قبل.", "لە جاران زیاتر پارە پەیدا دەکات.", "Eskisinden daha çok kazanıyor.", "She earns more than before."]
    ],
    "am meisten": [
      ["Im Dezember arbeiten wir am meisten.", "В декабре мы работаем больше всего.", "У грудні ми працюємо найбільше.", "نعمل في ديسمبر أكثر من أي شهر.", "بكانون الأول منشتغل أكتر شي.", "لە کانوونی یەکەمدا لە هەمووی زیاتر کار دەکەین.", "En çok aralıkta çalışırız.", "We work the most in December."],
      ["Am meisten freue ich mich auf das Wochenende.", "Больше всего я радуюсь выходным.", "Найбільше я радію вихідним.", "أكثر ما أتطلع إليه عطلة نهاية الأسبوع.", "أكتر شي ناطر عطلة الأسبوع.", "لە هەمووی زیاتر چاوەڕێی کۆتایی هەفتەم.", "En çok hafta sonunu dört gözle bekliyorum.", "I'm looking forward to the weekend most of all."]
    ],
    "hoch": [
      ["Der Turm ist hoch.", "Башня высокая.", "Вежа висока.", "البرج عالٍ.", "البرج عالي.", "بورجەکە بەرزە.", "Kule yüksek.", "The tower is high."],
      ["Die Miete ist so hoch wie letztes Jahr.", "Квартплата такая же высокая, как в прошлом году.", "Квартплата така ж висока, як торік.", "الإيجار مرتفع كما كان في العام الماضي.", "الأجار عالي متل السنة الماضية.", "کرێ وەک پارساڵ بەرزە.", "Kira geçen yılki kadar yüksek.", "The rent is as high as last year."]
    ],
    "höher": [
      ["Der Berg ist höher als der Turm.", "Гора выше башни.", "Гора вища за вежу.", "الجبل أعلى من البرج.", "الجبل أعلى من البرج.", "چیاکە لە بورجەکە بەرزترە.", "Dağ kuleden daha yüksek.", "The mountain is higher than the tower."],
      ["Die Preise sind höher als früher.", "Цены выше, чем раньше.", "Ціни вищі, ніж раніше.", "الأسعار أعلى من قبل.", "الأسعار أعلى من قبل.", "نرخەکان لە جاران بەرزترن.", "Fiyatlar eskisinden daha yüksek.", "Prices are higher than before."]
    ],
    "am höchsten": [
      ["In Deutschland ist die Zugspitze am höchsten.", "В Германии самая высокая гора — Цугшпитце.", "У Німеччині найвища гора — Цугшпітце.", "أعلى جبل في ألمانيا هو Zugspitze.", "أعلى جبل بألمانيا هو Zugspitze.", "بەرزترین چیا لە ئەڵمانیا Zugspitze ـە.", "Almanya’nın en yüksek dağı Zugspitze’dir.", "The Zugspitze is the highest mountain in Germany."],
      ["Im Sommer sind die Hotelpreise am höchsten.", "Летом цены в отелях самые высокие.", "Улітку ціни в готелях найвищі.", "أسعار الفنادق هي الأعلى في الصيف.", "بالصيف أسعار الأوتيلات أعلى شي.", "لە هاویندا نرخی هوتێلەکان لە هەمووی بەرزترە.", "Otel fiyatları en yüksek yazın.", "Hotel prices are highest in summer."]
    ],
    "nah": [
      ["Der Bahnhof ist ganz nah.", "Вокзал совсем близко.", "Вокзал зовсім близько.", "محطة القطار قريبة جدًا.", "محطة القطار قريبة كتير.", "وێستگەی شەمەندەفەر زۆر نزیکە.", "Tren istasyonu çok yakın.", "The station is very near."],
      ["Die Schule ist so nah, dass wir zu Fuß gehen.", "Школа так близко, что мы ходим пешком.", "Школа так близько, що ми ходимо пішки.", "المدرسة قريبة حتى إننا نذهب مشيًا.", "المدرسة قريبة لدرجة إنو منروح مشي.", "قوتابخانەکە هێندە نزیکە کە بە پێ دەڕۆین.", "Okul o kadar yakın ki yürüyerek gidiyoruz.", "The school is so near that we walk."]
    ],
    "näher": [
      ["Die Apotheke ist näher als der Supermarkt.", "Аптека ближе, чем супермаркет.", "Аптека ближче, ніж супермаркет.", "الصيدلية أقرب من السوبرماركت.", "الصيدلية أقرب من السوبرماركت.", "دەرمانخانەکە لە سوپەرمارکێتەکە نزیکترە.", "Eczane süpermarketten daha yakın.", "The pharmacy is nearer than the supermarket."],
      ["Kommen Sie bitte näher.", "Подойдите, пожалуйста, ближе.", "Підійдіть, будь ласка, ближче.", "اقترب من فضلك.", "قرّب لو سمحت.", "تکایە نزیکتر وەرە.", "Lütfen yaklaşın.", "Please come closer."]
    ],
    "am nächsten": [
      ["Welche Haltestelle ist am nächsten?", "Какая остановка ближе всего?", "Яка зупинка найближча?", "أي موقف هو الأقرب؟", "أي موقف أقرب شي؟", "کام وێستگە لە هەمووان نزیکترە؟", "En yakın durak hangisi?", "Which stop is the nearest?"],
      ["Von hier ist der Markt am nächsten.", "Отсюда ближе всего рынок.", "Звідси найближче ринок.", "السوق هو الأقرب من هنا.", "السوق أقرب شي من هون.", "لێرەوە بازاڕەکە لە هەمووان نزیکترە.", "Buradan en yakın yer pazar.", "From here the market is the nearest."]
    ]
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, function (c) {
      return c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;";
    });
  }

  function say(key) {
    return typeof window.tr === "function" ? window.tr(key) : "";
  }

  var byKey = {};
  (window.BSP || []).forEach(function (text) {
    var head = "";
    text.split("\n").forEach(function (line) {
      line = line.trim();
      if (!line) return;
      if (line.charAt(0) === "=") { head = line.slice(1).trim(); return; }
      var row = line.split(" | ");
      var keys = {};
      row[0] = row[0].replace(/\[([^@\]]+)@([^\]]+)\]/g, function (all, word, list) {
        var full = list.split(",").map(function (k) { return k.charAt(0) === "." ? head + k : k; });
        full.forEach(function (k) { keys[k] = 1; });
        return "[" + word + "@" + full.join(",") + "]";
      });
      Object.keys(keys).forEach(function (k) { (byKey[k] = byKey[k] || []).push(row); });
    });
  });
  window.BSP_KEYS = byKey;

  // Отмеченное слово выделяется, только если оно относится к открытой ячейке.
  function markKey(text, key) {
    return text.split(/(\[[^\]]+\])/).map(function (part) {
      var hit = /^\[([^@]+)@([^\]]+)\]$/.exec(part);
      if (!hit) return esc(part);
      return hit[2].split(",").indexOf(key) >= 0 ? "<b>" + esc(hit[1]) + "</b>" : esc(hit[1]);
    }).join("");
  }

  // Форма из ячейки выделяется в предложении целым словом.
  function mark(text, form) {
    var low = text.toLowerCase();
    var want = form.toLowerCase();
    var letter = /[a-zäöüß]/;
    var at = low.indexOf(want);
    while (at >= 0 && (letter.test(low.charAt(at - 1)) || letter.test(low.charAt(at + want.length)))) at = low.indexOf(want, at + 1);
    if (at < 0) return esc(text);
    return esc(text.slice(0, at)) + "<b>" + esc(text.slice(at, at + form.length)) + "</b>" + esc(text.slice(at + form.length));
  }

  // Слово ячейки без перевода под ним.
  function wordOf(cell) {
    var copy = cell.cloneNode(true);
    copy.querySelectorAll(".gloss").forEach(function (el) { el.remove(); });
    return copy.textContent.replace(/\s+/g, " ").trim();
  }

  var panel = null;
  var active = null;

  function shut() {
    if (active) active.setAttribute("aria-expanded", "false");
    active = null;
    if (panel) panel.remove();
    panel = null;
  }

  function open(btn) {
    var same = active === btn;
    shut();
    if (same) return;
    var key = btn.getAttribute("data-k");
    var form = wordOf(btn);
    var rows = key ? byKey[key] : window.BEISPIELE[form];
    if (!rows) return;
    var lang = document.documentElement.lang || "ru";
    var at = LANGS.indexOf(lang);
    if (at < 0) at = 1;
    var dir = lang === "ar" || lang === "sy" || lang === "ku" ? "rtl" : "ltr";
    active = btn;
    btn.setAttribute("aria-expanded", "true");
    panel = document.createElement("div");
    panel.className = "bsp";
    panel.setAttribute("role", "status");
    panel.innerHTML = "<div class=\"bsp-head\"><b lang=\"de\" dir=\"ltr\">" + esc(form) + "</b><button type=\"button\" class=\"bsp-shut\" aria-label=\"" + esc(say("menu.close")) + "\">×</button></div>" +
      rows.map(function (row) {
        return "<p class=\"bsp-de\" lang=\"de\" dir=\"ltr\">" + (key ? markKey(row[0], key) : mark(row[0], form)) + "</p>" +
          (at ? "<p class=\"bsp-tr\" lang=\"" + lang + "\" dir=\"" + dir + "\">" + esc(row[at]) + "</p>" : "");
      }).join("");
    var table = btn.closest("table");
    var host = table.closest(".vb-scroll") || table;
    host.parentNode.insertBefore(panel, host.nextSibling);
    panel.scrollIntoView({ block: "nearest" });
  }

  function arm(cell, key) {
    if (cell.querySelector(".bsp-cell")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "bsp-cell";
    btn.setAttribute("aria-expanded", "false");
    if (key) btn.setAttribute("data-k", key);
    while (cell.firstChild) btn.appendChild(cell.firstChild);
    cell.appendChild(btn);
  }

  document.addEventListener("click", function (event) {
    var cell = event.target.closest && event.target.closest(".bsp-cell");
    if (cell) { open(cell); return; }
    if (event.target.closest && event.target.closest(".bsp-shut")) {
      var back = active;
      shut();
      if (back) back.focus();
    }
  });

  var style = document.createElement("style");
  style.textContent = ".bsp-cell{display:block;width:100%;margin:-5px 0;padding:5px 0;border:0;background:none;color:inherit;font:inherit;text-align:start;white-space:inherit;cursor:pointer}" +
    ".bsp-cell:hover,.bsp-cell[aria-expanded=true]{text-decoration:underline;text-decoration-color:var(--link);text-underline-offset:4px}" +
    ".bsp-cell .gloss{text-decoration:none}" +
    ".bsp-cell:focus-visible,.bsp-shut:focus-visible{outline:2px solid var(--link);outline-offset:2px}" +
    ".bsp{max-width:40rem;margin:8px 0 14px;padding:8px 12px 12px;border:1px solid var(--line);border-inline-start:4px solid var(--link);border-radius:12px;background:var(--card)}" +
    ".bsp-head{display:flex;align-items:center;justify-content:space-between;color:var(--link)}" +
    ".bsp-shut{min-width:44px;min-height:36px;margin:0;padding:0;border:0;background:none;color:var(--muted);font:inherit;font-size:1.4rem;line-height:1;cursor:pointer}" +
    ".bsp p{margin:0}.bsp-de{margin-top:8px !important}.bsp-de b{color:var(--pat)}.bsp-tr{color:var(--muted)}";
  document.head.appendChild(style);

  function start() {
    document.querySelectorAll("table[data-bsp] tbody td").forEach(function (td) {
      if (Object.prototype.hasOwnProperty.call(window.BEISPIELE, wordOf(td))) arm(td, "");
    });
    document.querySelectorAll("[data-b]").forEach(function (cell) {
      var key = cell.getAttribute("data-b");
      if (byKey[key]) arm(cell, key);
    });
  }
  // PAGE_READY: страница сама собирает содержимое и просит подождать его.
  function begin() {
    if (window.PAGE_READY) window.PAGE_READY.then(start, start);
    else start();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", begin);
  else begin();
})();
