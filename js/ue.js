/* Переводы немецких примеров. Словарь листа лежит в js/ue/<лист>.js и вызывает
   UE.add({ "Немецкий пример.": [ru, uk, ar, sy, ku, tr] }).
   Ключ — сам немецкий текст (пробелы схлопываются), поэтому разметку листа менять не нужно.
   Отдельный пример получает строку перевода под собой, вставка внутри текста правила —
   перевод по нажатию. На немецком языке сайта переводы скрыты.
   Таблица с data-ue="off" (склонение, спряжение) не переводится по ячейкам. */
(function () {
  "use strict";
  if (window.UE) return;

  var LANGS = ["ru", "uk", "ar", "sy", "ku", "tr", "en"];
  var RTL = { ar: 1, sy: 1, ku: 1 };
  // Листы, у которых есть словарь: адрес от /lernen/integration/ -> файл в js/ue/.
  var PAGES = {
    "regeln/adjektiv.html": "adjektiv",
    "regeln/satzzeichen.html": "satzzeichen",
    "regeln/reflexiv.html": "reflexiv",
    "trennbare/index.html": "trennbare",
    "regeln/konjunktiv.html": "konjunktiv",
    "regeln/folge.html": "folge",
    "regeln/ziel.html": "ziel",
    "regeln/alle.html": "alle",
    "regeln/masse.html": "masse",
    "regeln/genus.html": "genus",
    "regeln/weg-trainer.html": "weg-trainer",
    "regeln/artikel-trainer.html": "artikel-trainer",
    "regeln/konjugation/trainer.html": "konjugation-trainer",
    "praxis/folge.html": "praxis-folge",
    "perfekt/index.html": "perfekt",
    "briefe/aufbau.html": "aufbau",
    "briefe/umschlag.html": "umschlag",
    "regeln/modalverben.html": "modalverben",
    "regeln/wortstellung.html": "wortstellung",
    "regeln/kasus.html": "kasus",
    "regeln/imperativ.html": "imperativ",
    "regeln/vergleich.html": "vergleich",
    "regeln/grund.html": "grund",
    "regeln/sonst.html": "sonst",
    "regeln/tun-machen.html": "tun-machen",
    "regeln/nehmen.html": "nehmen",
    "lexikon/umgang.html": "umgang",
    "regeln/zahlen.html": "zahlen",
    "uhr/index.html": "uhr",
    "regeln/alphabet.html": "alphabet",
    "regeln/praepositionen.html": "praepositionen",
    "regeln/pronomen.html": "pronomen"
  };
  var VERSION = "20261224a";
  var dict = {};
  var pop = null;

  function norm(text) { return String(text || "").replace(/\u00ad/g, "").replace(/\s+/g, " ").replace(/[–—]/g, "—").trim(); }
  function textOf(el) {
    var copy = el.cloneNode(true);
    copy.querySelectorAll(".ue-tr, .gloss, .br-n, button.say").forEach(function (n) { n.remove(); });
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
  var SKIP = "h1, h2, h3, nav, th, .gloss, .ue-tr, .pair, .letter, input, textarea, button, .px-in, .ki-res, .ki-write, .crumb, .vb-jump, .px-ans, .ab-l, .rd-kicker";

  function clear(root) {
    root.querySelectorAll(".ue-tr, .ue-row, .ue-btn").forEach(function (n) { n.remove(); });
    root.querySelectorAll(".ue-cell, .ue-src").forEach(function (n) {
      n.classList.remove("ue-cell", "ue-src");
      n._ue = null;
    });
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
        c.el.classList.add("ue-src");
        c.el._ue = hit;
      } else if (c.kind === "cell") {
        c.el.appendChild(line("span", hit));
        c.el.classList.add("ue-cell");
        c.el._ue = hit;
      } else if (c.kind === "inline") {
        c.el.classList.add("ue-in");
        c.el.setAttribute("tabindex", "0");
        c.el.setAttribute("role", "button");
        c.el.setAttribute("aria-expanded", "false");
      } else {
        c.el.after(line("span", hit));
      }
    });
    tables(root);
  }

  // Таблицы. Колонка, где перевод почти не длиннее немецкого текста, показывает перевод сразу.
  // Остальные переводы таблицы открывает кнопка «Перевод» у её заголовка,
  // а нажатие на ячейку показывает перевод только этой ячейки.
  var canvas = null;
  function textWidth(text, el) {
    canvas = canvas || document.createElement("canvas");
    var ctx = canvas.getContext("2d");
    var cs = getComputedStyle(el);
    ctx.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    return ctx.measureText(text).width;
  }
  function tables(root) {
    root.querySelectorAll("table").forEach(function (table) {
      var spans = table.querySelectorAll("td.ue-cell > .ue-tr");
      var rows = table.querySelectorAll("tr.ue-row");
      if (!spans.length && !rows.length) return;
      var cols = {};
      spans.forEach(function (span) {
        var td = span.parentElement;
        var col = cols[td.cellIndex] || (cols[td.cellIndex] = { de: 0, tr: 0, spans: [] });
        col.de = Math.max(col.de, textWidth(textOf(td), td));
        col.tr = Math.max(col.tr, textWidth(span.textContent, span));
        col.spans.push(span);
      });
      var more = rows.length > 0;
      Object.keys(cols).forEach(function (key) {
        var col = cols[key];
        // Сразу — только короткие переводы (я, ты, точка): не длиннее немецкого и не шире 9em.
        if (col.tr <= col.de * 1.15 + 6 && col.tr <= 9 * parseFloat(getComputedStyle(table).fontSize)) {
          col.spans.forEach(function (span) {
            span.classList.add("ue-keep");
            span.parentElement.classList.remove("ue-cell");
          });
        } else {
          more = true;
        }
      });
      if (more) addButton(table);
    });
  }
  function label() {
    var text = typeof window.tr === "function" ? window.tr("ue.btn") : "";
    return text && text !== "ue.btn" ? text : "Перевод";
  }
  function slotFor(table) {
    var box = table.closest(".vb-scroll") || table;
    var prev = box.previousElementSibling;
    while (prev) {
      if (prev.classList.contains("card-head")) return prev.querySelector(".card-tools");
      if (prev.classList.contains("hint") || prev.classList.contains("sheet-info") || prev.classList.contains("fit-notes")) {
        prev = prev.previousElementSibling;
        continue;
      }
      break;
    }
    return null;
  }
  function headFor(table) {
    var box = table.closest(".vb-scroll") || table;
    var prev = box.previousElementSibling;
    while (prev && (prev.classList.contains("hint") || prev.classList.contains("fit-notes"))) prev = prev.previousElementSibling;
    if (!prev) return null;
    if (prev.classList.contains("ue-head")) return prev.querySelector("h3, h4, .fv-g");
    return prev.matches("h3, h4, .fv-g") ? prev : null;
  }
  function addButton(table) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ue-btn";
    var ico = document.createElement("span");
    ico.className = "ue-ico";
    ico.setAttribute("aria-hidden", "true");
    ico.textContent = "文A";
    var word = document.createElement("span");
    word.className = "ue-word";
    word.textContent = label();
    btn.appendChild(ico);
    btn.appendChild(word);
    btn.title = label();
    btn.setAttribute("aria-label", label());
    btn.setAttribute("aria-pressed", table.classList.contains("ue-on") ? "true" : "false");
    btn.addEventListener("click", function () {
      var on = table.classList.toggle("ue-on");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      closePop();
    });
    var slot = slotFor(table);
    var head = headFor(table);
    if (slot) {
      slot.insertBefore(btn, slot.firstChild);
    } else if (head) {
      // Заголовок таблицы и кнопка в одной строке.
      var row = head.parentElement;
      if (!row.classList.contains("ue-head")) {
        row = document.createElement("div");
        row.className = "ue-head";
        head.before(row);
        row.appendChild(head);
      }
      row.appendChild(btn);
    } else {
      btn.classList.add("ue-btn-bar");
      var box = table.closest(".vb-scroll") || table;
      box.parentNode.insertBefore(btn, box);
    }
  }

  // Все немецкие примеры листа: строки таблиц, ячейки, отдельные примеры, вставки в тексте.
  // Пример — это немецкий текст из 2+ слов; строка «❌ …» не переводится, смысл даёт «✅ …» рядом.
  function words(text) {
    if (!/[A-Za-zÄÖÜäöüß]/.test(text) || /^❌/.test(text) || /→/.test(text)) return 0;
    // Список окончаний (-er, -es, -e) — не пример.
    if (/^(-\p{L}+[ ,]*)+$/u.test(text)) return 0;
    // Шаблон окончания (am …sten, der …ste) — не пример.
    if (/…\p{L}/u.test(text)) return 0;
    // Адрес (индекс и город) не переводится.
    if (/\b\d{4,5} [A-ZÄÖÜ]/.test(text)) return 0;
    // Буквы и их замены (ä, ö, ü; B — e — r) — не пример.
    if (!/\p{L}{3}/u.test(text)) return 0;
    // Запись времени цифрами (14:30 Uhr) понятна без перевода.
    if (/^\d{1,2}[:.]\d{2} Uhr$/.test(text)) return 0;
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
  function openPop(el, text) {
    var hit = text || find(textOf(el));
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
    if (el.classList.contains("ue-in")) el.setAttribute("aria-expanded", "true");
  }
  document.addEventListener("click", function (event) {
    var el = event.target.closest && event.target.closest(".ue-in");
    if (el) {
      var open = el.getAttribute("aria-expanded") === "true";
      if (open) closePop(); else openPop(el);
      return;
    }
    // Ячейка таблицы: своя ссылка или кнопка в ячейке важнее перевода.
    var cell = event.target.closest && event.target.closest("td.ue-cell, tr.ue-src > td");
    if (cell && !event.target.closest("a, button, input, .col-grip") && !cell.closest("table.ue-on")) {
      var owner = cell.classList.contains("ue-cell") ? cell : cell.parentElement;
      if (pop && pop._owner === owner) { closePop(); return; }
      openPop(cell, owner._ue);
      if (pop) pop._owner = owner;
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
    var path = location.pathname.replace(/^\/(uk|de|en|tr|ar|ru|sy|ku)\//, "/");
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
