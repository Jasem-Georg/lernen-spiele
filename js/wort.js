/* «Угадай слово»: немецкое слово из пяти букв, шесть попыток. Слова — из словаря курса js/lex.js, только с уровнем A1–B1.
   score(попытка, слово) — ответ по буквам: 2 на месте, 1 есть в слове, 0 нет. Нужна и миниатюре на карточке (js/spiel-mini.js).
   Партия, уровень и уже показанные слова лежат в localStorage: jasem-wort. */
(function () {
  "use strict";
  function score(g, w) {
    var o = [0, 0, 0, 0, 0], left = {}, i;
    for (i = 0; i < 5; i++) if (g[i] === w[i]) o[i] = 2; else left[w[i]] = (left[w[i]] || 0) + 1;
    for (i = 0; i < 5; i++) if (!o[i] && left[g[i]] > 0) { o[i] = 1; left[g[i]]--; }
    return o;
  }
  window.WORT = { score: score };
  var box = document.getElementById("wt-board");
  if (!box) return;
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "jasem-wort", lang = document.documentElement.lang, LV = ["A1", "A2", "B1"], MAX = 6;
  function tr(k, v) {
    var s = (UI[lang] && UI[lang][k]) || UI.ru[k] || k;
    for (var x in v || {}) s = s.replace("{" + x + "}", v[x]);
    return s;
  }
  function ton(n) { if (window.TON) TON.play(n); }
  function up(s) { return s.replace(/[a-zäöü]/g, function (c) { return c.toUpperCase(); }); } // ß остаётся ß

  // Слово → записи словаря (у «essen» их две). Уровень слова — самый ранний.
  var ALL = {};
  LEX.forEach(function (x) {
    var w = up(x.de.replace(/^(der|die|das|sich) /, ""));
    if (!x.lv || LV.indexOf(x.lv) < 0 || !/^[A-ZÄÖÜß]{5}$/.test(w)) return;
    (ALL[w] = ALL[w] || []).push(x);
  });
  function level(w) { return Math.min.apply(null, ALL[w].map(function (x) { return LV.indexOf(x.lv); })); }
  function pool(l) { return Object.keys(ALL).filter(function (w) { return level(w) <= l; }); }

  var M = { l: 0, seen: [], won: 0, all: 0, w: "", g: [], x: [], hint: 0 }, cur = [], pos = 0, at = 0, mine = null, busy = false, rows = [], keys = {};
  try {
    var o = JSON.parse(localStorage.getItem(KEY));
    if (o && LV[o.l] && ALL[o.w] && Array.isArray(o.g) && o.g.concat(o.x || []).length <= MAX && o.g.concat(o.x || []).every(function (g) { return /^[A-ZÄÖÜß]{5}$/.test(g); }))
      M = { l: o.l, seen: (Array.isArray(o.seen) ? o.seen : []).filter(function (w) { return ALL[w]; }), won: +o.won || 0, all: +o.all || 0, w: o.w, g: o.g, x: o.x || [], hint: o.hint ? 1 : 0 };
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(M)); } catch (e) {} }
  // g — слова в строках, x — прежние слова, вместо которых в той же строке уже стоит исправленное. Попытку тратит и новое слово, и исправление.
  function used() { return M.g.length + M.x.length; }
  function won() { return M.g.indexOf(M.w) >= 0; }
  function over() { return used() >= MAX || won(); }

  // at — строка, в которой сейчас пишут: новая или одна из прежних; cur — её буквы, pos — клетка с курсором (5 — слово дописано), mine — недописанное новое слово.
  function open(i, c) {
    if (i === M.g.length) { cur = mine || ["", "", "", "", ""]; mine = null; }
    else { if (at === M.g.length) mine = cur; cur = M.g[i].split(""); }
    at = i; pos = c === undefined ? cur.indexOf("") : c; if (pos < 0) pos = 5;
  }
  function fresh() { mine = null; cur = ["", "", "", "", ""]; pos = 0; at = M.g.length; }
  function line() {
    var on = !busy && !over();
    rows.forEach(function (a, i) {
      var g = M.g[i], s = g && score(g, M.w), here = on && i === at;
      if (!busy) for (var c = 0; c < 5; c++) {
        var ch = here ? cur[c] : g ? g[c] : on && i === M.g.length && mine ? mine[c] : "";
        paint(i, c, ch, g && ch === g[c] ? s[c] : -1); // пока буква прежняя, её цвет остаётся
      }
      a[0].parentNode.classList.toggle("sel", here && !!g);
      a[0].parentNode.classList.toggle("gone", i >= MAX - M.x.length);
      a.forEach(function (b, c) { b.classList.toggle("cur", here && c === pos); });
    });
  }
  // Перейти в другую строку. Неотправленная правка прежнего слова при этом пропадает, недописанное новое слово остаётся.
  function move(i, c) {
    if (busy || over() || i < 0 || i > M.g.length) return;
    if (i === at) pos = c; else open(i, c);
    topic(); line(); ton("tap");
  }
  function next() {
    var p = pool(M.l), f = p.filter(function (w) { return M.seen.indexOf(w) < 0; });
    if (!f.length) { M.seen = M.seen.filter(function (w) { return p.indexOf(w) < 0; }); f = p.filter(function (w) { return w !== M.w; }); }
    M.w = f[Math.floor(Math.random() * f.length)]; M.seen.push(M.w); M.g = []; M.x = []; M.hint = 0; fresh(); busy = false;
    save(); draw();
  }
  var STATE = ["wt.no", "wt.in", "wt.ok"];
  function paint(r, c, ch, st) {
    var b = rows[r][c];
    b.textContent = ch; b.className = st >= 0 ? "s" + st : ch ? "typed" : "";
    if (st >= 0) b.setAttribute("aria-label", ch + ": " + tr(STATE[st])); else b.removeAttribute("aria-label");
  }
  function draw() {
    for (var r = 0; r < MAX; r++) {
      var g = M.g[r], s = g && score(g, M.w);
      for (var c = 0; c < 5; c++) paint(r, c, g ? g[c] : "", g ? s[c] : -1);
    }
    letters(); foot(); line();
    [].forEach.call($("wt-lv").children, function (b, i) { b.setAttribute("aria-pressed", String(i === M.l)); });
  }
  function letters() {
    var k = {};
    M.g.concat(M.x).forEach(function (g) { score(g, M.w).forEach(function (s, i) { k[g[i]] = Math.max(s, k[g[i]] === undefined ? -1 : k[g[i]]); }); });
    for (var ch in keys) if (ch.length === 1) { keys[ch].className = k[ch] >= 0 ? "s" + k[ch] : ""; keys[ch].setAttribute("aria-label", ch + (k[ch] >= 0 ? ": " + tr(STATE[k[ch]]) : "")); }
  }
  function topic() { $("wt-say").textContent = !over() && M.hint ? tr("wt.topic", { t: tr("lx.f." + ALL[M.w][0].field) }) : ""; }
  function foot() {
    var end = over();
    $("wt-won").textContent = M.won + " / " + M.all;
    $("wt-hint").disabled = end;
    topic();
    $("wt-end").hidden = !end; $("wt-kb").hidden = end;
    if (!end) return;
    $("wt-res").textContent = won() ? tr("wt.win", { n: used() }) : tr("wt.lose");
    var d = $("wt-word"); d.textContent = "";
    ALL[M.w].forEach(function (x) {
      var p = document.createElement("p"), b = document.createElement("b");
      b.lang = "de"; b.dir = "ltr"; b.textContent = x.de; p.appendChild(b);
      var more = lang === "de" ? (x.pl ? "Plural: " + x.pl : "") : x[lang] || x.ru;
      if (more) { var t = document.createElement("span"); t.textContent = more; p.appendChild(document.createElement("br")); p.appendChild(t); }
      d.appendChild(p);
    });
  }
  function shake(r) { var e = rows[r][0].parentNode; e.classList.remove("shake"); void e.offsetWidth; e.classList.add("shake"); ton("wrong"); }
  function press(k) {
    if (busy || over()) return;
    var r = at;
    if (k === "del") {
      if (!cur[pos] && pos) pos--; // стираем букву под курсором, а если там пусто, то слева
      if (cur[pos]) { cur[pos] = ""; ton("key"); }
      topic(); line(); return;
    }
    if (k === "ok") {
      var g = cur.join("");
      if (g.length < 5 || M.g.concat(M.x).indexOf(g) >= 0) { $("wt-say").textContent = tr(g.length < 5 ? "wt.short" : "wt.again"); if (g.length < 5) { pos = cur.indexOf(""); line(); } shake(r); return; }
      var s = score(g, M.w), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, w = M.w;
      if (r < M.g.length) { M.x.push(M.g[r]); M.g[r] = g; open(M.g.length); } else { M.g.push(g); fresh(); }
      if (over()) { M.all++; if (g === M.w) M.won++; }
      save(); busy = true; line(); $("wt-say").textContent = "";
      s.forEach(function (st, i) { setTimeout(function () { if (M.w !== w || !busy) return; paint(r, i, g[i], st); rows[r][i].classList.add("turn"); ton("flip"); }, calm ? 0 : i * 170); });
      setTimeout(function () {
        if (M.w !== w || !busy) return;
        busy = false; letters(); foot(); line();
        if (over()) { ton(g === M.w ? "won" : "lose"); $("wt-next").focus({ preventScroll: true }); }
      }, calm ? 0 : 1050);
      return;
    }
    if (pos < 5) { cur[pos++] = k; topic(); line(); ton("key"); }
  }

  for (var r = 0; r < MAX; r++) {
    var row = document.createElement("div"), a = [];
    for (var c = 0; c < 5; c++) { var s = document.createElement("span"); s.setAttribute("role", "img"); row.appendChild(s); a.push(s); }
    box.appendChild(row); rows.push(a);
  }
  [["Q", "W", "E", "R", "T", "Z", "U", "I", "O", "P", "Ü"], ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ö", "Ä"], ["del", "Y", "X", "C", "V", "B", "N", "M", "ß", "ok"]].forEach(function (l) {
    var d = document.createElement("div");
    l.forEach(function (k) {
      var b = document.createElement("button"); b.type = "button"; b.dataset.k = k; b.textContent = k === "del" ? "⌫" : k === "ok" ? "OK" : k;
      if (k.length > 1) b.setAttribute("aria-label", tr(k === "del" ? "wt.del" : "wt.enter"));
      d.appendChild(b); keys[k] = b;
    });
    $("wt-kb").appendChild(d);
  });
  $("wt-kb").addEventListener("pointerdown", function (e) { if (e.target.closest("button")) e.preventDefault(); }); // фокус не уходит на букву, иначе Enter нажмёт её снова
  $("wt-kb").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) press(b.dataset.k); });
  box.addEventListener("click", function (e) { // касание клетки ставит курсор: в новой строке или в прежнем слове
    rows.forEach(function (a, i) { var c = a.indexOf(e.target); if (c >= 0) move(i, c); });
  });
  LV.forEach(function (l, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "gm-btn"; b.textContent = i ? "A1–" + l : l;
    b.addEventListener("click", function () { if (i !== M.l) { M.l = i; next(); } });
    $("wt-lv").appendChild(b);
  });
  $("wt-next").addEventListener("click", next);
  $("wt-hint").addEventListener("click", function () { M.hint = 1; save(); foot(); ton("tap"); });
  addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector("dialog[open]")) return;
    if (e.key === "Enter") { if (e.target.closest("a,button")) return; if (over() && !busy) next(); else press("ok"); }
    else if (e.key === "Backspace") { press("del"); e.preventDefault(); }
    else if (/^Arrow/.test(e.key)) {
      if (busy || over()) return;
      e.preventDefault();
      if (e.key === "ArrowLeft") { pos = Math.max(0, pos - 1); line(); }
      else if (e.key === "ArrowRight") { pos = Math.min(4, pos + 1); line(); }
      else move(at + (e.key === "ArrowUp" ? -1 : 1), Math.min(4, pos));
    }
    else {
      var k = up(e.key), m = /^Key([A-Z])$/.exec(e.code);
      if (/^[A-ZÄÖÜß]$/.test(k)) press(k);
      else if (m && e.key.length === 1) press(m[1]); // русская или арабская раскладка
    }
  });
  if (M.w) { fresh(); draw(); } else next();
})();
