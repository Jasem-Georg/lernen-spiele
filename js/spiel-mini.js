/* Живые миниатюры на карточках игр. Стандарт раздела: у каждой игры на карточке — короткая сцена из неё самой.
   Новая игра: <canvas class="mini" data-mini="имя"> в карточке и функция имя(c, t) в SCENE.
   Рисуется в квадрате 120 на 120, t — секунды от начала сцены, len — её длина, still — кадр для тех, кто отключил анимацию.
   Вне экрана и в скрытой вкладке ничего не рисуется. */
(function () {
  "use strict";
  var W = 120, all = [].slice.call(document.querySelectorAll("canvas[data-mini]"));
  if (!all.length) return;
  var calm = matchMedia("(prefers-reduced-motion: reduce)");
  function css(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

  /* «Блоки»: две фигуры встают на место, полные ряды исчезают. */
  var COL = ["", "#e2574c", "#f09a36", "#e5c02f", "#4fae5f", "#36a9b5", "#4c80dd", "#a066d3"];
  var GRID = ["........", ".....2..", "66...2..", "66...22.", "........", "4.......", "44...333", "1155.777"];
  var STEPS = [
    { at: 0.5, col: 6, y: 6, x: 2, c: [[0, 0], [0, 1], [0, 2]] },
    { at: 3, col: 5, y: 4, x: 4, c: [[0, 0], [1, 0], [2, 0], [3, 0]] }
  ];
  function cell(c, x, y, col, s) {
    var u = W / 8, p = u * (1 - s) / 2 + 0.5, w = u * s - 1;
    if (w <= 0) return;
    c.fillStyle = col; rr(c, x * u + p, y * u + p, w, w, 2.5); c.fill();
    c.fillStyle = "rgba(255,255,255,.32)"; c.fillRect(x * u + p + 1, y * u + p + 1, w - 2, 2);
    c.fillStyle = "rgba(0,0,0,.2)"; c.fillRect(x * u + p + 1, y * u + p + w - 3, w - 2, 2);
  }
  function blocks(c, t) {
    var u = W / 8, g = GRID.map(function (r) { return r.split("").map(Number).map(function (n) { return n || 0; }); }), i, x, y;
    c.fillStyle = css("--line"); c.fillRect(0, 0, W, W);
    c.fillStyle = css("--card");
    for (y = 0; y < 8; y++) for (x = 0; x < 8; x++) c.fillRect(x * u + 0.5, y * u + 0.5, u - 1, u - 1);
    var pop = {}, fly = null;
    STEPS.forEach(function (s) {
      var d = t - s.at;
      if (d < 0) return;
      if (d < 1) { fly = [s, ease(d / 0.9)]; return; }
      s.c.forEach(function (q) { g[s.y + q[0]][s.x + q[1]] = s.col; });
      for (i = 0; i < 8; i++) if (g[i].every(Boolean)) for (x = 0; x < 8; x++) {
        var k = clamp((d - 1.1 - x * 0.04) / 0.3);
        if (k >= 1) g[i][x] = 0; else pop[i * 8 + x] = k;
      }
    });
    c.globalAlpha = 1 - clamp((t - 5.4) / 0.5);
    for (y = 0; y < 8; y++) for (x = 0; x < 8; x++) if (g[y][x]) {
      var k = pop[y * 8 + x];
      cell(c, x, y, k > 0 ? "#fff" : COL[g[y][x]], k ? 1 - k : 1);
    }
    c.globalAlpha = 1;
    if (fly) {
      var s = fly[0], e = fly[1];
      s.c.forEach(function (q) {
        var tx = s.x + q[1], ty = s.y + q[0];
        c.globalAlpha = 0.35; c.fillStyle = css("--link"); c.fillRect(tx * u + 0.5, ty * u + 0.5, u - 1, u - 1); c.globalAlpha = 1;
      });
      s.c.forEach(function (q) { cell(c, s.x + q[1] + (1 - e) * 1.5, s.y + q[0] - (1 - e) * 5, COL[s.col], 1); });
    }
  }

  /* «Маджонг»: настоящие фишки и настоящее правило свободной фишки из mahjong.js. */
  var TILES = [[0, 0, 0, "d5"], [2, 0, 0, "n7"], [4, 0, 0, "b4"], [6, 0, 0, "leaf"], [0, 2, 0, "heart"], [2, 2, 0, "d3"], [4, 2, 0, "n7"], [6, 2, 0, "d5"],
    [0, 4, 0, "leaf"], [2, 4, 0, "b4"], [4, 4, 0, "d3"], [6, 4, 0, "heart"], [2, 2, 1, "sun"], [4, 2, 1, "sun"]];
  var ORDER = ["sun", "d5", "leaf", "heart", "n7", "b4", "d3"], IMG = {};
  function tiles(c, t) {
    if (!window.MJ) return;
    var w = 27.5, h = 34.4, on = [], sel = [], gone = [], n = Math.floor((t - 0.6) / 0.9), d = t - 0.6 - n * 0.9;
    TILES.forEach(function (q, i) {
      var k = ORDER.indexOf(q[3]);
      on[i] = n < k || (n === k && d < 0.55) ? 1 : 0;
      if (n === k && t > 0.6) {
        var second = TILES.findIndex(function (r) { return r[3] === q[3]; }) !== i;
        sel[i] = d > (second ? 0.28 : 0);
        gone[i] = clamp((d - 0.55) / 0.3);
      } else gone[i] = n > k ? 1 : 0;
    });
    var back = clamp(t / 0.4);
    TILES.forEach(function (q, i) {
      if (gone[i] >= 1) return;
      var x = 3 + q[0] / 2 * w + q[2] * 4, y = 10 + q[1] / 2 * h - q[2] * 4;
      c.save();
      c.globalAlpha = back * (1 - gone[i]);
      c.translate(x + w / 2, y + h / 2 - gone[i] * 8); c.scale(1 + gone[i] * 0.15, 1 + gone[i] * 0.15); c.translate(-w / 2, -h / 2);
      c.fillStyle = "#8d7f62"; rr(c, 1.5, 1.5, w - 0.5, h - 0.5, 4); c.fill();
      c.fillStyle = sel[i] ? "#ffe08a" : on[i] && !MJ.free(TILES, on, i) ? "#b9b09c" : "#fffaf0";
      rr(c, 0, 0, w - 1, h - 1, 4); c.fill();
      c.lineWidth = sel[i] ? 2 : 0.7; c.strokeStyle = sel[i] ? "#d98300" : "#8d7f62"; c.stroke();
      var m = IMG[q[3]];
      if (!m) {
        m = IMG[q[3]] = new Image();
        m.onload = kick;
        m.src = "data:image/svg+xml," + encodeURIComponent(MJ.face(q[3]).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="200" '));
      }
      if (m.complete && m.naturalWidth) c.drawImage(m, 3, 3.6, w - 7, h - 8);
      c.restore();
    });
  }

  /* «Быки и коровы»: попытки по одной цифре, ответ считается, последняя угадывает. */
  var SECRET = "3816", TRY = ["1234", "5318", "8361", "3816"];
  function bulls(c, t) {
    c.fillStyle = "#020c06"; c.fillRect(0, 0, W, W);
    c.textAlign = "center"; c.textBaseline = "middle";
    TRY.forEach(function (g, r) {
      var d = t - 0.3 - r * 1.35, y = 6 + r * 28, win = g === SECRET && d > 0.85, i;
      for (i = 0; i < 4; i++) {
        var shown = d > i * 0.16;
        c.fillStyle = win ? "#0d4a1c" : "#071810"; rr(c, 4 + i * 16.5, y, 15, 23, 3); c.fill();
        c.lineWidth = 1; c.strokeStyle = win ? "#00ff41" : shown ? "#00c832" : "#0d4a1c"; c.stroke();
        if (shown) { c.fillStyle = "#00ff41"; c.font = "700 15px Consolas,Menlo,monospace"; c.fillText(g[i], 11.5 + i * 16.5, y + 12.5); }
      }
      if (d < 0.85) return;
      var b = 0, k = 0;
      for (i = 0; i < 4; i++) if (g[i] === SECRET[i]) b++; else if (SECRET.indexOf(g[i]) >= 0) k++;
      c.font = "700 13px Consolas,Menlo,monospace";
      c.fillStyle = "#00ff41"; c.fillText(b, 75.5, y + 12.5);
      c.fillStyle = "#ffb300"; c.fillText(k, 99, y + 12.5);
      c.font = "11px sans-serif"; c.fillText("🐂", 86, y + 12); c.fillText("🐄", 110, y + 12);
    });
  }

  /* «Искра в шахте»: маленькая шахта, настоящие такты из bergwerk.js. Искра берёт кристаллы, камень падает у неё за спиной, дверь открывается. */
  var MINE = { need: 3, m: ["#######", "#@.o..#", "#..*..#", "#.o..*#", "#..*..#", "#.o..X#", "#######"] };
  var WALK = [0, 0, 0, 3, 2, 2, 0, 2, 2, 3, 3, 4, 4, 0, 0, 2, 2, 3, 0, 0, 0], FILM = null;
  function mine(c, t) {
    if (!window.BW) return;
    if (!FILM) { var L = BW.make(MINE); FILM = WALK.map(function (d) { return BW.copy(BW.step(L, d)); }); }
    var k = Math.min(FILM.length - 1, Math.floor(t / 0.26));
    BW.draw(c, FILM[k], k < FILM.length - 1 ? t / 0.26 - k : 1, W / 7, 0, 0, 7, 7, t);
  }

  /* «Угадай слово»: четыре попытки, ответ по буквам считает wort.js. */
  var WORDS = ["STERN", "LAMPE", "BLUSE", "BLUME"], INK = ["#5c5a57", "#b7791f", "#2e8b4f"];
  function wort(c, t) {
    if (!window.WORT) return;
    c.textAlign = "center"; c.textBaseline = "middle"; c.font = "700 15px Segoe UI,Arial,sans-serif";
    WORDS.forEach(function (g, r) {
      var d = t - 0.3 - r * 1.5, s = WORT.score(g, WORDS[3]);
      for (var i = 0; i < 5; i++) {
        var x = 5 + i * 22.4, y = 10 + r * 25.5, k = clamp((d - 0.7 - i * 0.1) / 0.18), open = k > 0.5, h = Math.max(0.08, Math.abs(1 - 2 * k)), typed = d > i * 0.11;
        c.save(); c.translate(0, y + 11); c.scale(1, k > 0 && k < 1 ? h : 1); c.translate(0, -y - 11);
        rr(c, x, y, 20.4, 22, 3);
        if (open) { c.fillStyle = INK[s[i]]; c.fill(); } else { c.lineWidth = 1.2; c.strokeStyle = css(typed ? "--muted" : "--line"); c.stroke(); }
        if (typed) { c.fillStyle = open ? "#fff" : css("--ink"); c.fillText(g[i], x + 10.2, y + 12); }
        c.restore();
      }
    });
  }

  /* «Кран»: настоящие правила из kran.js. Два груза закрывают ряд, ряд увозят, остаток падает. */
  var HOLD = null;
  function kran(c, t) {
    if (!window.KRAN) return;
    var K = KRAN, u = W / K.W;
    if (!HOLD) { // кадры: [состояние, что рисовать, секунд]
      HOLD = []; var S = K.make(function () { return 0; });
      var rows = ["11..24.55", "11.224455"]; rows.forEach(function (r, y) { r.split("").forEach(function (k, x) { if (k !== ".") S.g[(y + 11) * K.W + x] = (+k + 20) * 8 + +k; }); });
      S.id = 60;
      var shot = function (o, s) { HOLD.push([Object.assign({}, S, { g: S.g.slice(), p: S.p && Object.assign({}, S.p) }), o, s]); };
      [[[[0, 0], [0, 1], [1, 0]], 3, 2], [[[0, 0], [1, 0]], 7, 6]].forEach(function (q) {
        S.p = { c: q[0], y: 6, x: 4, col: q[1] }; shot({}, 0.25);
        while (S.p.x !== q[2]) { S.p.x += Math.sign(q[2] - S.p.x); shot({}, 0.16); }
        for (var f = K.floor(S); S.p.y < f;) { S.p.y++; shot({}, 0.09); }
        K.lock(S); shot({}, 0.3);
        for (;;) { var d = K.fall(S); if (d.length) { shot({ drop: d, part: 0.5 }, 0.08); continue; } var r = K.rows(S); if (!r.length) break; shot({ flash: r, part: 0.6 }, 0.35); K.clear(S); shot({}, 0.2); }
      });
      shot({}, 1);
    }
    var i = 0; while (i < HOLD.length - 1 && t > HOLD[i][2]) t -= HOLD[i++][2];
    c.save(); c.translate(0, -(K.H + 1) * u + W); K.draw(c, HOLD[i][0], u, HOLD[i][1]); c.restore();
  }

  var SCENE = { kran: { f: kran, len: 6, still: 1 }, wort: { f: wort, len: 8, still: 7 }, bergwerk: { f: mine, len: 5.6, still: 1.2 }, bloecke: { f: blocks, len: 6.1, still: 1.1 }, mahjong: { f: tiles, len: 7.6, still: 1.05 }, kuehe: { f: bulls, len: 7.4, still: 6 } };
  var seen = new Set(), raf = 0, last = 0, t0 = performance.now();
  function paint(el, now) {
    var s = SCENE[el.dataset.mini]; if (!s) return;
    var px = Math.round(el.clientWidth * Math.min(devicePixelRatio || 1, 3)); if (!px) return;
    if (el.width !== px) el.width = el.height = px;
    var c = el.getContext("2d");
    c.setTransform(px / W, 0, 0, px / W, 0, 0); c.clearRect(0, 0, W, W); c.direction = "ltr";
    s.f(c, calm.matches ? s.still : ((now - t0) / 1000) % s.len);
  }
  function loop(now) {
    raf = 0;
    if (now - last >= 30) { last = now; seen.forEach(function (el) { paint(el, now); }); }
    if (seen.size && !calm.matches && !document.hidden) raf = requestAnimationFrame(loop);
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(loop); } }
  var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }); kick(); });
  all.forEach(function (el) { io.observe(el); });
  document.addEventListener("visibilitychange", kick); addEventListener("resize", kick); calm.addEventListener("change", kick);
  new MutationObserver(kick).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class"] });
})();
