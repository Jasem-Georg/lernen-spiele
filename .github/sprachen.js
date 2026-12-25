// Собирает страницы раздела на других языках: /uk/lernen/integration/…
// Запускается при публикации до sitemap.py. Тексты берёт из js/ui*.js, gloss*.js и letters.js,
// заголовки и описания для поиска — из .github/sprachen/<язык>.txt (страница | заголовок | описание).
// Раздел «Английский» собирается так же, но только по-немецки: заголовки — .github/englisch-seo.js.
// Результат в git не хранится. Домашний сервер: node .github/sprachen.js после правки страниц.
"use strict";
const fs = require("fs"), path = require("path");
const { ROOT, box, parse, text, attr, set, has, esc, fill, RTL } = require("./baum.js");
const PART = "lernen/integration/", SITE = "https://jasem.tastevault.online/";
// Имя сайта в конце каждого заголовка. На русских страницах оно стоит прямо в <title>.
const NAME = "Ach so, Jasem!";

// Отдельная страница на всех языках: Солнечная система. Её строка в <язык>.txt начинается с полного адреса.
const SOL = "lernen/grundschule/sonnensystem.html";
const ENG = "lernen/englisch/", seoEng = require("./englisch-seo.js");
// Какие разделы есть на своём адресе у этого языка; тот же список — OWN и OWN_ENG в js/i18n.js.
const partsOf = (lang) => lang === "de" ? [PART, ENG, SOL] : [PART, SOL];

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
  const all = files.map(f => [PART, f, seo[f]]);
  if (!seo[SOL]) throw new Error(`Нет строки ${SOL} в ${lang}.txt`);
  all.push(["lernen/grundschule/", "sonnensystem.html", seo[SOL]]);
  if (partsOf(lang).includes(ENG)) {
    const w = require("./baum.js").kit(lang), info = {};
    for (const c of w.STRUKTUR.plan()) for (const [id, name, kind] of c.s) info[id] = [name, c.g, kind, say("en.d." + id), ((w.ENGLISCH[id] || {}).q || []).length, ((w.ENGLISCH[id] || {}).b || []).some(b => b.t)];
    for (const f of fs.readdirSync(path.join(ROOT, ENG)).filter(f => /\.html$/.test(f) && !/^words-\d/.test(f)).sort()) {
      const id = f.slice(0, -5);
      all.push([ENG, f, seoEng(id, lang, ...(info[id] || []))]);
    }
  }
  for (const [part, f, seoRow] of all) {
    const src = fs.readFileSync(path.join(ROOT, part, f), "utf8");
    const tree = parse(src, f);
    if (text(tree) !== src) throw new Error(f + ": страница разобрана с потерями");
    fill(tree, part + f, lang);
    const here = new URL("http://x/" + part + f);
    const own = u => u.replace(SITE + part, SITE + lang + "/" + part);
    (function walk(n, up) {
      if (typeof n === "string") return;
      if (n.tag) {
        const key = attr(n, "data-i18n"), id = attr(n, "id"), name = attr(n, "name"), prop = attr(n, "property");
        if (n.tag === "html") { set(n, "lang", lang); set(n, "data-page-lang", lang); if (rtl) set(n, "dir", "rtl"); }
        if (n.tag === "title") { n.kids = [esc(seoRow.t + " · " + NAME)]; return; }
        if (n.tag === "meta" && name === "description") set(n, "content", seoRow.d);
        if (n.tag === "meta" && prop === "og:url") set(n, "content", own(attr(n, "content")));
        if (n.tag === "link" && attr(n, "rel") === "canonical") { set(n, "href", own(attr(n, "href"))); return; }
        // Язык здесь задан адресом, а не выбором посетителя.
        if (n.tag === "script" && n.kids.length && n.kids[0].includes("jasem-lang"))
          n.kids = [n.kids[0].replace("h.lang=l;", `l='${lang}';h.lang=l;`)];
        for (const a of ["href", "src"]) {
          const v = attr(n, a);
          if (!v || /^([a-z]+:|#|\?)/i.test(v)) continue;
          if (v[0] === "/") {
            if (n.tag === "a" && attr(n, "hreflang") === null && partsOf(lang).some(p => v.startsWith("/" + p))) set(n, a, "/" + lang + v.replace(/&amp;/g, "&"));
            continue;
          }
          const u = new URL(v.replace(/&amp;/g, "&"), here);
          if (!partsOf(lang).some(p => u.pathname.startsWith("/" + p))) set(n, a, u.pathname + u.search + u.hash);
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
    const to = path.join(out, part, f);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.writeFileSync(to, text(tree));
  }
  console.log(`${lang}: ${all.length} страниц`);
}
for (const f of fs.readdirSync(path.join(__dirname, "sprachen"))) build(f.replace(/\.txt$/, ""));
