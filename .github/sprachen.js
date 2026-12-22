// Собирает страницы раздела на других языках: /uk/lernen/integration/…
// Запускается при публикации до sitemap.py. Тексты берёт из js/ui*.js, gloss*.js и letters.js,
// заголовки и описания для поиска — из .github/sprachen/<язык>.txt (страница | заголовок | описание).
// Результат в git не хранится. Домашний сервер: node .github/sprachen.js после правки страниц.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, ".."), PART = "lernen/integration/", SITE = "https://jasem.tastevault.online/";
// Имя сайта в конце каждого заголовка. На русских страницах оно стоит прямо в <title>.
const NAME = "Ach so, Jasem!";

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

function build(lang) {
  const rtl = RTL.includes(lang), pack = box.UI[lang], ru = box.UI.ru, say = k => pack[k] != null ? pack[k] : ru[k];
  const seo = {};
  for (const line of fs.readFileSync(path.join(__dirname, "sprachen", lang + ".txt"), "utf8").split(/\r?\n/)) {
    if (!line.trim()) continue;
    const [p, t, d] = line.split(" | ");
    if (!d) throw new Error(`${lang}.txt: неполная строка «${line}»`);
    seo[p] = { t, d };
  }
  const out = path.join(ROOT, lang);
  fs.rmSync(out, { recursive: true, force: true });
  const files = fs.readdirSync(path.join(ROOT, PART), { recursive: true }).map(f => f.replace(/\\/g, "/")).filter(f => f.endsWith(".html")).sort();
  const lost = files.filter(f => !seo[f]);
  if (lost.length) throw new Error(`Нет заголовка и описания в .github/sprachen/${lang}.txt:\n` + lost.join("\n"));
  for (const f of files) {
    const src = fs.readFileSync(path.join(ROOT, PART, f), "utf8");
    const tree = parse(src, f);
    if (text(tree) !== src) throw new Error(f + ": страница разобрана с потерями");
    const here = new URL("http://x/" + PART + f);
    const own = u => u.replace(SITE + PART, SITE + lang + "/" + PART);
    (function walk(n, up) {
      if (typeof n === "string") return;
      if (n.tag) {
        const key = attr(n, "data-i18n"), id = attr(n, "id"), name = attr(n, "name"), prop = attr(n, "property");
        if (n.tag === "html") { set(n, "lang", lang); set(n, "data-page-lang", lang); if (rtl) set(n, "dir", "rtl"); }
        if (n.tag === "title") { n.kids = [esc(seo[f].t + " · " + NAME)]; return; }
        if (n.tag === "meta" && name === "description") set(n, "content", seo[f].d);
        if (n.tag === "meta" && prop === "og:url") set(n, "content", own(attr(n, "content")));
        if (n.tag === "link" && attr(n, "rel") === "canonical") { set(n, "href", own(attr(n, "href"))); return; }
        // Язык здесь задан адресом, а не выбором посетителя.
        if (n.tag === "script" && n.kids.length && n.kids[0].includes("jasem-lang"))
          n.kids = [n.kids[0].replace("h.lang=l;", `l='${lang}';h.lang=l;`)];
        for (const a of ["href", "src"]) {
          const v = attr(n, a);
          if (!v || /^([a-z]+:|\/|#|\?)/i.test(v)) continue;
          const u = new URL(v.replace(/&amp;/g, "&"), here);
          if (!u.pathname.startsWith("/" + PART)) set(n, a, u.pathname + u.search + u.hash);
        }
        if (attr(n, "data-i18n-alt") !== null) set(n, "alt", say(attr(n, "data-i18n-alt")));
        for (const a of ["src", "href"]) if (attr(n, "data-lang-" + a) !== null) set(n, a, attr(n, "data-lang-" + a).replace("{}", lang));
        if (key !== null && say(key) != null) {
          const aria = attr(n, "data-i18n-aria") !== null;
          if (aria) set(n, "aria-label", say(key));
          if (attr(n, "data-i18n-html") !== null) n.kids = [say(key)];
          // Пустое место с подписью заполнит скрипт страницы.
          else if (!aria || (n.kids.length && n.kids.every(k => !k.tag) && n.kids.join("").trim())) n.kids = [esc(say(key))];
        }
        if (has(n, "gloss") && attr(n, "data-g")) {
          const row = box.GLOSS[attr(n, "data-g")] || {};
          // В немецкой версии подсказки с переводом не нужны.
          if (lang === "de") { n.kids = []; set(n, "hidden", ""); }
          else if (row[lang]) { n.kids = [esc(row[lang])]; set(n, "lang", lang); if (rtl) set(n, "dir", "rtl"); }
        }
        if (has(n, "ru") && id) {
          if (lang === "de") n.kids = [];
          else if (box.PACKS[id] && box.PACKS[id][lang]) { n.kids = [box.PACKS[id][lang]]; set(n, "lang", lang); if (rtl) set(n, "dir", "rtl"); }
        }
        if (n.tag === "button" && up && has(up, "letter")) { n.kids = [esc(say("show"))]; if (lang === "de") set(n, "hidden", ""); }
        // Из готовых рассказов остаётся только текст на языке страницы.
        const packs = n.kids.filter(k => k.tag && has(k, "langpack"));
        if (packs.some(k => attr(k, "data-lang") === lang)) {
          n.kids = n.kids.filter(k => !packs.includes(k) || attr(k, "data-lang") === lang);
          n.kids.forEach(k => { if (k.tag && has(k, "langpack")) set(k, "hidden", null); });
        }
      }
      n.kids.forEach(k => walk(k, n));
    })(tree, null);
    const to = path.join(out, PART, f);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, text(tree));
  }
  console.log(`${lang}: ${files.length} страниц`);
}
for (const f of fs.readdirSync(path.join(__dirname, "sprachen"))) build(f.replace(/\.txt$/, ""));
