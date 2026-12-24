// Собирает страницы раздела «Английский язык» по списку PLAN из js/englisch.js.
// Запускать после добавления листа: node .github/englisch.js. Страницы кладутся в git.
const fs = require("fs"), path = require("path"), root = path.resolve(__dirname, "..");
global.window = global;
const src = fs.readFileSync(path.join(root, "js/englisch.js"), "utf8");
global.document = { documentElement: { lang: "ru" } }; global.localStorage = { getItem() { return null; } };
new Function(src)();
require(path.join(root, "js/ui.js"));
const ru = (k) => (global.UI && (UI.ru || UI)[k]) || "";
// Начало страницы (значки, язык, тема, скрипты) берём у готового листа, чтобы они не расходились.
const model = fs.readFileSync(path.join(root, "lernen/integration/lexikon/umgang.html"), "utf8");
const tag = model.match(/portal\.css\?v=([0-9a-z]+)/)[1];
const boot = model.match(/<script>\s*\(function\(\)\{[\s\S]*?<\/script>/)[0];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const SITE = "https://jasem.tastevault.online/lernen/englisch/";
function page(id, name, data) {
  const hub = id === "hub", file = hub ? "index.html" : id + ".html", url = SITE + (hub ? "" : file);
  const lead = hub ? "eng.lead" : "en.d." + id, title = hub ? ru("eng.h") + ": 5-й и 6-й класс гимназии, Бавария" : name + " · " + ru("eng.h");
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
	<title>${esc(title)}</title>
	<meta name="robots" content="noindex">
	<meta name="description" content="${esc(ru(lead))}">
	<link rel="canonical" href="${url}">
	<meta property="og:type" content="website">
	<meta property="og:site_name" content="Ach so, Jasem!">
	<meta property="og:url" content="${url}">
	<meta property="og:title" content="${esc(hub ? "Englisch, 5. und 6. Klasse Gymnasium" : name)}">
	<meta property="og:image" content="https://jasem.tastevault.online/img/share.png">
${boot}
${["ui", "ui-lang", "ui-more", "ui-en", "i18n"].map((f) => `<script src="/js/${f}.js?v=${tag}"></script>`).join("\n")}
<script>window.STIMME_LANG="en";</script>
<script src="/js/stimme.js?v=${tag}"></script>
${data.map((f) => `<script src="/js/${f}.js?v=${tag}"></script>\n`).join("")}<script src="/js/englisch.js?v=${tag}"></script>
</head>
<body>
	<main class="wrap wide sheet">
		<p class="crumb"><a href="/index.html" data-i18n="crumb.home">Главная</a><span aria-hidden="true">/</span><a href="/lernen/index.html" data-i18n="crumb.learn">Обучение</a><span aria-hidden="true">/</span>${hub ? `<span data-i18n="crumb.eng">Английский</span>` : `<a href="/lernen/englisch/index.html" data-i18n="crumb.eng">Английский</a><span aria-hidden="true">/</span><span lang="en" dir="ltr">${esc(name)}</span>`}</p>
		<div class="sheet-head">
			${hub ? `<h1 data-i18n="eng.h">${ru("eng.h")}</h1>` : `<h1 lang="en" dir="ltr">${esc(name)}</h1>`}
		</div>
		<p class="lead" data-i18n="${lead}">${esc(ru(lead))}</p>
${hub ? "" : `		<p class="hint say-none" data-i18n="eng.novoice"></p>\n`}${hub ? `		<p class="vb-meta" id="su-count"></p>\n		<div class="su-hits cards" id="hits"></div>\n` : ""}		<div id="englisch" data-id="${id}" data-ue="off"></div>
	</main>${hub ? `\n<script src="/js/treffer.js?v=${tag}"></script>` : ""}
</body>
</html>
`;
}
const dir = path.join(root, "lernen/englisch");
fs.writeFileSync(path.join(dir, "index.html"), page("hub", "", []));
let n = 1;
for (const c of ENGLISCH_PLAN.plan) for (const [id, name] of c.s) {
  fs.writeFileSync(path.join(dir, id + ".html"), page(id, name, /^words-/.test(id) ? ["englisch-woerter-" + id.slice(6)] : /^(words|irregular)/.test(id) ? ["englisch-woerter"] : ["englisch-" + c.g])); n++;
}
console.log("englisch:", n, "страниц");
