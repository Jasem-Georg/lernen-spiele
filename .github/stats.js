// Считает наполнение сайта по его файлам и пишет js/stats.js для страницы «О сайте».
// Запускается при публикации из sitemap.py. Посетителей не касается.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
global.window = global;
global.document = { documentElement: {}, addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, readyState: "complete" };
global.location = { pathname: "/", search: "" };
for (const f of ["struktur.js", "lex.js", "rede.js"]) require(path.join(root, "js", f));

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
const VERSION = (read("js/i18n.js").match(/VERSION = "([^"]+)"/) || [])[1];
const out = {
  version: VERSION, date: new Date().toISOString().slice(0, 10),
  articles, grammar, trainers, tables, letters, tasks,
  words: LEX.length, wordLv: count(LEX, "lv"), wordPos: count(LEX, "pos"), topics,
  verbs, phrases: REDE.length, situations: Object.keys(count(REDE, "field")).length, examples,
  lines: ru.size, langs
};

// Прошлые цифры (hist) — для прироста за сутки в жетонах. Берём их из последнего коммита, то есть из
// опубликованного: пробные сборки в историю не попадают. Та же версия (сборка на GitHub) — время прежнее.
// Хранятся последние сутки и одна запись старше: от неё страница и считает.
const parse = (text) => { try { return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)); } catch (e) { return {}; } };
let old = {};
try { old = parse(require("child_process").execFileSync("git", ["show", "HEAD:js/stats.js"], { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })); } catch (e) {}
if (!old.hist) try { old = parse(read("js/stats.js")); } catch (e) {}
const past = old.hist || [];
const same = past.find((h) => h.v === VERSION);
const snap = { v: VERSION, t: same ? same.t : new Date().toISOString().slice(0, 19) + "Z", n: {
  articles, grammar, trainers, tables, letters, tasks, words: out.words, topics: topics.length,
  verbs, phrases: out.phrases, situations: out.situations, examples, langs: Object.keys(langs).length, lines: out.lines } };
const hist = past.filter((h) => h.v !== VERSION).concat(snap);
const edge = Date.parse(snap.t) - 864e5;
while (hist.length > 1 && Date.parse(hist[1].t) <= edge) hist.shift();
out.hist = hist;
fs.writeFileSync(path.join(root, "js/stats.js"), "/* Создано .github/stats.js при публикации. Руками не править. */\nwindow.STATS = " + JSON.stringify(out) + ";\n");
console.log("stats.js:", JSON.stringify(out).slice(0, 400));
