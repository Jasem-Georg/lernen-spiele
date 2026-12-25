// Готовит страницы к поиску: списки разделов и содержание листов в самом HTML, адреса без index.html, ссылки на другие языки.
// Запускать после englisch.js и правок структуры; при публикации идёт перед sprachen.js. Повторный запуск ничего не меняет.
"use strict";
const fs = require("fs"), path = require("path");
const { ROOT, parse, text, attr, set, has, fill } = require("./baum.js");
const NAMES = { ru: "Русский", uk: "Українська", de: "Deutsch", en: "English", tr: "Türkçe", ar: "العربية" };
const LANGS = { "lernen/integration/": ["ru", "uk", "de", "en", "tr", "ar"], "lernen/englisch/": ["ru", "de"], "lernen/grundschule/sonnensystem.html": ["ru", "uk", "de", "en", "tr", "ar"] };
const files = ["index.html", "lernen/index.html", "lernen/grundschule/sonnensystem.html"];
for (const d of ["lernen/integration/", "lernen/englisch/", "lernen/russisch/", "lernen/ukrainisch/"])
  for (const f of fs.readdirSync(path.join(ROOT, d), { recursive: true })) if (/\.html$/.test(f)) files.push(d + f.replace(/\\/g, "/"));
let n = 0;
for (const file of files) {
  const src = fs.readFileSync(path.join(ROOT, file), "utf8"), crlf = src.includes("\r\n"), tree = parse(src.replace(/\r\n/g, "\n"), file);
  if (/http-equiv="refresh"/.test(src)) continue;
  fill(tree, file, "ru");
  const part = Object.keys(LANGS).find((p) => file.startsWith(p)), here = "/" + file.replace(/(^|\/)index\.html$/, "$1");
  (function walk(node) {
    if (typeof node === "string") return;
    if (node.tag === "a") {
      const h = attr(node, "href");
      if (h && !/^[a-z]+:/i.test(h)) {
        const to = h.replace(/(^|\/)index\.html(?=[?#]|$)/, (m, x) => x || "./").replace(/&amp;/g, "&");
        if (to !== h.replace(/&amp;/g, "&")) set(node, "href", to);
      }
    }
    if (node.tag === "main" && part) {
      node.kids = node.kids.filter((k) => !(k.tag && has(k, "st-langs")));
      while (node.kids.length && typeof node.kids[node.kids.length - 1] === "string" && !node.kids[node.kids.length - 1].trim()) node.kids.pop();
      node.kids.push("\n", ...parse(`		<nav class="st-langs">${LANGS[part].map((l) => `<a lang="${l}" hreflang="${l}" href="${l === "ru" ? "" : "/" + l}${here}">${NAMES[l]}</a>`).join(" ")}</nav>\n	`, file).kids);
    }
    node.kids.forEach(walk);
  })(tree);
  let out = text(tree);
  if (crlf) out = out.replace(/\n/g, "\r\n");
  if (out !== src) { fs.writeFileSync(path.join(ROOT, file), out); n++; }
}
console.log("готовый HTML:", files.length, "страниц, изменено", n);
