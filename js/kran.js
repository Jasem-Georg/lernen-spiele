/* «Кран» — вторая игра страницы «Блоки»: кран опускает контейнеры в трюм. Правила, набор фигур и рисунки свои, без библиотек.
   Поле 9 на 13. Груз — из двух, трёх или пяти клеток. Полный ряд увозят, а остатки грузов падают дальше целыми кусками и могут собрать новый ряд: это цепочка.
   make, step, turn, side, lock, fall, clear, draw от страницы не зависят: их берут миниатюра (js/spiel-mini.js) и проверка (.github/kran.js).
   Клетка поля: 0 — пусто, иначе номер груза * 8 + цвет. Партия и рекорд лежат в localStorage: jasem-kran. */
(function () {
  "use strict";
  var W = 9, H = 13;
  // Клетки груза и как часто он приходит. Цвет — номер в COL.
  var SH = [["xx", 3, 1], ["xxx", 4, 2], ["x./xx", 5, 3], ["xx./xxx", 3, 4], ["x../x../xxx", 2, 5], ["x.x/xxx", 2, 6], [".x./xxx/.x.", 1, 7]].map(function (s) {
    var c = []; s[0].split("/").forEach(function (r, y) { r.split("").forEach(function (k, x) { if (k === "x") c.push([y, x]); }); });
    return { c: c, often: s[1], col: s[2] };
  });
  var COL = ["", "#d8572a", "#e8a628", "#3f9d6b", "#2f86b8", "#b04a6f", "#7a68c4", "#c9d1d9"];

  function norm(c) { var y = Math.min.apply(0, c.map(function (p) { return p[0]; })), x = Math.min.apply(0, c.map(function (p) { return p[1]; })); return c.map(function (p) { return [p[0] - y, p[1] - x]; }); }
  function wide(c) { return 1 + Math.max.apply(0, c.map(function (p) { return p[1]; })); }
  function pick(rnd) { var n = SH.reduce(function (a, s) { return a + s.often; }, 0) * rnd(), i = 0; while ((n -= SH[i].often) >= 0) i++; return i; }
  function make(rnd) {
    var S = { g: Array(W * H).fill(0), id: 1, p: null, next: pick(rnd || Math.random), rows: 0, score: 0, chain: 0, over: false, rnd: rnd || Math.random };
    load(S); return S;
  }
  function load(S) { // новый груз на крюк
    var s = SH[S.next], c = s.c, k = Math.floor(S.rnd() * 4);
    while (k--) c = norm(c.map(function (p) { return [p[1], -p[0]]; }));
    S.p = { c: c, y: 0, x: (W - wide(c)) >> 1, col: s.col };
    S.next = pick(S.rnd);
    if (!fits(S, S.p.c, S.p.y, S.p.x)) S.over = true;
  }
  function fits(S, c, y, x) { return c.every(function (p) { var a = y + p[0], b = x + p[1]; return a >= 0 && a < H && b >= 0 && b < W && !S.g[a * W + b]; }); }
  function side(S, d) { if (!fits(S, S.p.c, S.p.y, S.p.x + d)) return false; S.p.x += d; return true; }
  function step(S) { if (!fits(S, S.p.c, S.p.y + 1, S.p.x)) return false; S.p.y++; return true; }
  function turn(S) {
    var c = norm(S.p.c.map(function (p) { return [p[1], -p[0]]; })), x = S.p.x + ((wide(S.p.c) - wide(c)) >> 1), t = [[0, 0], [0, -1], [0, 1], [0, -2], [0, 2], [-1, 0], [-1, -1], [-1, 1]];
    for (var i = 0; i < t.length; i++) if (fits(S, c, S.p.y + t[i][0], x + t[i][1])) { S.p.c = c; S.p.y += t[i][0]; S.p.x = x + t[i][1]; return true; }
    return false;
  }
  function floor(S) { var y = S.p.y; while (fits(S, S.p.c, y + 1, S.p.x)) y++; return y; }
  function lock(S) { // груз отцепился и стал частью трюма
    var v = S.id++ * 8 + S.p.col;
    S.p.c.forEach(function (p) { S.g[(S.p.y + p[0]) * W + S.p.x + p[1]] = v; });
    S.score += S.p.c.length; S.p = null; S.chain = 0;
  }
  function rows(S) { var o = []; for (var y = 0; y < H; y++) if (S.g.slice(y * W, y * W + W).every(Boolean)) o.push(y); return o; }
  function clear(S) { // увезти полные ряды; куски одного груза, которые больше не связаны, дальше падают порознь
    var r = rows(S); if (!r.length) return 0;
    r.forEach(function (y) { for (var x = 0; x < W; x++) S.g[y * W + x] = 0; });
    S.rows += r.length; S.chain++; S.score += 10 * r.length * r.length * S.chain;
    var seen = {};
    S.g.forEach(function (v, i) {
      if (!v || seen[i]) return;
      var q = [i], n = S.id++ * 8 + v % 8; seen[i] = 1;
      while (q.length) { var a = q.pop(); [a - W, a + W, a % W ? a - 1 : -1, a % W < W - 1 ? a + 1 : -1].forEach(function (b) { if (S.g[b] === v && !seen[b]) { seen[b] = 1; q.push(b); } }); S.g[a] = n; }
    });
    return r.length;
  }
  function fall(S) { // опустить на клетку всё, что ни на чём не стоит; вернёт список упавших клеток
    var held = {}, more = true, i;
    function hold(v) { if (!held[v]) { held[v] = 1; more = true; } }
    while (more) { more = false; for (i = 0; i < W * H; i++) { var v = S.g[i], b = S.g[i + W]; if (v && (i >= W * (H - 1) || (b && b !== v && held[b]))) hold(v); } }
    var down = [];
    for (i = W * (H - 1) - 1; i >= 0; i--) if (S.g[i] && !held[S.g[i]]) { S.g[i + W] = S.g[i]; S.g[i] = 0; down.push(i + W); }
    return down;
  }
  function pace(S) { return Math.max(170, 820 - 60 * Math.floor(S.rows / 5)); } // миллисекунд на клетку

  /* Рисунок. u — сторона клетки; сверху ещё один ряд для балки крана. dy, dx — откуда груз едет (в клетках), drop — упавшие клетки и доля, flash — ряды, которые увозят. */
  function crate(c, x, y, u, col, same) { // same: сосед того же груза сверху, справа, снизу, слева
    c.fillStyle = COL[col]; c.fillRect(x, y, u + 0.5, u + 0.5);
    for (var i = 0; i < 4; i++) { c.fillStyle = "rgba(0,0,0,.2)"; c.fillRect(x + u * (0.13 + i * 0.25), y, u * 0.07, u); c.fillStyle = "rgba(255,255,255,.2)"; c.fillRect(x + u * (0.2 + i * 0.25), y, u * 0.04, u); }
    var b = Math.max(1.5, u * 0.09);
    if (!same[0]) { c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(x, y, u, b); }
    if (!same[3]) { c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(x, y, b, u); }
    if (!same[1]) { c.fillStyle = "rgba(0,0,0,.4)"; c.fillRect(x + u - b, y, b, u); }
    if (!same[2]) { c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(x, y + u - b, u, b); }
  }
  function cargo(c, p, x, y, u) { p.c.forEach(function (q) { function has(a, b) { return p.c.some(function (r) { return r[0] === a && r[1] === b; }); } crate(c, x + q[1] * u, y + q[0] * u, u, p.col, [has(q[0] - 1, q[1]), has(q[0], q[1] + 1), has(q[0] + 1, q[1]), has(q[0], q[1] - 1)]); }); }
  function draw(c, S, u, o) {
    o = o || {}; var i, x, y, g = c.createLinearGradient(0, 0, 0, u * (H + 1));
    g.addColorStop(0, "#1c3350"); g.addColorStop(0.55, "#14263b"); g.addColorStop(1, "#0b1622"); c.fillStyle = g; c.fillRect(0, 0, u * W, u * (H + 1));
    c.fillStyle = "rgba(255,255,255,.045)"; for (x = 1; x < W; x++) c.fillRect(x * u, u, 1, H * u); for (y = 1; y < H; y++) c.fillRect(0, (y + 1) * u, W * u, 1);
    var moved = {}; (o.drop || []).forEach(function (n) { moved[n] = 1; });
    for (i = 0; i < W * H; i++) {
      var v = S.g[i]; if (!v) continue;
      x = i % W; y = (i / W) | 0;
      crate(c, x * u, (y + 1 - (moved[i] ? 1 - o.part : 0)) * u, u, v % 8, [S.g[i - W] === v, x < W - 1 && S.g[i + 1] === v, S.g[i + W] === v, x > 0 && S.g[i - 1] === v]);
    }
    (o.flash || []).forEach(function (r) { c.fillStyle = "rgba(255,246,214," + (0.25 + 0.7 * o.part) + ")"; c.fillRect(0, (r + 1) * u, W * u, u); });
    var hook = o.hook === undefined ? W * u / 2 : o.hook * u;
    if (S.p) {
      var px = (S.p.x + (o.dx || 0)) * u, py = (S.p.y + 1 + (o.dy || 0)) * u, w = wide(S.p.c), f = floor(S);
      if (f > S.p.y) { c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = Math.max(1, u * 0.05); c.setLineDash([u * 0.16, u * 0.12]); S.p.c.forEach(function (q) { c.strokeRect((S.p.x + q[1]) * u + u * 0.08, (f + 1 + q[0]) * u + u * 0.08, u * 0.84, u * 0.84); }); c.setLineDash([]); }
      hook = px + w * u / 2; c.strokeStyle = "#e9edf2"; c.lineWidth = Math.max(1, u * 0.05); c.beginPath();
      [0, w - 1].forEach(function (k) { var top = Math.min.apply(0, S.p.c.filter(function (q) { return q[1] === k; }).map(function (q) { return q[0]; })); c.moveTo(hook, Math.max(u * 0.75, py - u * 0.55)); c.lineTo(px + (k + 0.5) * u, py + top * u); });
      c.moveTo(hook, u * 0.6); c.lineTo(hook, Math.max(u * 0.75, py - u * 0.55)); c.stroke();
      cargo(c, S.p, px, py, u);
    }
    c.fillStyle = "#f2b632"; c.fillRect(0, u * 0.18, W * u, u * 0.34); c.fillStyle = "#1a1d22"; for (x = 0; x < W * 2; x++) { c.beginPath(); c.moveTo(x * u / 2 + u * 0.1, u * 0.52); c.lineTo(x * u / 2 + u * 0.3, u * 0.18); c.lineTo(x * u / 2 + u * 0.42, u * 0.18); c.lineTo(x * u / 2 + u * 0.22, u * 0.52); c.fill(); }
    c.fillStyle = "#dfe5ec"; c.beginPath(); c.roundRect(hook - u * 0.42, u * 0.08, u * 0.84, u * 0.56, u * 0.1); c.fill(); c.fillStyle = "#c2412d"; c.fillRect(hook - u * 0.42, u * 0.44, u * 0.84, u * 0.1);
  }

  var API = { W: W, H: H, SH: SH, make: make, load: load, fits: fits, side: side, step: step, turn: turn, floor: floor, lock: lock, rows: rows, clear: clear, fall: fall, pace: pace, draw: draw, wide: wide };
  if (typeof module !== "undefined" && module.exports) { module.exports = API; return; }
  window.KRAN = API;

  /* Страница игры. */
  var cv = document.getElementById("kr-board");
  if (!cv) return;
  var $ = function (id) { return document.getElementById(id); }, KEY = "jasem-kran", lang = document.documentElement.lang;
  function tr(k, v) { var s = (UI[lang] && UI[lang][k]) || UI.ru[k] || k; for (var x in v || {}) s = s.replace("{" + x + "}", v[x]); return s; }
  function ton(n) { if (window.TON) TON.play(n); }
  var ctx = cv.getContext("2d"), nx = $("kr-next").getContext("2d"), S = null, best = 0, mode = "wait", busy = null, acc = 0, last = 0, raf = 0, dirty = true, slide = { x: 0, y: 0 }, fast = false, held = 0, rep = 0;
  // mode: wait — ждёт первого нажатия, play, pause, over. busy — идёт уборка: { k: "flash" | "drop", t, len, … }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ best: best, s: S.over || !S.p ? null : { g: S.g, id: S.id, p: S.p, next: S.next, rows: S.rows, score: S.score } })); } catch (e) {}
  }
  function read() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY)); if (!o) return;
      best = +o.best || 0; var s = o.s;
      if (s && Array.isArray(s.g) && s.g.length === W * H && SH[s.next] && s.p && Array.isArray(s.p.c)) { var n = make(); n.g = s.g.map(Number); n.id = +s.id || 1; n.p = s.p; n.next = s.next; n.rows = +s.rows || 0; n.score = +s.score || 0; if (fits(n, n.p.c, n.p.y, n.p.x)) S = n; }
    } catch (e) {}
  }
  function info() {
    $("kr-score").textContent = S.score; $("kr-best").textContent = best; $("kr-rows").textContent = S.rows;
    $("kr-pause").disabled = mode !== "play" && mode !== "pause"; $("kr-pause").textContent = tr(mode === "pause" ? "bw.go" : "bw.pause");
    var over = mode === "over"; $("kr-over").hidden = !over && mode !== "pause";
    if (!$("kr-over").hidden) { $("kr-end").textContent = over ? tr("kr.end", { n: S.score }) : tr("bw.paused"); $("kr-again").textContent = tr(over ? "bk.new" : "bw.go"); }
    var n = $("kr-next"), d = Math.min(devicePixelRatio || 1, 3), w = Math.round(n.clientWidth * d); if (w && n.width !== w) n.width = n.height = w;
    var c = SH[S.next].c, u = n.width / 4, h = 1 + Math.max.apply(0, c.map(function (p) { return p[0]; })); nx.clearRect(0, 0, n.width, n.height); cargo(nx, { c: c, col: SH[S.next].col }, (n.width - wide(c) * u) / 2, (n.height - h * u) / 2, u);
  }
  function fresh() { S = make(); mode = "wait"; busy = null; acc = 0; slide.x = slide.y = 0; stop(); $("kr-say").textContent = tr("kr.start"); info(); save(); kick(); }
  function stop() { held = 0; fast = false; }
  function go() { if (mode === "wait") { mode = "play"; $("kr-say").textContent = ""; info(); } }
  function pause() { if (mode === "play") { mode = "pause"; stop(); } else if (mode === "pause") mode = "play"; else return; info(); kick(); }
  function able() { if (mode === "wait") go(); return mode === "play" && !busy && S.p; }

  function shift(d) { if (!able()) return; if (side(S, d)) { slide.x = -d; ton("tap"); } kick(); }
  function spin() { if (!able()) return; if (turn(S)) ton("flip"); kick(); }
  function release() { if (!able()) return; var y = S.p.y; S.p.y = floor(S); slide.y = 0; S.score += (S.p.y - y) >> 1; settle(); kick(); }
  function settle() { lock(S); acc = 0; ton("put"); tidy(); }
  function tidy() { // убрать ряды, уронить остатки, снова проверить — пока есть что
    var d = fall(S);
    if (d.length) { busy = { k: "drop", t: 0, len: 70, drop: d }; return; }
    var r = rows(S);
    if (r.length) { busy = { k: "flash", t: 0, len: 260, flash: r }; ton("clear"); return; }
    busy = null; load(S); best = Math.max(best, S.score); slide.x = slide.y = 0;
    if (S.over) { mode = "over"; S.p = null; stop(); $("kr-say").textContent = ""; ton("lose"); }
    info(); save();
  }
  function frame(now) {
    raf = 0; var dt = Math.min(60, now - (last || now)); last = now;
    if (mode === "play") {
      if (busy) {
        busy.t += dt; dirty = true;
        if (busy.t >= busy.len) { if (busy.k === "flash") { var n = clear(S); $("kr-say").textContent = S.chain > 1 ? tr("kr.chain", { n: S.chain }) : tr("kr.rows", { n: n }); info(); } tidy(); }
      } else {
        if (held && (rep -= dt) <= 0) { rep = 55; if (side(S, held)) { slide.x = -held; } }
        acc += dt; var t = fast ? Math.min(45, pace(S)) : pace(S);
        if (acc >= t) { acc = 0; if (step(S)) slide.y = -1; else settle(); }
      }
    }
    ["x", "y"].forEach(function (k) { if (slide[k]) { dirty = true; var m = dt / (k === "x" ? 60 : fast ? 45 : 110); slide[k] = Math.abs(slide[k]) <= m ? 0 : slide[k] - Math.sign(slide[k]) * m; } });
    paint();
    if (!document.hidden && (mode === "play" || slide.x || slide.y)) raf = requestAnimationFrame(frame);
  }
  function paint() {
    var u = Math.max(8, Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 3) / W));
    if (cv.width !== u * W) { cv.width = u * W; cv.height = u * (H + 1); dirty = true; }
    if (!dirty || !S) return; dirty = false; // стоит — не рисуем
    var q = busy ? Math.min(1, busy.t / busy.len) : 1;
    draw(ctx, S, u, { dx: slide.x, dy: slide.y, part: q, drop: busy && busy.drop, flash: busy && busy.flash });
  }
  function kick() { dirty = true; if (!raf && !$("kr").hidden) { last = 0; raf = requestAnimationFrame(frame); } }

  addEventListener("keydown", function (e) {
    if ($("kr").hidden || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector("dialog[open]")) return;
    var d = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code], onButton = e.target.closest("button,a");
    if (d) { e.preventDefault(); if (!e.repeat) { shift(d); held = d; rep = 190; } }
    else if (e.code === "ArrowUp" || e.code === "KeyW") { e.preventDefault(); if (!e.repeat) spin(); }
    else if (e.code === "ArrowDown" || e.code === "KeyS") { e.preventDefault(); if (able()) fast = true; kick(); }
    else if (e.key === " " && !onButton) { e.preventDefault(); if (!e.repeat) { if (mode === "pause") pause(); else release(); } }
    else if (!e.repeat && (e.code === "KeyP" || e.code === "Escape")) pause();
  });
  addEventListener("keyup", function (e) { var d = { ArrowLeft: -1, KeyA: -1, ArrowRight: 1, KeyD: 1 }[e.code]; if (d && d === held) held = 0; if (e.code === "ArrowDown" || e.code === "KeyS") fast = false; });

  // Палец: веди вбок — груз едет следом, короткое касание — поворот, смахни вниз — отпустить.
  var fin = null;
  cv.addEventListener("pointerdown", function (e) { if (fin || e.button) return; fin = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, y0: e.clientY, went: false }; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener("pointermove", function (e) {
    if (!fin || e.pointerId !== fin.id) return;
    var u = cv.clientWidth / W, d = e.clientX - fin.x;
    while (Math.abs(d) >= u * 0.9) { shift(Math.sign(d)); fin.x += Math.sign(d) * u * 0.9; d = e.clientX - fin.x; fin.went = true; }
  });
  function lift(e) {
    if (!fin || e.pointerId !== fin.id) return; var f = fin; fin = null;
    if (e.type !== "pointerup" || f.went) return;
    var y = e.clientY - f.y0;
    if (y > 40 && y > Math.abs(e.clientX - f.x) * 1.5) release(); else if (Math.abs(y) < 14 && Math.abs(e.clientX - f.x) < 14) spin();
  }
  cv.addEventListener("pointerup", lift); cv.addEventListener("pointercancel", lift);
  [].forEach.call($("kr-pad").querySelectorAll("button"), function (b) {
    var k = b.dataset.k;
    b.addEventListener("pointerdown", function (e) { if (e.button) return; e.preventDefault(); if (k === "l" || k === "r") { var d = k === "l" ? -1 : 1; shift(d); held = d; rep = 220; } else if (k === "t") spin(); else release(); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (n) { b.addEventListener(n, function () { if (k === "l" || k === "r") held = 0; }); });
    b.addEventListener("click", function (e) { if (e.detail) return; if (k === "l") shift(-1); else if (k === "r") shift(1); else if (k === "t") spin(); else release(); }); // с клавиатуры
    b.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  });
  $("kr-pause").addEventListener("click", pause); $("kr-new").addEventListener("click", fresh);
  $("kr-again").addEventListener("click", function () { if (mode === "pause") pause(); else fresh(); });
  document.addEventListener("visibilitychange", function () { stop(); if (document.hidden) { if (mode === "play") pause(); } else kick(); });
  addEventListener("blur", stop); addEventListener("resize", kick);
  API.show = function (on) { if (!on) { stop(); if (mode === "play") pause(); } else { info(); kick(); } };
  read(); if (S) { $("kr-say").textContent = tr("kr.start"); info(); } else fresh();

  /* Выбор игры на странице. Новая игра: кнопка data-g="имя" и блок data-game="имя"; выбранная запоминается, адрес …#имя открывает её сразу. */
  var CH = "jasem-bloecke-spiel", tabs = [].slice.call(document.querySelectorAll("#bk-games [data-g]"));
  function open(g, keep) {
    if (!tabs.some(function (b) { return b.dataset.g === g; })) g = tabs[0].dataset.g;
    tabs.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.g === g)); });
    [].forEach.call(document.querySelectorAll("[data-game]"), function (e) { e.hidden = e.dataset.game !== g; });
    API.show(g === "kran"); if (keep) { try { localStorage.setItem(CH, g); } catch (e) {} history.replaceState(null, "", "#" + g); }
  }
  tabs.forEach(function (b) { b.addEventListener("click", function () { open(b.dataset.g, true); }); });
  addEventListener("hashchange", function () { open(location.hash.slice(1)); });
  var first = location.hash.slice(1); if (!first) try { first = localStorage.getItem(CH); } catch (e) {} open(first || "");
})();
