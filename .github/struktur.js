// Полнота структуры: каждая страница сайта есть в js/struktur.js, каждый адрес оттуда есть на диске.
// Запускается при публикации из sitemap.py; расхождение останавливает её.
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");
global.window = global;
global.document = { documentElement: {}, addEventListener() {}, getElementById() { return null; }, querySelector() { return null; }, querySelectorAll() { return []; }, readyState: "complete" };
global.location = { pathname: "/", search: "", hash: "" };
for (const f of ["ui.js", "ui-lang.js", "ui-more.js", "ui-en.js", "rus.js", "englisch.js", "struktur.js"]) require(path.join(root, "js", f));
const disk = [];
(function walk(dir) {
  for (const e of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const p = dir + e.name;
    // Языковые копии курса повторяют структуру; файл Google — не страница.
    if (e.isDirectory()) { if (!e.name.startsWith(".") && !/^[a-z]{2}\/$/.test(p + "/")) walk(p + "/"); }
    else if (/\.html$/.test(e.name) && !/^google[0-9a-f]+\.html$/.test(p)) disk.push("/" + p);
  }
})("");
const tree = new Set(STRUKTUR.files().map((h) => h.split("?")[0].replace(/\/$/, "/index.html")));
const bad = disk.filter((p) => !tree.has(p)).map((p) => p + ": нет в js/struktur.js")
  .concat([...tree].filter((p) => !disk.includes(p)).map((p) => p + ": есть в структуре, нет на диске"));
for (const [n] of STRUKTUR.pages()) for (const k of [n.t, n.d, ...(n.keys || [])]) if (k && UI.ru[k] == null) bad.push(`${n.h}: нет надписи ${k}`);
if (bad.length) { console.error("Структура сайта:\n" + bad.join("\n")); process.exit(1); }
console.log("структура:", disk.length, "страниц");
