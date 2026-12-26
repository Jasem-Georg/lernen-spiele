/* «Блоки»: поле 8 на 8, три фигуры, полный ряд или столбец исчезает. Без библиотек.
   Фигуру тянут пальцем или мышью; можно нажать на неё, а потом на клетку; с клавиатуры — 1–3, стрелки, Enter.
   Три новые фигуры подбираются так, чтобы их можно было поставить все (если такой набор нашёлся).
   Партия и рекорд лежат в localStorage: jasem-bloecke. */
(function () {
  "use strict";
  var board = document.getElementById("bk-board");
  if (!board) return;
  var $ = function (id) { return document.getElementById(id); };
  var N = 8, KEY = "jasem-bloecke", lang = document.documentElement.lang;
  function tr(k, v) {
    var s = (UI[lang] && UI[lang][k]) || UI.ru[k] || k;
    for (var x in v || {}) s = s.replace("{" + x + "}", v[x]);
    return s;
  }

  function ton(n) { if (window.TON) TON.play(n); }

  // Фигуры строками: «x» — клетка. Повороты записаны отдельно.
  var SH = ["x", "xx", "x/x", "xxx", "x/x/x", "xxxx", "x/x/x/x", "xxxxx", "x/x/x/x/x", "xx/xx", "xx/xx", "xxx/xxx", "xx/xx/xx", "xxx/xxx/xxx",
    "x./xx", ".x/xx", "xx/x.", "xx/.x", "x../xxx", "..x/xxx", "xxx/x..", "xxx/..x", "xx/x./x.", "xx/.x/.x", "x./x./xx", ".x/.x/xx",
    "x../x../xxx", "..x/..x/xxx", "xxx/x../x..", "xxx/..x/..x", ".x./xxx", "xxx/.x.", "x./xx/x.", ".x/xx/.x", "xx./.xx", ".xx/xx.", "x./xx/.x", ".x/xx/x."
  ].map(function (s) {
    var rows = s.split("/"), c = [];
    rows.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] === "x") c.push([y, x]); });
    return { c: c, h: rows.length, w: rows[0].length };
  });

  var S = null, best = 0, sel = -1, cur = [3, 3], drag = null, cells = [];

  function save() { try { localStorage.setItem(KEY, JSON.stringify({ g: S.g, p: S.p, s: S.s, k: S.k, best: best })); } catch (e) {} }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (!o) return;
      best = +o.best || 0;
      if (Array.isArray(o.g) && o.g.length === 64 && Array.isArray(o.p) && o.p.length === 3 &&
        o.p.every(function (p) { return p === null || (SH[p[0]] && p[1] > 0 && p[1] < 8); }) && o.p.some(Boolean)) S = { g: o.g.map(Number), p: o.p, s: +o.s || 0, k: +o.k || 0 };
    } catch (e) {}
  }

  function fits(g, sh, y, x) {
    if (y < 0 || x < 0 || y + sh.h > N || x + sh.w > N) return false;
    return sh.c.every(function (c) { return !g[(y + c[0]) * N + x + c[1]]; });
  }
  function anywhere(g, sh) {
    for (var y = 0; y <= N - sh.h; y++) for (var x = 0; x <= N - sh.w; x++) if (fits(g, sh, y, x)) return true;
    return false;
  }
  function full(g) {
    var out = [], i, j, a, b;
    for (i = 0; i < N; i++) {
      a = b = true;
      for (j = 0; j < N; j++) { if (!g[i * N + j]) a = false; if (!g[j * N + i]) b = false; }
      if (a) out.push(["r", i]);
      if (b) out.push(["c", i]);
    }
    return out;
  }
  function lineCells(l) { var o = []; for (var j = 0; j < N; j++) o.push(l[0] === "r" ? l[1] * N + j : j * N + l[1]); return o; }
  function put(g, sh, y, x, col) {
    var h = g.slice();
    sh.c.forEach(function (c) { h[(y + c[0]) * N + x + c[1]] = col; });
    return h;
  }
  function cleared(g) { var h = g.slice(); full(g).forEach(function (l) { lineCells(l).forEach(function (i) { h[i] = 0; }); }); return h; }

  // Можно ли поставить все три в каком-нибудь порядке. Перебор ограничен, чтобы телефон не задумался.
  function solvable(g, list) {
    var left = 2500;
    return (function go(g, l) {
      if (!l.length) return true;
      for (var i = 0; i < l.length; i++) {
        var sh = SH[l[i]], rest = l.filter(function (_, j) { return j !== i; });
        for (var y = 0; y <= N - sh.h; y++) for (var x = 0; x <= N - sh.w; x++) {
          if (left-- < 0) return false;
          if (fits(g, sh, y, x) && go(cleared(put(g, sh, y, x, 1)), rest)) return true;
        }
      }
      return false;
    })(g, list);
  }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function deal() {
    var l, i;
    for (i = 0; i < 30; i++) { l = [rnd(SH.length), rnd(SH.length), rnd(SH.length)]; if (solvable(S.g, l)) break; }
    if (i === 30) l[rnd(3)] = 0;
    S.p = l.map(function (s) { return [s, 1 + rnd(7)]; });
  }

  function mini(p) {
    var sh = SH[p[0]], el = document.createElement("span");
    el.className = "bk-shape";
    el.style.gridTemplateColumns = "repeat(" + sh.w + ",var(--c))";
    sh.c.forEach(function (c) {
      var b = document.createElement("i");
      b.className = "bk-c" + p[1]; b.style.gridArea = (c[0] + 1) + "/" + (c[1] + 1);
      el.appendChild(b);
    });
    return el;
  }
  function draw() {
    S.g.forEach(function (v, i) { cells[i].className = v ? "bk-c" + v : ""; });
    $("bk-score").textContent = S.s; $("bk-best").textContent = best;
    S.p.forEach(function (p, i) {
      var b = $("bk-p" + i); b.textContent = "";
      b.disabled = !p; b.classList.toggle("no", !!p && !anywhere(S.g, SH[p[0]]));
      b.setAttribute("aria-pressed", String(i === sel));
      if (p) b.appendChild(mini(p));
    });
    $("bk-over").hidden = !dead();
    if (dead()) $("bk-end").textContent = tr("bk.end", { n: S.s });
  }
  function dead() { return !S.p.some(function (p) { return p && anywhere(S.g, SH[p[0]]); }); }
  function clearGhost() { cells.forEach(function (c) { c.classList.remove("gh", "will", "bad"); }); }
  function ghost(i, y, x, bad) {
    clearGhost();
    var p = S.p[i], sh = SH[p[0]], ok = fits(S.g, sh, y, x);
    if (!ok && !bad) return false;
    sh.c.forEach(function (c) { var q = cells[(y + c[0]) * N + x + c[1]]; if (q) q.classList.add(ok ? "gh" : "bad"); });
    if (ok) full(put(S.g, sh, y, x, 1)).forEach(function (l) { lineCells(l).forEach(function (n) { cells[n].classList.add("will"); }); });
    return ok;
  }

  function place(i, y, x) {
    var p = S.p[i], sh = p && SH[p[0]];
    if (!p || !fits(S.g, sh, y, x)) return false;
    S.g = put(S.g, sh, y, x, p[1]);
    var f = full(S.g), gain = sh.c.length, gone = {};
    if (f.length) {
      S.k++;
      gain += 5 * f.length * (f.length + 1) * S.k;
      f.forEach(function (l) { lineCells(l).forEach(function (n) { gone[n] = 1; }); });
      S.g = cleared(S.g);
    } else S.k = 0;
    S.s += gain; best = Math.max(best, S.s);
    S.p[i] = null; sel = -1;
    if (!S.p.some(Boolean)) deal();
    clearGhost(); draw(); save();
    for (var n in gone) (function (c) { c.classList.add("pop"); setTimeout(function () { c.classList.remove("pop"); }, 380); })(cells[n]);
    ton(dead() ? "lose" : f.length ? "clear" : "put");
    $("bk-say").textContent = f.length ? tr(S.k > 1 ? "bk.combo" : "bk.plus", { n: gain, k: S.k }) : "";
    return true;
  }

  function start(fresh) {
    if (fresh || !S) { S = { g: Array(64).fill(0), p: [], s: 0, k: 0 }; deal(); }
    sel = -1; $("bk-say").textContent = ""; clearGhost(); draw(); save();
  }

  // Перетаскивание: фигура плывёт над пальцем, чтобы он её не закрывал.
  function size() { return board.getBoundingClientRect().width / N; }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.el) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      drag.el = mini(S.p[drag.i]); drag.el.classList.add("bk-fly"); drag.el.style.setProperty("--c", size() + "px");
      document.body.appendChild(drag.el); $("bk-p" + drag.i).classList.add("off");
    }
    var c = size(), sh = SH[S.p[drag.i][0]], r = board.getBoundingClientRect();
    var l = e.clientX - sh.w * c / 2, t = e.clientY - sh.h * c / (e.pointerType === "mouse" ? 2 : 1) - (e.pointerType === "mouse" ? 0 : 44);
    drag.el.style.transform = "translate(" + l + "px," + t + "px)";
    var y = Math.round((t - r.top) / c), x = Math.round((l - r.left) / c);
    drag.at = ghost(drag.i, y, x) ? [y, x] : null;
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    $("bk-p" + d.i).classList.remove("off");
    if (d.el) { d.el.remove(); clearGhost(); if (d.at && e.type === "pointerup") place(d.i, d.at[0], d.at[1]); d.b.dataset.skip = "1"; setTimeout(function () { delete d.b.dataset.skip; }, 60); }
  }
  function aim(n) { var sh = SH[S.p[sel][0]]; return [Math.floor(n / N) - ((sh.h - 1) >> 1), n % N - ((sh.w - 1) >> 1)]; }
  function pick(i) {
    if (!S.p[i]) return;
    sel = sel === i ? -1 : i; ton("tap"); draw(); clearGhost();
    if (sel >= 0) $("bk-say").textContent = tr("bk.now");
  }

  for (var i = 0; i < 64; i++) { var c = document.createElement("i"); c.dataset.n = i; board.appendChild(c); cells.push(c); }
  [0, 1, 2].forEach(function (i) {
    var b = $("bk-p" + i);
    b.setAttribute("aria-label", tr("bk.piece", { n: i + 1 }));
    b.addEventListener("pointerdown", function (e) { if (S.p[i] && !drag && e.button === 0) { drag = { id: e.pointerId, i: i, b: b, x: e.clientX, y: e.clientY }; try { b.setPointerCapture(e.pointerId); } catch (x) {} } });
    b.addEventListener("click", function () { if (!b.dataset.skip) pick(i); });
  });
  addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
  board.addEventListener("pointermove", function (e) { if (sel >= 0 && !drag && e.target.dataset.n) { var a = aim(+e.target.dataset.n); ghost(sel, a[0], a[1], true); } });
  board.addEventListener("pointerleave", function () { if (!drag) clearGhost(); });
  board.addEventListener("click", function (e) { if (sel >= 0 && e.target.dataset.n) { var a = aim(+e.target.dataset.n); if (!place(sel, a[0], a[1])) { $("bk-say").textContent = tr("bk.nofit"); ton("wrong"); } } });
  $("bk").addEventListener("keydown", function (e) {
    if (/^[123]$/.test(e.key)) { pick(+e.key - 1); if (sel >= 0) { board.focus(); cur = [3, 3]; keyGhost(); } e.preventDefault(); return; }
    if (e.target !== board || sel < 0) return;
    var d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key];
    if (d) { cur[0] += d[0]; cur[1] += d[1]; keyGhost(); e.preventDefault(); }
    else if (e.key === "Enter" || e.key === " ") { if (!place(sel, cur[0], cur[1])) { $("bk-say").textContent = tr("bk.nofit"); ton("wrong"); } e.preventDefault(); }
    else if (e.key === "Escape") pick(sel);
  });
  function keyGhost() {
    var sh = SH[S.p[sel][0]];
    cur = [Math.max(0, Math.min(N - sh.h, cur[0])), Math.max(0, Math.min(N - sh.w, cur[1]))];
    ghost(sel, cur[0], cur[1], true);
  }
  ["bk-new", "bk-again"].forEach(function (id) { $(id).addEventListener("click", function () { start(true); }); });
  load(); start(false);
})();
