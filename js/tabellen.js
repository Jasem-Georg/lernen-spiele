/*
 * Раздел «Таблицы»: те же таблицы, что на листах, подряд на одной странице.
 * Копий здесь нет: список листов берётся из js/struktur.js (tab: 1), сами таблицы —
 * из html листов при открытии страницы. Правка на листе сразу видна и тут.
 */
(function () {
  function grab(sheet) {
    return fetch(sheet.href, { cache: "no-cache" }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return res.text();
    }).then(function (html) {
      sheet.doc = new DOMParser().parseFromString(html, "text/html");
      return sheet;
    }).catch(function () { return sheet; });
  }

  // Стиль листа нужен его таблицам; одинаковые куски второй раз не ставятся.
  var styles = {};
  function style(doc) {
    doc.querySelectorAll("head style").forEach(function (el) {
      if (styles[el.textContent]) return;
      styles[el.textContent] = 1;
      document.head.appendChild(document.importNode(el, true));
    });
  }

  function idOf(href) {
    var parts = href.replace(/\.html$/, "").split("/");
    var last = parts.pop();
    return "tb-" + (last === "index" ? parts.pop() : last);
  }

  // Заголовок ведёт на своё место на листе: там правило и объяснения.
  function heading(el, href) {
    var h = document.createElement("h3");
    var a = document.createElement("a");
    a.href = href + (el.id ? "#" + el.id : "");
    if (el.hasAttribute("data-i18n")) a.setAttribute("data-i18n", el.getAttribute("data-i18n"));
    Array.from(el.childNodes).forEach(function (node) { a.appendChild(document.importNode(node, true)); });
    h.appendChild(a);
    return h;
  }

  function section(sheet) {
    var out = document.createElement("section");
    out.className = "sheet-screen" + (sheet.lv ? " lv-" + sheet.lv : "");
    var id = idOf(sheet.href);
    out.innerHTML = "<div class=\"card-head\"><h2 id=\"" + id + "\" data-i18n=\"" + sheet.t + "\"></h2></div>" +
      "<p class=\"hint\"><a href=\"" + sheet.href + "\" data-i18n=\"tb.rule\"></a></p>";
    if (!sheet.doc) {
      out.insertAdjacentHTML("beforeend", "<p data-i18n=\"tb.err\"></p>");
      return out;
    }
    style(sheet.doc);
    var base = new URL(sheet.href, location.origin);
    var wait = { head: null, note: null };
    sheet.doc.querySelectorAll("main h2, main h3, main .fv-g, main table.vb-table").forEach(function (el) {
      if (el.tagName !== "TABLE") {
        if (el.classList.contains("fv-g")) wait.note = el;
        else wait = { head: el, note: null };
        return;
      }
      if (wait.head) out.appendChild(heading(wait.head, sheet.href));
      if (wait.note) out.appendChild(document.importNode(wait.note, true));
      wait = { head: null, note: null };
      var box = document.createElement("div");
      box.className = "vb-scroll";
      var table = document.importNode(el, true);
      table.querySelectorAll("[id]").forEach(function (x) { x.removeAttribute("id"); });
      table.querySelectorAll("a[href]").forEach(function (a) { a.href = new URL(a.getAttribute("href"), base).pathname + new URL(a.getAttribute("href"), base).search + new URL(a.getAttribute("href"), base).hash; });
      box.appendChild(table);
      out.appendChild(box);
    });
    return out;
  }

  function build(sheets) {
    var nav = document.getElementById("tb-nav");
    var host = document.getElementById("tb-host");
    sheets.forEach(function (sheet) {
      var a = document.createElement("a");
      a.href = "#" + idOf(sheet.href);
      a.setAttribute("data-i18n", sheet.t);
      nav.appendChild(a);
      host.appendChild(section(sheet));
    });
    if (window.ZahlText) ZahlText.rows();
    // Якорь появился только сейчас, браузер его уже искал и не нашёл.
    if (location.hash.length > 1) setTimeout(function () {
      var el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView();
    }, 60);
  }

  // Выбранный уровень раздела — сверху, остальные таблицы за ним. Сменили уровень — собираем страницу заново.
  var level = STRUKTUR.focus("/lernen/integration/");
  function mine(sheet) { return !level || !sheet.lv || sheet.lv === level; }
  document.addEventListener("stufe", function () { location.reload(); });
  var order = STRUKTUR.tables();
  order = order.filter(mine).concat(order.filter(function (s) { return !mine(s); }));
  window.PAGE_READY = Promise.all(order.map(grab)).then(function (sheets) {
    if (document.readyState !== "loading") return build(sheets);
    return new Promise(function (ok) {
      document.addEventListener("DOMContentLoaded", function () { build(sheets); ok(); });
    });
  });
})();
