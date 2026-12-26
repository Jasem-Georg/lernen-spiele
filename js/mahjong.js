/* «Маджонг: пары» (пасьянс). Рисунки свои, без библиотек.
   Расклад строится с конца: пары кладутся на места, которые можно снять, поэтому решение есть всегда.
   Координаты — в половинах фишки: x, y, слой. Свободна фишка, на которой ничего не лежит и у которой открыт левый или правый бок.
   Партия лежит в localStorage: jasem-mahjong. */
(function () {
  "use strict";
  var box = document.getElementById("mj-board");
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "jasem-mahjong", lang = document.documentElement.lang;
  function tr(k, v) {
    var s = (UI[lang] && UI[lang][k]) || UI.ru[k] || k;
    for (var x in v || {}) s = s.replace("{" + x + "}", v[x]);
    return s;
  }

  function ton(n) { if (window.TON) TON.play(n); }

  // Слои: столбцов, рядов, сдвиг x, сдвиг y.
  var LAY = { s: [[6, 5, 0, 0], [4, 3, 2, 2], [2, 1, 4, 4]], m: [[7, 6, 0, 0], [5, 4, 2, 2], [3, 2, 4, 4], [2, 1, 5, 5]], l: [[8, 8, 0, 0], [6, 6, 2, 2], [4, 4, 4, 4], [2, 2, 6, 6]] };
  function places(v) {
    var o = [];
    LAY[v].forEach(function (l, z) { for (var y = 0; y < l[1]; y++) for (var x = 0; x < l[0]; x++) o.push([l[2] + x * 2, l[3] + y * 2, z]); });
    return o;
  }

  var PIC = ["sun", "moon", "star", "heart", "leaf", "drop", "flower"], FACES = [];
  ["d", "b", "n"].forEach(function (s) { for (var i = 1; i <= 9; i++) FACES.push(s + i); });
  PIC.forEach(function (p) { FACES.push(p); });
  var D = { 1: [[20, 25]], 2: [[20, 14], [20, 36]], 3: [[10, 12], [20, 25], [30, 38]], 4: [[12, 14], [28, 14], [12, 36], [28, 36]], 5: [[11, 12], [29, 12], [20, 25], [11, 38], [29, 38]],
    6: [[12, 11], [28, 11], [12, 25], [28, 25], [12, 39], [28, 39]], 7: [[9, 9], [20, 14], [31, 19], [12, 30], [28, 30], [12, 42], [28, 42]],
    8: [[12, 8], [28, 8], [12, 19.5], [28, 19.5], [12, 31], [28, 31], [12, 42.5], [28, 42.5]], 9: [[9, 10], [20, 10], [31, 10], [9, 25], [20, 25], [31, 25], [9, 40], [20, 40], [31, 40]] };
  var DRAW = {
    sun: '<g stroke="#d98300" stroke-width="3" stroke-linecap="round"><path d="M20 7v5M20 38v5M2.5 25h4M33.5 25h4M7.5 12.5l3 3M29.5 34.5l3 3M32.5 12.5l-3 3M10.5 34.5l-3 3"/></g><circle cx="20" cy="25" r="9" fill="#f5a623" stroke="#d98300" stroke-width="1.5"/>',
    moon: '<path d="M27 9a17 17 0 1 0 5 27A15 15 0 0 1 27 9z" fill="#6a7fd6" stroke="#44579f" stroke-width="1.5"/>',
    star: '<path d="M20 7l5.3 11.6 12.7 1.5-9.4 8.6 2.5 12.5L20 35l-11.1 6.2 2.5-12.5L2 20.1l12.7-1.5z" fill="#f2c230" stroke="#a87c00" stroke-width="1.5"/>',
    heart: '<path d="M20 41C6 31 3 24 4 18c1-7 12-9 16-1 4-8 15-6 16 1 1 6-2 13-16 23z" fill="#e2475b" stroke="#a82337" stroke-width="1.5"/>',
    leaf: '<path d="M33 8C12 8 4 20 8 38c18 2 27-9 25-30z" fill="#4fa85c" stroke="#2c6f38" stroke-width="1.5"/><path d="M6 43C12 31 18 24 27 15" stroke="#2c6f38" stroke-width="2" fill="none"/>',
    drop: '<path d="M20 6c8 12 13 18 13 25a13 13 0 0 1-26 0C7 24 12 18 20 6z" fill="#3f9ede" stroke="#226a9e" stroke-width="1.5"/>',
    flower: '<g fill="#e07ab8" stroke="#9c3f79" stroke-width="1.2"><circle cx="20" cy="14" r="7"/><circle cx="30.5" cy="21.5" r="7"/><circle cx="26.5" cy="34" r="7"/><circle cx="13.5" cy="34" r="7"/><circle cx="9.5" cy="21.5" r="7"/></g><circle cx="20" cy="25" r="5.5" fill="#f5c93b" stroke="#9c7400"/>'
  };
  function face(f) {
    var n = +f[1], s = "";
    if (DRAW[f]) s = DRAW[f];
    else if (f[0] === "d") D[n].forEach(function (p) { var r = n === 1 ? 12 : n < 4 ? 7 : 5; s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="#2f6fc4"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r * 0.4 + '" fill="#fffaf0"/>'; });
    else if (f[0] === "b") D[n].forEach(function (p) { var h = n === 1 ? 32 : n < 4 ? 15 : n < 7 ? 11 : 9; s += '<rect x="' + (p[0] - 3) + '" y="' + (p[1] - h / 2) + '" width="6" height="' + h + '" rx="3" fill="#2c8a4b" stroke="#17552b"/>'; });
    else s = '<text x="20" y="38" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="36" fill="#b3261e">' + n + "</text>" + (n === 6 || n === 9 ? '<path d="M10 45h20" stroke="#b3261e" stroke-width="2.5"/>' : "");
    return '<svg viewBox="0 0 40 50" aria-hidden="true">' + s + "</svg>";
  }
  function name(f) { return DRAW[f] ? tr("mj.p." + f) : tr("mj.s." + f[0]) + " " + f[1]; }

  function free(T, on, i) {
    var a = T[i], l = false, r = false;
    for (var j = 0; j < T.length; j++) {
      if (j === i || !on[j]) continue;
      var b = T[j], dx = b[0] - a[0], dy = Math.abs(b[1] - a[1]);
      if (dy >= 2) continue;
      if (b[2] > a[2] && Math.abs(dx) < 2) return false;
      if (b[2] === a[2]) { if (dx === -2) l = true; if (dx === 2) r = true; }
    }
    return !(l && r);
  }
  window.MJ = { face: face, free: free }; // для миниатюры на карточке игры
  if (!box) return;
  var S = null, sel = -1, els = [];
  function frees(T, on) { var o = []; for (var i = 0; i < T.length; i++) if (on[i] && free(T, on, i)) o.push(i); return o; }
  function mix(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // Раздать пары (faces) на оставшиеся места так, чтобы всё снималось. null — такое расположение не снять.
  function deal(T, on, faces) {
    for (var t = 0; t < 200; t++) {
      var o = on.slice(), out = Array(T.length).fill(""), fs = mix(faces.slice()), k = 0;
      while (k < fs.length) {
        var fr = mix(frees(T, o));
        if (fr.length < 2) break;
        out[fr[0]] = out[fr[1]] = fs[k++];
        o[fr[0]] = o[fr[1]] = 0;
      }
      if (k === fs.length) return out;
    }
    return null;
  }
  // Фишки остались стопкой, и никакие рисунки не помогут: занять n пар мест, которые в полном раскладе снимаются последними.
  function relay(n) {
    for (;;) {
      var o = Array(S.T.length).fill(1), left = S.T.length / 2;
      while (left > n) {
        var fr = mix(frees(S.T, o));
        if (fr.length < 2) break;
        o[fr[0]] = o[fr[1]] = 0; left--;
      }
      if (left === n && deal(S.T, o, Array(n).fill("d1"))) return o;
    }
  }
  function pairs() {
    var fr = frees(S.T, S.on), o = [];
    for (var i = 0; i < fr.length; i++) for (var j = i + 1; j < fr.length; j++) if (S.f[fr[i]] === S.f[fr[j]]) o.push([fr[i], fr[j]]);
    return o;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ v: S.v, f: S.f, on: S.on, h: S.h })); } catch (e) {} }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(KEY));
      if (!o || !LAY[o.v]) return;
      var T = places(o.v);
      if (o.f.length !== T.length || o.on.length !== T.length || !Array.isArray(o.h)) return;
      if (!T.every(function (_, i) { return FACES.indexOf(o.f[i]) >= 0; })) return;
      S = { v: o.v, T: T, f: o.f, on: o.on, h: o.h };
    } catch (e) {}
  }
  function start(v) {
    var T = places(v), n = T.length / 2, kinds = mix(FACES.slice()).slice(0, Math.ceil(n / 2)), fs = [];
    for (var i = 0; i < n; i++) fs.push(kinds[i % kinds.length]);
    var on = Array(T.length).fill(1);
    S = { v: v, T: T, f: deal(T, on, fs), on: on, h: [] };
    build();
  }
  function build() {
    var l = LAY[S.v];
    box.style.setProperty("--w", l[0][0]); box.style.setProperty("--h", l[0][1]); box.style.setProperty("--z", l.length - 1);
    box.textContent = ""; sel = -1;
    els = S.T.map(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.dataset.n = i;
      b.style.setProperty("--x", t[0] / 2); b.style.setProperty("--y", t[1] / 2); b.style.setProperty("--l", t[2]);
      b.style.zIndex = t[2] * 100 + t[1] + 1;
      box.appendChild(b);
      return b;
    });
    faces(); say(""); draw(); save();
  }
  function faces() { els.forEach(function (b, i) { b.innerHTML = face(S.f[i]); b.setAttribute("aria-label", name(S.f[i])); }); }
  function say(s) { $("mj-say").textContent = s; }
  function draw() {
    var left = 0;
    els.forEach(function (b, i) {
      b.hidden = !S.on[i];
      if (!S.on[i]) return;
      left++;
      var f = free(S.T, S.on, i);
      b.classList.toggle("shut", !f); b.setAttribute("aria-disabled", String(!f)); b.tabIndex = f ? 0 : -1;
      b.setAttribute("aria-pressed", String(i === sel)); b.classList.remove("hint");
    });
    $("mj-left").textContent = left / 2; $("mj-undo").disabled = !S.h.length;
    $("mj-hint").disabled = $("mj-mix").disabled = !left;
    [].forEach.call(document.querySelectorAll("#mj-size button"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === S.v)); });
    $("mj-win").hidden = !!left;
    if (left && !pairs().length) say(tr("mj.stuck"));
  }
  function tap(i) {
    if (!free(S.T, S.on, i)) { say(tr("mj.shut")); ton("wrong"); return; }
    say("");
    if (sel === i) sel = -1;
    else if (sel >= 0 && S.f[sel] === S.f[i]) {
      var a = sel; S.on[a] = S.on[i] = 0; S.h.push([a, i]); sel = -1; save();
      ton(S.on.some(Boolean) ? "pair" : "won");
    } else { sel = i; ton("tap"); }
    draw();
  }
  box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) tap(+b.dataset.n); });
  $("mj-undo").addEventListener("click", function () { var p = S.h.pop(); if (p) { S.on[p[0]] = S.on[p[1]] = 1; sel = -1; say(""); draw(); save(); } });
  $("mj-hint").addEventListener("click", function () {
    var p = pairs(); if (!p.length) return say(tr("mj.stuck"));
    sel = -1; draw(); say(""); p = p[Math.floor(Math.random() * p.length)]; els[p[0]].classList.add("hint"); els[p[1]].classList.add("hint");
  });
  $("mj-mix").addEventListener("click", function () {
    ton("mix");
    var c = {}, fs = [];
    S.f.forEach(function (f, i) { if (S.on[i]) { c[f] = (c[f] || 0) + 1; if (c[f] % 2 === 0) fs.push(f); } });
    var d = deal(S.T, S.on, fs);
    var moved = !d;
    if (moved) { S.on = relay(fs.length); d = deal(S.T, S.on, fs); S.h = []; }
    S.f = S.f.map(function (f, i) { return S.on[i] ? d[i] : f; });
    sel = -1; faces(); say(moved ? tr("mj.tower") : ""); draw(); save();
  });
  $("mj-new").addEventListener("click", function () { start(S.v); });
  $("mj-again").addEventListener("click", function () { start(S.v); });
  $("mj-size").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b && b.dataset.v !== S.v) start(b.dataset.v); });
  load();
  if (S) build(); else start("s");
})();
