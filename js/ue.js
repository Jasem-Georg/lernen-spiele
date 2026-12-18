/* Переводы немецких примеров. Словарь листа лежит в js/ue/<лист>.js и вызывает
   UE.add({ "Немецкий пример.": [ru, uk, ar, sy, ku, tr] }).
   Ключ — сам немецкий текст (пробелы схлопываются), поэтому разметку листа менять не нужно.
   Отдельный пример получает строку перевода под собой, вставка внутри текста правила —
   перевод по нажатию. На немецком языке сайта переводы скрыты.
   Таблица с data-ue="off" (склонение, спряжение) не переводится по ячейкам. */
(function () {
  "use strict";
  if (window.UE) return;

  var LANGS = ["ru", "uk", "ar", "sy", "ku", "tr"];
  var RTL = { ar: 1, sy: 1, ku: 1 };
  // Листы, у которых есть словарь: адрес от /lernen/integration/ -> файл в js/ue/.
  var PAGES = {
    "regeln/adjektiv.html": "adjektiv",
    "regeln/satzzeichen.html": "satzzeichen",
    "regeln/reflexiv.html": "reflexiv",
    "trennbare/index.html": "trennbare",
    "regeln/konjunktiv.html": "konjunktiv",
    "regeln/folge.html": "folge",
    "praxis/folge.html": "praxis-folge",
    "perfekt/index.html": "perfekt"
  };
  var VERSION = "20261218b";
  var dict = {};
  var pop = null;

  function norm(text) { return String(text || "").replace(/\s+/g, " ").trim(); }
  function textOf(el) {
    var copy = el.cloneNode(true);
    copy.querySelectorAll(".ue-tr, .gloss").forEach(function (n) { n.remove(); });
    copy.querySelectorAll("br").forEach(function (n) { n.replaceWith(" "); });
    return norm(copy.textContent);
  }
  function lang() { return document.documentElement.lang; }
  function find(text) {
    var row = dict[norm(text)];
    if (!row) return null;
    var i = LANGS.indexOf(lang());
    return i < 0 ? null : row[i] || null;
  }
  function line(tag, text) {
    var node = document.createElement(tag);
    node.className = "ue-tr";
    node.textContent = text;
    node.lang = lang();
    node.dir = RTL[lang()] ? "rtl" : "ltr";
    return node;
  }

  var INLINE = ".prose, .hint, .lead, .sheet-info p, .rule p";
  var SKIP = "h1, h2, h3, nav, th, .gloss, .ue-tr, .pair, .letter, input, textarea, button, .px-in, .ki-res, .ki-write, .crumb, .vb-jump, .px-ans";

  function clear(root) {
    root.querySelectorAll(".ue-tr, .ue-row").forEach(function (n) { n.remove(); });
    root.querySelectorAll(".ue-in").forEach(function (n) {
      n.classList.remove("ue-in");
      n.removeAttribute("tabindex");
      n.removeAttribute("role");
      n.removeAttribute("aria-expanded");
    });
    closePop();
  }

  function apply() {
    var root = document.querySelector("main");
    if (!root) return;
    clear(root);
    // В арабском тексте немецкая вставка (-er, ein Tisch) должна идти слева направо.
    if (RTL[lang()]) {
      root.querySelectorAll(".prose i, .hint i, .lead i, .rule i, .sheet-info i").forEach(function (el) {
        if (!el.hasAttribute("dir") && /[A-Za-zÄÖÜäöüß]/.test(el.textContent) && !/[\u0600-\u06FF\u0400-\u04FF]/.test(el.textContent)) {
          el.setAttribute("dir", "ltr");
        }
      });
    }
    if (lang() === "de" || LANGS.indexOf(lang()) < 0) return;
    candidates(root).forEach(function (c) {
      var hit = find(c.text);
      if (!hit) return;
      if (c.kind === "row") {
        var row = document.createElement("tr");
        row.className = "ue-row";
        var td = line("td", hit);
        td.colSpan = c.el.children.length;
        row.appendChild(td);
        c.el.after(row);
      } else if (c.kind === "cell") {
        c.el.appendChild(line("span", hit));
      } else if (c.kind === "inline") {
        c.el.classList.add("ue-in");
        c.el.setAttribute("tabindex", "0");
        c.el.setAttribute("role", "button");
        c.el.setAttribute("aria-expanded", "false");
      } else {
        c.el.after(line("span", hit));
      }
    });
  }

  // Все немецкие примеры листа: строки таблиц, ячейки, отдельные примеры, вставки в тексте.
  // Пример — это немецкий текст из 2+ слов; строка «❌ …» не переводится, смысл даёт «✅ …» рядом.
  function words(text) {
    if (!/[A-Za-zÄÖÜäöüß]/.test(text) || /^❌/.test(text) || /→/.test(text)) return 0;
    // Список окончаний (-er, -es, -e) — не пример.
    if (/^(-\p{L}+[ ,]*)+$/u.test(text)) return 0;
    return text.split(" ").length;
  }
  function candidates(root) {
    var out = [];
    var rows = [];
    root.querySelectorAll("table.fv-t tbody tr:not(.ue-row)").forEach(function (tr) {
      if (tr.closest("[data-ue='off']")) return;
      var cells = tr.querySelectorAll("td");
      // Строка — одно предложение, разбитое по колонкам (порядок слов, рамка глагола).
      if (cells.length < 2 || tr.querySelector("td[data-i18n]")) return;
      if (tr.querySelector("td[lang]") && !tr.querySelector("td.fv-v")) return;
      out.push({ kind: "row", el: tr, text: Array.prototype.map.call(cells, textOf).join(" ") });
      rows.push(tr);
    });
    root.querySelectorAll("table.de td, table td[lang='de']").forEach(function (td) {
      if (td.closest("[data-ue='off'], .ue-row") || td.querySelector(".gloss") || td.hasAttribute("data-i18n")) return;
      if (rows.indexOf(td.parentElement) >= 0) return;
      var text = textOf(td);
      if (words(text) >= 2) out.push({ kind: "cell", el: td, text: text });
    });
    root.querySelectorAll("[lang='de'], [lang='de'] > p, .prose i, .hint i, .lead i, .rule i").forEach(function (el) {
      if (el.closest(SKIP) || el.closest("table, [data-ue='off']")) return;
      if (el.querySelector("[lang='de'], .gloss, p")) return;
      // Уже переведён старым способом: строка .gloss сразу под примером.
      var next = el.nextElementSibling;
      if (next && next.classList.contains("gloss")) return;
      // Неверный вариант «❌ …» внутри текста правила.
      var before = el.previousSibling;
      if (before && before.nodeType === 3 && /❌\s*$/.test(before.textContent)) return;
      var text = textOf(el);
      if (words(text) < 2) return;
      out.push({ kind: el.closest(INLINE) ? "inline" : "block", el: el, text: text });
    });
    return out;
  }

  // Примеры без перевода — для проверки листа.
  function missing() {
    var root = document.querySelector("main");
    if (!root) return [];
    var seen = {};
    return candidates(root).filter(function (c) {
      if (dict[norm(c.text)] || seen[c.text]) return false;
      if (/[А-Яа-яЁё]/.test(c.text)) return false;
      seen[c.text] = 1;
      return true;
    }).map(function (c) { return c.kind + " | " + c.text; });
  }

  function closePop() {
    if (!pop) return;
    var owner = document.querySelector(".ue-in[aria-expanded='true']");
    if (owner) owner.setAttribute("aria-expanded", "false");
    pop.remove();
    pop = null;
  }
  function openPop(el) {
    var hit = find(textOf(el));
    if (!hit) return;
    closePop();
    pop = line("div", hit);
    pop.className = "ue-pop";
    pop.setAttribute("role", "status");
    document.body.appendChild(pop);
    var r = el.getBoundingClientRect();
    var w = pop.offsetWidth;
    var left = Math.min(Math.max(8, r.left + window.scrollX), window.scrollX + document.documentElement.clientWidth - w - 8);
    pop.style.left = left + "px";
    pop.style.top = (r.bottom + window.scrollY + 6) + "px";
    el.setAttribute("aria-expanded", "true");
  }
  document.addEventListener("click", function (event) {
    var el = event.target.closest && event.target.closest(".ue-in");
    if (el) {
      var open = el.getAttribute("aria-expanded") === "true";
      if (open) closePop(); else openPop(el);
      return;
    }
    if (pop && !event.target.closest(".ue-pop")) closePop();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closePop(); return; }
    var el = event.target.closest && event.target.closest(".ue-in");
    if (el && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      el.click();
    }
  });
  window.addEventListener("resize", closePop);

  function page() {
    var path = location.pathname.replace(/^\/(uk|de|tr|ar|ru|sy|ku)\//, "/");
    path = path.replace(/^\/lernen\/integration\//, "");
    if (!path || /\/$/.test(path)) path += "index.html";
    return PAGES[path] || null;
  }

  window.UE = {
    add: function (rows) {
      Object.keys(rows).forEach(function (k) { dict[norm(k)] = rows[k]; });
      apply();
    },
    apply: apply,
    missing: missing,
    has: function (text) { return !!dict[norm(text)]; },
    page: page,
    pages: PAGES
  };

  var name = page();
  if (name) {
    var tag = document.createElement("script");
    tag.src = "/js/ue/" + name + ".js?v=" + VERSION;
    document.head.appendChild(tag);
  }
})();
