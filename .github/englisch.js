// Собирает страницы раздела «Английский язык» по дереву ENGLISH из js/struktur.js.
// Запускать после добавления листа: node .github/englisch.js. Страницы кладутся в git.
const fs = require("fs"), path = require("path"), root = path.resolve(__dirname, "..");
global.window = global;
global.document = { documentElement: { lang: "ru" }, addEventListener() {}, getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; }, readyState: "complete" };
global.location = { pathname: "/", search: "", hash: "" };
require(path.join(root, "js/struktur.js"));
require(path.join(root, "js/ui.js"));
const ru = (k) => (global.UI && (UI.ru || UI)[k]) || "";
// Начало страницы (значки, язык, тема, скрипты) берём у готового листа, чтобы они не расходились.
const model = fs.readFileSync(path.join(root, "lernen/integration/lexikon/umgang.html"), "utf8");
const tag = model.match(/portal\.css\?v=([0-9a-z]+)/)[1];
const boot = model.match(/<script>\s*\(function\(\)\{[\s\S]*?<\/script>/)[0];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const SITE = "https://jasem.tastevault.online/lernen/englisch/";
// Вид страницы: hub — главная раздела; key — раздел или инструмент с названием из надписей; остальное — лист.
const LAT = { grammatik: "Grammar", wortschatz: "Vocabulary", sprechen: "Speaking", texte: "Writing", praxis: "Practice" };
const WORDS = ["", "-6", "-7", "-8", "-9", "-10", "-11"].map((x) => "englisch-woerter" + x);
const card = (n) => { const id = n.h.split("/").pop(); return n.tool
  ? `\t\t\t<a class="card tool" href="${id}"><span class="title" data-i18n="${n.t}"></span><span class="text" data-i18n="${n.d}"></span></a>`
  : `\t\t\t<a class="card learn" href="${id}"><span class="kicker"><span lang="en">${LAT[id.slice(0, -5)]}</span></span><span class="title" data-i18n="${n.t}"></span><span class="text" data-i18n="${n.d}"></span></a>`; };
const seo = require("./englisch-seo.js"), INFO = {};
global.ENGLISCH = {};
for (const g of [5, 6, 7, 8, 9, 10, 11]) require(path.join(root, `js/englisch-${g}.js`));
for (const c of STRUKTUR.plan()) for (const [id, , kind] of c.s) INFO[id] = [c.g, kind, ((ENGLISCH[id] || {}).q || []).length, ((ENGLISCH[id] || {}).b || []).some((b) => b.t)];
const parts = STRUKTUR.english.filter((n) => !n.off);
function body(id, node) {
  if (id === "hub") return `		<p class="vb-meta" id="su-count"></p>
		<div class="su-hits cards" id="hits"></div>
		<section class="st-step" data-struktur="step"></section>
		<h2 class="row-h" data-i18n="int.mat">Материалы</h2>
		<nav class="cards">
${parts.filter((n) => n.hub).map(card).join("\n")}
		</nav>
		<h2 class="row-h" data-i18n="int.tools">Инструменты</h2>
		<p class="hint" data-i18n="int.tools.d">Тот же материал, собранный по-другому.</p>
		<nav class="cards tools">
${parts.filter((n) => n.tool).map(card).join("\n")}
		</nav>
		<div id="englisch" data-id="hub" data-ue="off"></div>
`;
  if (id === "karte") return `		<label class="map-all"><input type="checkbox" id="map-all"> <span data-i18n="map.all">Развернуть всё</span></label>
		<nav class="sec-map" data-i18n="eng.h" data-i18n-aria>
			<ul data-struktur="map"></ul>
		</nav>
`;
  if (id === "trainer") return `		<nav class="cards" data-struktur="acts"></nav>\n`;
  if (BORROW[id]) return borrow(id);
  if (id === "tabellen") return `		<div id="englisch" data-id="tabellen" data-ue="off" data-stufe></div>\n`;
  if (node && node.hub) return `		<div data-struktur="part"></div>\n`;
  return `		<p class="hint say-none" data-i18n="eng.novoice"></p>
		<div id="englisch" data-id="${id}" data-ue="off"${id === "words" ? " data-stufe" : ""}></div>
`;
}
// Тренажёры на движке курса: разметку и сценарий берём у немецкой страницы, фразы — js/englisch-trainer.js.
// [страница курса, откуда вырезать, что заменить]; замена, которая не нашлась, останавливает сборку.
const EN = [[/lang=(\\?)"de(\\?)"/g, 'lang=$1"en$2"'], [/\.lang = "de"/g, '.lang = "en"']];
const BORROW = {
  places: ["regeln/raum-trainer", '<div class="rm">', ["raum"], [
    [/\t*<button type="button" data-m="art"[^\n]*\n/, ""],
    [/if \(w\.id === "links"[^\n]*\n\s*return w\.de;/, 'return w.id === s.w && s.lab || w.de;'], ...EN]],
  directions: ["regeln/weg-trainer", '<div class="wg"', ["weg"], [
    [/\s*<section class="sheet-screen">[\s\S]*?<\/section>/, ""], ['" Richtung "', '" towards "'],
    ["← links", "← left"], ["↑ geradeaus", "↑ straight on"], ["rechts →", "right →"], ["weiterfahren", "stay on"], ["hier aussteigen", "get off here"], ...EN]],
  numbers: ["regeln/zahlen-trainer", '<div class="zt-in">', ["zahl-text"], [
    ['ZahlText.group(d, "\\u202f")', 'ZahlText.group(d, ",")'], ['ZahlText.group(d, " ")', 'ZahlText.group(d, ",")'], ['d[0] + "," +', 'd[0] + "." +'],
    ['main: "zl.k.main"', 'main: "en.num.main"'], ['name: "zl.k.name"', 'name: "zl.k.name", year: "zw.r.jahr"'], ['lang === "sy" ? "ar"', 'lang === "en" ? "de" : lang === "sy" ? "ar"'], ...EN]],
  "family-tree": ["lexikon/familie", '<div class="vw-chips"', ["verwandt"], [
    [/\s*<figure class="pic">[\s\S]*?<\/figure>/, ""],
    ['return lang() === "de" ? "" : words[lang()] || words.ru;', 'return words[lang() === "de" ? "en" : lang()] || words.ru;'],
    [/var TERM = \{[^}]*\}/, 'var TERM = { 1: "blood relatives", 2: "married couple", 3: "in-laws", 4: "" }'],
    ['tr("vw.l" + level + ".d")', 'tr((level > 2 ? "en." : "") + "vw.l" + level + ".d")'],
    ['k.code === "SBS" ? "vw.n.sbs" : ', ""], ["vw.n.oma", "en.vw.oma"], ["vw.n.ur", "en.vw.ur"], ["vw.n.long", "en.vw.long"], ...EN]]
};
function borrow(id) {
  const [from, start, , swaps] = BORROW[id], html = fs.readFileSync(path.join(root, "lernen/integration", from + ".html"), "utf8").replace(/\r\n/g, "\n");
  const end = html.indexOf("</main>"), a = html.indexOf(start), s = html.indexOf("<script>", end);
  if (a < 0 || s < 0) throw new Error("Не нашёл начало тренажёра: " + from);
  let out = "\t\t" + html.slice(a, end).trimEnd() + "\n" + html.slice(s, html.indexOf("</script>", s) + 9) + "\n";
  for (const [x, y] of swaps) {
    if (typeof x === "string" ? !out.includes(x) : out.search(x) < 0) { if (EN.some((e) => e[0] === x)) continue; throw new Error(from + ": не нашёл " + x); }
    out = typeof x === "string" ? out.split(x).join(y) : out.replace(x, y);
  }
  return `\t\t<p class="hint say-none" data-i18n="eng.novoice"></p>\n` + out;
}
// Стили курсовых тренажёров лежат в самих страницах.
function style(id) {
  const from = id === "clock" ? ["uhr/trainer"] : BORROW[id] ? [BORROW[id][0]] : [];
  return from.map((f) => {
    const m = /[ \t]*<style>[\s\S]*?<\/style>\n/.exec(fs.readFileSync(path.join(root, "lernen/integration", f + ".html"), "utf8").replace(/\r\n/g, "\n"));
    if (!m) throw new Error("Нет стилей: " + f);
    return m[0];
  }).join("");
}
// Что загрузить своим тренажёрам.
const GAMES = { "number-writing": ["zahl-text"], "a-an": [], "verb-forms": ["englisch-woerter", "englisch-woerter-6", "englisch-woerter-7"], clock: ["zahl-text", "uhr"] };
const load = (id, g) => BORROW[id] ? BORROW[id][2].concat("englisch-trainer") : GAMES[id] ? GAMES[id].concat("englisch-trainer") : /^irregular/.test(id) ? ["englisch-woerter"] : ["englisch-" + g];
function page(id, name, data, node) {
  const hub = id === "hub", file = hub ? "index.html" : id + ".html", url = SITE + (hub ? "" : file);
  const key = node ? node.t : hub ? "eng.h" : "";
  if (node) name = ru(node.t);
  const lead = hub ? "eng.lead" : node ? node.d : id === "words" ? "eng.s.trainer" : "en.d." + id, info = INFO[id] || [];
  const find = seo(hub ? "index" : id, "ru", name, info[0], info[1], ru(lead), info[2], info[3]), title = find.t + " · Ach so, Jasem!";
  return `<!doctype html>
<html lang="ru">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<link rel="icon" href="/favicon.ico" sizes="32x32">
	<link rel="icon" href="/favicon.svg" type="image/svg+xml">
	<link rel="icon" href="/img/icon-192.png" type="image/png" sizes="192x192">
	<link rel="apple-touch-icon" href="/apple-touch-icon.png">
	<meta name="referrer" content="no-referrer">
	<link rel="stylesheet" href="/css/portal.css?v=${tag}">
	<link rel="stylesheet" href="/lernen/englisch/englisch.css?v=${tag}">
${style(id)}	<title>${esc(title)}</title>
	<meta name="description" content="${esc(find.d)}">
	<link rel="canonical" href="${url}">
	<meta property="og:type" content="website">
	<meta property="og:site_name" content="Ach so, Jasem!">
	<meta property="og:url" content="${url}">
	<meta property="og:title" content="${esc(hub ? "Englisch, Klassen 5–11, Gymnasium" : name)}">
	<meta property="og:image" content="https://jasem.tastevault.online/img/share.png">
${boot}
${["ui", "ui-lang", "ui-more", "ui-en", "struktur", "i18n"].map((f) => `<script src="/js/${f}.js?v=${tag}"></script>`).join("\n")}
<script>window.STIMME_LANG="en";</script>
<script src="/js/stimme.js?v=${tag}"></script>
${data.map((f) => `<script src="/js/${f}.js?v=${tag}"></script>\n`).join("")}<script src="/js/englisch.js?v=${tag}"></script>
</head>
<body>
	<main class="wrap wide sheet">
		<p class="crumb"><a href="/index.html" data-i18n="crumb.home">Главная</a><span aria-hidden="true">/</span><a href="/lernen/index.html" data-i18n="crumb.learn">Обучение</a><span aria-hidden="true">/</span>${hub ? `<span data-i18n="crumb.eng">Английский</span>` : `<a href="/lernen/englisch/index.html" data-i18n="crumb.eng">Английский</a><span aria-hidden="true">/</span>${key ? `<span data-i18n="${key}">${esc(name)}</span>` : `<span lang="en" dir="ltr">${esc(name)}</span>`}`}</p>
		<div class="sheet-head">
			${key ? `<h1 data-i18n="${key}">${esc(ru(key))}</h1>` : `<h1 lang="en" dir="ltr">${esc(name)}</h1>`}
		</div>
		<p class="lead" data-i18n="${lead}">${esc(ru(lead))}</p>
${body(id, node)}	</main>${hub ? `\n<script src="/js/treffer.js?v=${tag}"></script>` : ""}
</body>
</html>
`;
}
const dir = path.join(root, "lernen/englisch");
const put = (file, text) => { fs.writeFileSync(path.join(dir, file + ".html"), text); n++; };
let n = 0;
put("index", page("hub", "", []));
for (const node of parts) { const id = node.h.split("/").pop().slice(0, -5); put(id, page(id, "", id === "tabellen" ? [5, 6, 7, 8, 9, 10, 11].map((g) => "englisch-" + g) : [], node)); }
put("words", page("words", "Word trainer", WORDS));
for (const c of STRUKTUR.plan()) for (const [id, name] of c.s) put(id, page(id, name, load(id, c.g)));
// Прежние тренажёры по классам: старые ссылки ведут в общий, слово из адреса сохраняется.
for (const g of [6, 7, 8, 9]) put("words-" + g, `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="robots" content="noindex">
	<title>Word trainer</title>
	<link rel="canonical" href="${SITE}words.html">
	<script>location.replace("words.html?k=${g}" + location.hash);</script>
	<meta http-equiv="refresh" content="1;url=words.html?k=${g}">
</head>
<body><p><a href="words.html?k=${g}">Word trainer</a></p></body>
</html>
`);
console.log("englisch:", n, "страниц");
// Содержание листов и ссылки в самом HTML.
require("./statisch.js");
