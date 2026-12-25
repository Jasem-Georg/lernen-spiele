// Общее для сборки страниц: надписи, разбор HTML и готовое содержание, которое иначе рисуют скрипты.
// Нужно, чтобы ссылки и текст были в самом HTML: поиск видит их без скриптов.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const box = { console }; box.window = box; box.document = { addEventListener() {} };
vm.createContext(box);
for (const f of ["ui", "ui-lang", "ui-more", "ui-en", "gloss", "gloss-sheets", "letters"])
  vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f + ".js"), "utf8"), box);

const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
const RTL = ["ar", "sy", "ku"];
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escA = s => esc(s).replace(/"/g, "&quot;");

// Дерево хранит исходный текст тегов: без правок страница собирается обратно байт в байт.
function parse(src, file) {
  const top = { kids: [] }, stack = [top];
  const re = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi;
  let at = 0, m;
  const add = x => stack[stack.length - 1].kids.push(x);
  while ((m = re.exec(src))) {
    if (m.index > at) add(src.slice(at, m.index));
    at = re.lastIndex;
    if (!m[2]) { add(m[0]); continue; }
    const tag = m[2].toLowerCase();
    if (m[1]) {
      const node = stack.pop();
      if (node.tag !== tag) throw new Error(`${file}: </${tag}> закрывает <${node.tag}>`);
      node.close = m[0];
      continue;
    }
    const node = { tag, open: m[0], kids: [], close: "" };
    add(node);
    if (VOID.test(tag) || /\/>$/.test(m[0])) continue;
    if (tag === "script" || tag === "style") {
      const end = src.indexOf("</" + tag, at), stop = src.indexOf(">", end) + 1;
      node.kids.push(src.slice(at, end)); node.close = src.slice(end, stop);
      at = re.lastIndex = stop;
      continue;
    }
    stack.push(node);
  }
  if (stack.length !== 1) throw new Error(`${file}: не закрыт <${stack[stack.length - 1].tag}>`);
  if (at < src.length) add(src.slice(at));
  return top;
}
const text = n => typeof n === "string" ? n : (n.open || "") + n.kids.map(text).join("") + (n.close || "");
function attr(n, name) {
  const m = n.open.match(new RegExp(`\\s${name}(?:="([^"]*)")?(?=[\\s>/])`));
  return m ? (m[1] === undefined ? "" : m[1]) : null;
}
function set(n, name, value) {
  const re = new RegExp(`(\\s${name})(?:="[^"]*")?(?=[\\s>/])`);
  if (value === null) n.open = n.open.replace(re, "");
  else if (re.test(n.open)) n.open = n.open.replace(re, () => ` ${name}="${escA(value)}"`);
  else n.open = n.open.replace(/\s*(\/?)>$/, (x, end) => ` ${name}="${escA(value)}"${end}>`);
}
const has = (n, cls) => (attr(n, "class") || "").split(/\s+/).includes(cls);

const say = (lang, k, vars) => { const v = box.UI[lang][k] != null ? box.UI[lang][k] : box.UI.ru[k]; return v == null ? v : vars ? v.replace(/\{(\w+)\}/g, (m, x) => vars[x] != null ? vars[x] : m) : v; };
// Скрипты разделов на нужном языке, без браузера.
const kits = {};
function kit(lang) {
  if (kits[lang]) return kits[lang];
  const w = { console, tr: (k, v) => { const s = say(lang, k, v); return s == null ? k : s; }, location: { pathname: "/", search: "", hash: "" }, UI: box.UI,
    document: { documentElement: { lang }, addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; }, readyState: "complete" } };
  w.window = w;
  vm.createContext(w);
  const load = (f) => vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), w, { filename: f });
  load("struktur.js");
  fs.readdirSync(path.join(ROOT, "js")).filter((f) => /^englisch-(\d+|woerter.*)\.js$/.test(f)).forEach(load);
  load("englisch.js");
  return (kits[lang] = w);
}
// Наполняет страницу file (адрес внутри сайта): списки разделов, листы английского, пустые подписи карточек.
function fill(tree, file, lang) {
  const w = kit(lang), put = (n, html) => { n.kids = parse(html, file).kids; };
  (function walk(n, inLink) {
    if (typeof n === "string") return;
    if (n.tag) {
      const kind = attr(n, "data-struktur"), key = attr(n, "data-i18n");
      if (kind === "sub") {
        n.kids = n.kids.filter((k) => !(k.tag && attr(k, "data-st") !== null));
        n.kids.unshift(...parse(`<div data-st style="display:contents">${w.STRUKTUR.html(kind, "/" + file)}</div>`, file).kids);
      } else if (kind && kind !== "site") put(n, w.STRUKTUR.html(kind, "/" + file));
      if (attr(n, "id") === "englisch") put(n, w.ENGLISCH_HTML(attr(n, "data-id")));
      if (n.tag === "a") inLink = true;
      if ((inLink || kind || /^(summary|p|li|b|span|h2)$/.test(n.tag)) && key && !n.kids.length && attr(n, "data-i18n-aria") === null && attr(n, "data-i18n-html") === null && !has(n, "say-none") && say(lang, key) != null) n.kids = [esc(say(lang, key))];
    }
    n.kids.forEach((k) => walk(k, inLink));
  })(tree, false);
  return tree;
}
module.exports = { ROOT, box, parse, text, attr, set, has, esc, say, kit, fill, RTL };
