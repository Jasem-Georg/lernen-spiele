// Заголовки и описания раздела «Английский» для Google: по-русски и по-немецки.
// Слова в них — те, что люди набирают (docs/google-anfragen.py): «einfach erklärt», «Übungen», «Klasse 6», «Gymnasium Bayern».
// Новому листу нужна строка в DE, иначе сборка останавливается.
"use strict";
const DE = {
  nouns: "Englische Artikel und Mehrzahl: a, an, the", genitive: "Genitiv im Englischen: ’s oder of", "some-any": "some und any, much und many: Unterschied",
  "a-an": "a oder an? Online-Übung mit Mehrzahl", places: "Präpositionen des Ortes auf Englisch: in, under, behind", pronouns: "Personalpronomen und Possessivbegleiter auf Englisch",
  "be-have": "be und have got: Formen und Übungen", "simple-present": "Simple present einfach erklärt: Regeln und Übungen", "present-progressive": "Present progressive einfach erklärt: Bildung und Übungen",
  "simple-past": "Simple past einfach erklärt: Regeln und Übungen", irregular: "Unregelmäßige Verben Englisch: Tabelle und Übungen", "verb-forms": "Englische Zeiten üben: Verbformen einsetzen",
  modals: "can, must, needn’t, mustn’t: Modalverben Englisch", imperative: "Imperativ im Englischen: Befehle und Bitten", "word-order": "Satzstellung im Englischen: S-P-O einfach erklärt",
  questions: "Fragen im Englischen bilden: do, does, Fragewörter", numbers: "Englische Zahlen in Worten: Zahl eingeben und anhören", "number-writing": "Englische Zahlen schreiben: Übungen",
  clock: "Uhrzeit auf Englisch: interaktive Uhr", "family-tree": "Familie auf Englisch: Stammbaum zum Anklicken", "false-friends": "False friends Englisch – Deutsch: Liste mit Beispielen",
  phrases: "Classroom phrases: Englische Sätze für den Unterricht", indefinites: "every, each, both, another: Unterschied und Übungen", comparison: "Steigerung der Adjektive im Englischen: Regeln und Übungen",
  "past-progressive": "Past progressive oder simple past: Regeln und Übungen", "present-perfect": "Present perfect einfach erklärt: Bildung, Signalwörter, Übungen", future: "will-future und going-to-future: Unterschied und Übungen",
  "irregular-6": "Unregelmäßige Verben Englisch Klasse 6: alle drei Formen", "modals-2": "should, could, may, might: Modalverben mit Übungen", "question-tags": "Question tags einfach erklärt: isn’t it?",
  "question-prepositions": "Fragen mit Präposition am Ende: Who are you waiting for?", conjunctions: "Englische Konjunktionen: although, so that, while", relative: "Relativsätze Englisch: who, which, that",
  "if-1": "If-clauses Typ 1: Regeln und Übungen", "travel-phrases": "Englische Sätze für die Reise: Bahnhof, Arzt, Kino", directions: "Wegbeschreibung auf Englisch: üben am Stadtplan", pictures: "Bildbeschreibung Englisch: Aufbau und Redemittel",
  reflexive: "Reflexivpronomen Englisch: myself, yourself, each other", "ones-mine": "one, ones und mine, yours: Stützwort und Possessivpronomen", adverbs: "Adverbien Englisch: Bildung mit -ly und Übungen",
  "adjective-adverb": "Adjektiv oder Adverb im Englischen? good oder well", "present-perfect-progressive": "Present perfect progressive: Bildung, since und for", "past-perfect": "Past perfect einfach erklärt: Bildung und Übungen",
  "if-2": "If-clauses Typ 2: Regeln und Übungen", "if-3": "If-clauses Typ 3: Regeln und Übungen", wishes: "I wish und if only: Wünsche auf Englisch", linking: "Linking words Englisch: however, therefore",
  "articles-2": "the oder kein the? Artikel im Englischen", "adverb-position": "Stellung der Adverbien im Englischen", "two-objects": "Verben mit zwei Objekten: Give me the book", passive: "Passiv Englisch einfach erklärt: Bildung und Übungen",
  "passive-2": "Passiv Englisch in allen Zeiten: Tabelle und Übungen", gerund: "Gerund einfach erklärt: Regeln und Übungen", infinitive: "Infinitiv im Englischen: to und in order to", "gerund-infinitive": "Gerund oder Infinitiv? stop doing, stop to do",
  "british-american": "Britisches und amerikanisches Englisch: Unterschiede", "linking-2": "Linking words für Argumente und Diagramme", "formal-informal": "Formelle und informelle E-Mail auf Englisch",
  "used-to": "used to und would: Regeln und Übungen", "future-2": "Zukunft im Englischen: alle Formen im Vergleich", tenses: "Englische Zeiten: Übersicht mit Tabelle und Signalwörtern", "ing-or-to": "-ing oder to? Übersicht der Verben",
  participles: "Participle clauses: Partizipialsätze im Englischen", emphasis: "Betonung mit do: I do like it!", "relative-2": "Relativsätze mit Komma: non-defining relative clauses", "reported-speech": "Reported speech einfach erklärt: Regeln und Übungen",
  "reported-questions": "Reported speech: Fragen und Bitten", "australian-english": "Australisches Englisch: Wörter und Besonderheiten", "work-phrases": "Bewerbung auf Englisch: Praktikum und Vorstellungsgespräch", "text-talk": "Über Gedichte und Kurzgeschichten auf Englisch sprechen",
  "adjective-adverb-2": "hard oder hardly, late oder lately?", "tenses-2": "Zeiten in einer englischen Erzählung", "passive-3": "He is said to be, have something done: Passiv für Fortgeschrittene", "if-mixed": "If-clauses Typ 1, 2, 3 und gemischt: Übersicht und Übungen",
  "reporting-verbs": "Reporting verbs: promise, suggest, warn statt say", "phrasal-verbs": "Phrasal verbs: Liste mit Bedeutung und Beispielen", "false-friends-2": "False friends für Fortgeschrittene: actually, eventually", "scottish-english": "Schottisches und irisches Englisch",
  discussion: "Erörterung und Diskussion auf Englisch: Redemittel", register: "Formal or informal English? Stilebenen", "novel-film": "Roman- und Filmanalyse auf Englisch: Fachbegriffe",
  aspect: "Simple oder progressive? Der Aspekt im Englischen", "gerund-2": "Gerund mit eigenem Subjekt: I don’t mind you singing", "participles-2": "Participle clauses für Fortgeschrittene", cleft: "Cleft sentences: It was Tom who called",
  "relative-3": "Relativsätze für Fortgeschrittene: to whom, what, which", "world-englishes": "World Englishes: Englisch in Indien, Südafrika und Singapur", "small-talk": "Small Talk und Online-Meetings auf Englisch",
  analysis: "Textanalyse und Comment auf Englisch: Aufbau und Redemittel", mediation: "Mediation Englisch: Sprachmittlung Schritt für Schritt"
};
// Разделы и инструменты: [заголовок, описание].
const TOP = {
  ru: {
    index: ["Английский для немецкой гимназии, 5–11 класс: правила и упражнения", "Английская грамматика простым языком: таблицы, примеры с переводом, частые ошибки и упражнения с ответами. По программе гимназии в Баварии, с 5-го по 11-й класс. Бесплатно."],
    grammatik: ["Английская грамматика в таблицах, простым языком", "Вся английская грамматика 5–11 класса по темам: времена, артикли, условные предложения, пассив, косвенная речь. К каждой теме таблица, примеры и задания."],
    wortschatz: ["Английские слова по темам с переводом", "Английские слова для 5–11 класса по темам, с переводом и озвучкой. Ложные друзья, британский, американский и австралийский английский."],
    sprechen: ["Разговорные фразы на английском с переводом", "Готовые английские фразы для урока, поездки, работы и дискуссии, с переводом и упражнениями."],
    texte: ["Как писать тексты на английском: письмо, анализ, comment", "Связки, стиль, письмо, описание картинки, анализ текста и comment по-английски: план, готовые фразы и упражнения."],
    praxis: ["Английский: упражнения онлайн с ответами", "Тренажёры английских слов и глагольных форм, неправильные глаголы, числа и часы. Бесплатно и без регистрации."],
    tabellen: ["Времена в английском и вся грамматика: таблицы на одной странице", "Таблицы английской грамматики с примерами: времена, артикли, местоимения, условные предложения, пассив и косвенная речь."],
    trainer: ["Тренажёры по английскому: предлоги, часы, числа, глаголы", "Интерактивные тренажёры английского: предлоги на картинках, часы, числа, семья, дорога по карте и формы глаголов."],
    karte: ["Все темы по английскому, 5–11 класс", "Все страницы раздела «Английский язык» по темам и по классам: грамматика, слова, фразы, тексты и тренажёры."],
    words: ["Английские слова: список по темам и тренажёр", "Английские слова 5–11 класса с переводом: списки по темам и тренажёр, который возвращает трудные слова."]
  },
  de: {
    index: ["Englisch Gymnasium Bayern, Klasse 5–11: Grammatik und Übungen", "Englische Grammatik einfach erklärt: Tabellen, Beispiele mit Übersetzung, typische Fehler und Übungen mit Lösungen. Nach dem LehrplanPLUS, Klasse 5 bis 11. Kostenlos."],
    grammatik: ["Englische Grammatik: Übersicht, einfach erklärt", "Englische Grammatik für Klasse 5 bis 11 nach Themen: Zeiten, Artikel, If-clauses, Passiv, reported speech. Mit Tabellen, Beispielen und Übungen."],
    wortschatz: ["Englische Vokabeln nach Themen, Klasse 5–11", "Englische Vokabeln für das Gymnasium nach Themen und Klassen, mit Übersetzung und Ton. Dazu false friends und Englisch in anderen Ländern."],
    sprechen: ["Englisch sprechen: Redemittel für Schule und Alltag", "Fertige englische Sätze für Unterricht, Reise, Bewerbung und Diskussion, mit Übersetzung und Übungen."],
    texte: ["Englische Texte schreiben: E-Mail, Comment, Textanalyse", "Aufbau und Redemittel für englische Texte: E-Mail, Bildbeschreibung, Erörterung, Analyse und Mediation. Mit Übungen."],
    praxis: ["Englisch Übungen online, Klasse 5–11", "Vokabeltrainer, unregelmäßige Verben, Verbformen, Zahlen und Uhrzeit online üben. Kostenlos und ohne Anmeldung."],
    tabellen: ["Englische Grammatik: alle Tabellen zum Ausdrucken", "Englische Zeiten, Artikel, Pronomen, If-clauses, Passiv und reported speech: alle Tabellen auf einer Seite, auch zum Ausdrucken."],
    trainer: ["Englisch interaktiv üben: Uhrzeit, Zahlen, Präpositionen", "Interaktive Englischübungen: Präpositionen mit Bildern, Uhrzeit, Zahlen, Familie, Wegbeschreibung und Verbformen."],
    karte: ["Englisch am Gymnasium: alle Themen, Klasse 5–11", "Alle Seiten zum Fach Englisch nach Themen und Klassen: Grammatik, Vokabeln, Redemittel, Texte und Übungen."],
    words: ["Englisch Vokabeln Klasse 5–11: Listen und Vokabeltrainer", "Englische Vokabeln nach Themen für Klasse 5 bis 11, mit deutscher Übersetzung. Der Vokabeltrainer bringt schwierige Wörter wieder."]
  }
};
// lead — короткая подпись листа на языке страницы, n — сколько заданий, kind: g, w или a (тренажёр).
module.exports = function (id, lang, name, grade, kind, lead, n, table) {
  if (TOP[lang][id]) return { t: TOP[lang][id][0], d: TOP[lang][id][1] };
  if (!DE[id]) throw new Error("Нет заголовка в .github/englisch-seo.js: " + id);
  lead = lead.replace(/[.\s]+$/, "") + (/[!?…]$/.test(lead) ? " " : ". ");
  if (lang === "de") return { t: `${DE[id]} · Klasse ${grade}`, d: lead + (kind === "a" ? "Interaktive Übung, kostenlos und ohne Anmeldung." : `Einfach erklärt, mit ${table ? "Tabelle, " : ""}Beispielen, typischen Fehlern und ${n} Übungen mit Lösungen.`) + ` Englisch Klasse ${grade}, Gymnasium Bayern.` };
  return { t: `${name}: ${kind === "a" ? "тренажёр" : kind === "g" ? "правила, примеры, упражнения" : "фразы, примеры, упражнения"} · английский, ${grade} класс`,
    d: lead + (kind === "a" ? "Тренажёр онлайн, бесплатно и без регистрации." : `Простым языком: примеры с переводом, частые ошибки и упражнения с ответами (${n}).`) + ` Английский, ${grade}-й класс гимназии.` };
};
