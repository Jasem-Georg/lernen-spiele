// Считает наполнение сайта по его файлам и пишет js/stats.js для страницы «О сайте».
// Запускается при публикации из sitemap.py. Посетителей не касается.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
global.window = global;
global.document = { documentElement: {}, addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, readyState: "complete" };
global.location = { pathname: "/", search: "" };
for (const f of fs.readdirSync(path.join(root, "js")).filter((x) => /^englisch.*\.js$/.test(x)).concat("struktur.js", "lex.js", "rede.js")) require(path.join(root, "js", f));

// Страницы курса: обход структуры, ссылки (ref) и разделы-узлы (hub) не считаются статьями.
const pages = new Map();
function walk(list, grammar) {
  for (const node of list || []) {
    if (Array.isArray(node)) continue;
    if (node.h && !node.ref && !node.off) {
      const h = node.h.split("#")[0];
      if (!pages.has(h)) pages.set(h, { hub: !!node.hub, act: !!node.act, grammar });
    }
    walk(node.sub, grammar || node.h === "regeln/index.html");
  }
}
walk(STRUKTUR.course, false);
let articles = 0, grammar = 0, trainers = 0, tables = 0;
for (const [h, p] of pages) {
  const file = path.join("lernen/integration", h);
  if (fs.existsSync(path.join(root, file))) tables += (read(file).match(/<table[\s>]/g) || []).length;
  if (p.hub) continue;
  if (p.act) trainers++; else { articles++; if (p.grammar) grammar++; }
}
const letterCount = (d) => fs.readdirSync(path.join(root, "lernen/integration", d)).filter((f) => f.endsWith(".html"))
  .reduce((n, f) => n + (read(path.join("lernen/integration", d, f)).match(/<article class="letter/g) || []).length, 0);
const letters = letterCount("briefe/proben"), tasks = letterCount("briefe/aufgaben");

const count = (list, key) => list.reduce((m, x) => (m[x[key] || "-"] = (m[x[key] || "-"] || 0) + 1, m), {});
const topics = Object.entries(count(LEX, "field")).filter(([k]) => k !== "-").sort((a, b) => b[1] - a[1]);
const verbs = (read("js/verben.js").match(/^\s*V\("/gm) || []).length;
let examples = 0;
for (const f of fs.readdirSync(path.join(root, "js/ue"))) examples += (read("js/ue/" + f).match(/^  "/gm) || []).length;

// Полнота перевода: сколько ключей русского пакета есть в пакете языка.
const keyset = (text, start, end) => new Set((text.slice(start, end).match(/^\s*"([^"]+)":/gm) || []).map((s) => s.trim().slice(1, s.trim().indexOf('"', 1))));
const ru = keyset(read("js/ui.js"), 0);
const langs = { ru: 100 };
for (const [file, list] of [["js/ui-lang.js", ["uk", "de", "ar"]], ["js/ui-more.js", ["sy", "ku", "tr"]], ["js/ui-en.js", ["en"]]]) {
  const t = read(file);
  const starts = list.map((l) => t.search(new RegExp("UI\\." + l + " = \\{")));
  list.forEach((l, i) => {
    const got = keyset(t, starts[i], i + 1 < list.length ? starts[i + 1] : t.length);
    let have = 0; for (const k of ru) if (got.has(k)) have++;
    langs[l] = Math.floor(have / ru.size * 1000) / 10;
  });
}
// Английский: листы по классам и темы слов — из дерева (js/struktur.js), слова — в файлах по классам.
const eng = (() => {
  const n = { sections: STRUKTUR.english.filter((x) => x.hub).length, articles: 0, grammar: 0, trainers: 1, tables: 0, quiz: 0, words: 0, topics: 0, irr: ENGLISCH_VERBEN.length, examples: 0 };
  for (const c of STRUKTUR.plan()) for (const [id, , kind] of c.s) {
    if (kind === "a") { n.trainers++; continue; }
    n.articles++; if (kind === "g") n.grammar++;
    n.quiz += ENGLISCH[id].q.length;
    for (const b of ENGLISCH[id].b) { if (b.t) n.tables++; n.examples += (b.ex || []).length; }
  }
  const size = {}, by = {};
  for (const x of ["", "_6", "_7", "_8", "_9", "_10", "_11"]) for (const g of global["ENGLISCH_WOERTER" + x]) size[g[0]] = g[1].length;
  const list = STRUKTUR.fields().map(([id, lv]) => { by[lv] = (by[lv] || 0) + size[id]; n.words += size[id]; return [id, size[id]]; });
  const lost = Object.keys(size).filter((id) => !list.some((x) => x[0] === id));
  if (lost.length) throw new Error("Темы слов не внесены в структуру: " + lost.join(", "));
  n.topics = list.length;
  return { n, topics: list.sort((a, b) => b[1] - a[1]), byGrade: Object.keys(by).map((g) => [+g, by[g]]) };
})();

// Своё наполнение каждого раздела сайта, без вложенных. Ветку складывает страница «О сайте»:
// открытый раздел и всё, что ниже, — как в поиске.
const BASE = "/lernen/integration/", ENG = "/lernen/englisch/";
const sec = {};
(function leaf(node, dir) {
  if (node.ref || node.off) return;
  if (node.dir) { dir = node.dir; sec[dir] = { t: node.t, n: {} }; }
  if (dir === BASE || dir === ENG) return;
  const n = sec[dir].n, add = (k, v) => { if (v) n[k] = (n[k] || 0) + v; };
  // Начальные страницы разделов и служебные страницы главной материалом не считаются.
  if (!node.dir && dir !== "/") {
    add(node.game ? "games" : node.act ? "trainers" : "articles", 1);
    add("tables", (read(node.h.slice(1)).match(/<table[\s>]/g) || []).length);
  }
  for (const x of Array.isArray(node.sub) ? node.sub : []) leaf(x, dir);
})(STRUKTUR.site, "/");
// Разделы внутри раздела: главные разделы курса и английского, без инструментов.
// Вложенные разделы сайта страница прибавляет сама.
sec[BASE].n = { sections: STRUKTUR.course.filter((x) => !x.tool).length, articles, grammar, trainers, tables, letters, tasks, words: LEX.length, topics: topics.length,
  verbs, phrases: REDE.length, situations: Object.keys(count(REDE, "field")).length, examples };
sec[ENG].n = eng.n;

const VERSION = (read("js/i18n.js").match(/VERSION = "([^"]+)"/) || [])[1];
const out = {
  version: VERSION, date: new Date().toISOString().slice(0, 10),
  articles, grammar, trainers, tables, letters, tasks,
  words: LEX.length, wordLv: count(LEX, "lv"), wordPos: count(LEX, "pos"), topics,
  verbs, phrases: REDE.length, situations: Object.keys(count(REDE, "field")).length, examples,
  lines: ru.size, langs, sec, eng: { topics: eng.topics, byGrade: eng.byGrade }
};

// Прошлые цифры (hist) — для прироста за сутки в жетонах. Берём их из последнего коммита, то есть из
// опубликованного: пробные сборки в историю не попадают. Та же версия (сборка на GitHub) — время прежнее.
// Хранятся последние сутки и одна запись старше: от неё страница и считает.
const parse = (text) => { try { return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)); } catch (e) { return {}; } };
let old = {};
try { old = parse(require("child_process").execFileSync("git", ["show", "HEAD:js/stats.js"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })); } catch (e) {}
if (!old.hist) try { old = parse(read("js/stats.js")); } catch (e) {}
const past = old.hist || [];
// Счёт по разделам (s) появился в 1.23.1: пока его нет в коммите, прошлые записи берут его из рабочего файла.
if (past.some((h) => !h.s)) try { const now = parse(read("js/stats.js")).hist || []; for (const h of past) if (!h.s) h.s = (now.find((x) => x.v === h.v) || {}).s; } catch (e) {}
const same = past.find((h) => h.v === VERSION);
const snap = { v: VERSION, t: same ? same.t : new Date().toISOString().slice(0, 19) + "Z", n: {
  articles, grammar, trainers, tables, letters, tasks, words: out.words, topics: topics.length,
  verbs, phrases: out.phrases, situations: out.situations, examples, langs: Object.keys(langs).length, lines: out.lines },
  s: Object.fromEntries(Object.entries(sec).map(([dir, x]) => [dir, x.n])) };
const hist = past.filter((h) => h.v !== VERSION).concat(snap);
const edge = Date.parse(snap.t) - 864e5;
while (hist.length > 1 && Date.parse(hist[1].t) <= edge) hist.shift();
out.hist = hist;
fs.writeFileSync(path.join(root, "js/stats.js"), "/* Создано .github/stats.js при публикации. Руками не править. */\nwindow.STATS = " + JSON.stringify(out) + ";\n");
console.log("stats.js:", JSON.stringify(out).slice(0, 400));
