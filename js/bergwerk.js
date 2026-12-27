/* «Искра в шахте»: копай землю, собирай кристаллы, берегись камней. Правила, рисунки и уровни свои, без библиотек.
   Поле живёт тактами: make(уровень) — новая партия, step(партия, куда) — один такт, draw — рисунок с плавным переходом между тактами.
   Эти три функции нужны и миниатюре на карточке (js/spiel-mini.js), и проверке уровней (.github/bergwerk.js), поэтому от страницы не зависят.
   Клетки: пробел — пусто, «.» земля, «#» стена, «+» кирпич (ломается взрывом), «o» камень, «*» кристалл, «@» Искра, «X» выход, «M» летучая мышь, «!» взрыв.
   Только в «Глубокой шахте»: «>», «<», «^», «v» калитка в одну сторону, «d» заряд, «D» горящий заряд, «B» кристальный жук (после взрыва вокруг него кристаллы), «%» такой взрыв.
   Секретный режим «Jasem 286» (уровни и рисунки — js/bergwerk286.js): «T» терминал, «b» припаянный заряд, «W» ток, бегущий вдоль стен,
   «k» модуль (двигается во все стороны и не падает), «1» «2» «3» гнёзда для модулей, «7» «8» «9» замки: замок открывается, когда заняты все гнёзда его группы. Вход: пять быстрых касаний заголовка или 286 на клавиатуре.
   Пройденные уровни и лучшие результаты лежат в localStorage: jasem-bergwerk. */
(function () {
  "use strict";

  // need — сколько кристаллов собрать, чтобы открылся выход.
  var LEVELS = [
    { need: 8, m: [
      "##################",
      "#@.....o.....*...#",
      "#..*...#........*#",
      "#......#..o......#",
      "#...o..*.....*...#",
      "#..###....###....#",
      "#..*......o.....o#",
      "#......o..*......#",
      "#.o.........o..*.#",
      "#....*.......*..X#",
      "##################"] },
    { need: 9, m: [
      "####################",
      "#@....#....*....o..#",
      "#..*..#..o...o.....#",
      "#.....o  .....#..*.#",
      "#..o..#.....*.#.o..#",
      "#.....#######.#....#",
      "#.*...#*.....o#.*..#",
      "#...o.#.####..#....#",
      "#..*..#.#..o  .....#",
      "#.o.....#*.....##o.#",
      "#.....*.####......X#",
      "####################"] },
    { need: 10, m: [
      "######################",
      "#@..o....#     #..*..#",
      "#....*...#  M  #...o.#",
      "#........       .....#",
      "#..####..#     #..*..#",
      "#..*..#..###.###.....#",
      "#.....#............o.#",
      "#.oo..#..*.o...o..*..#",
      "#....................#",
      "#.*..###### +++++....#",
      "#....#....#M+**.+.*..#",
      "#.o.....*.# +++++..X.#",
      "######################"] },
    { need: 13, m: [
      "######################",
      "#@...........oo......#",
      "#..oo..*.....oo..*...#",
      "#..**........**......#",
      "#....####..####..oo..#",
      "#.o.......o......**..#",
      "#.*..ooo..*..#.......#",
      "#....***.....#..o..*.#",
      "#..#######...#.......#",
      "#........o...#..oo...#",
      "#.*..o.......#..**..X#",
      "######################"] },
    { need: 10, m: [
      "######################",
      "#@.......#...*....*..#",
      "#..*..o..#..o........#",
      "#.....*..#.......o...#",
      "#......o   ..........#",
      "####.##### #####.#####",
      "#.....#.........#....#",
      "#..*..#..*..o...#..*.#",
      "#.....o  ..........o.#",
      "#..o..## #...*..#....#",
      "#.*.......o.....#..*.#",
      "#.....*......*......X#",
      "######################"] },
    { need: 11, m: [
      "########################",
      "#@....o.....*.....o....#",
      "#..*.....########...*..#",
      "#.....#          #.....#",
      "#.o...#  .*..*.  #...o.#",
      "#.*....  ......  ....*.#",
      "#.....#  .*..*.  #.....#",
      "#..o..#M         #..o..#",
      "#.....############.....#",
      "#..*..        #.....*..#",
      "#.....#   M   #......o.#",
      "#.o...#.*..*..........X#",
      "########################"] },
    { need: 12, m: [
      "########################",
      "#@..#....*#......#....*#",
      "#...#..####..*...#..####",
      "#.o......o...#.o......*#",
      "#.*.####..#..#######...#",
      "#...#*....#......o.#.o.#",
      "#####..o..####.....#...#",
      "#*.....#.....#..*..#..*#",
      "#..#####..o..#######...#",
      "#..#*.....*........o...#",
      "#.o#####..####..#..*.###",
      "#.........#*.o..#......#",
      "#.*..o....#.....#.o...X#",
      "########################"] },
    { need: 11, m: [
      "######################",
      "#@...*..........*....#",
      "#....o..o..#..o......#",
      "#..........#.......*.#",
      "#M         #....o....#",
      "#++++++++++#....*..o.#",
      "#*.*..*..*.#.........#",
      "#....o..*..#M        #",
      "#..........#+++++++++#",
      "#.*....*...#.*.....*.#",
      "#..........#........X#",
      "######################"] },
    { need: 13, m: [
      "##########################",
      "#@....o.....*...#........#",
      "#..*....oo......#..*..o..#",
      "#.......**...o...........#",
      "#####.########..#.o....*.#",
      "#M           #...........#",
      "# .*..*..*.. #..o..####..#",
      "# .......... #..*..#  M..#",
      "#            ....o.#   ..#",
      "#######.######.....#   ..#",
      "#..o......*.....o..#  *..#",
      "#.....o..........*.####..#",
      "#.*.......o..*..........X#",
      "##########################"] },
    { need: 16, m: [
      "############################",
      "#@.....o....#....*......o..#",
      "#..*......o.#..o......*....#",
      "#.....o...*.#.......o....o.#",
      "#..........o   ......*...*.#",
      "######.###### ########.#####",
      "#.....*......#....o....*...#",
      "#..o.....oo..#.............#",
      "#........**..#..o.....o....#",
      "#.*..........#.............#",
      "#######..#####M            #",
      "#....o........+++++++++++++#",
      "#.*....*..o...#*..*..*..*..#",
      "#......o......#............#",
      "#..*.......*..#........*..X#",
      "############################"] }
  ];
  // «Глубокая шахта»: быстрее и строже, важен порядок комнат.
  var DEEP = [
    { need: 12, m: [
      "########################",
      "#@...o....#....o.......#",
      "#..*.....o#..*....#..*.#",
      "#....##...>.......#....#",
      "#.o..##.*.#...o...#.o..#",
      "#.........<.......#....#",
      "#####v#####..*....#..*.#",
      "#.........#########....#",
      "#..o...o..#.....o.#....#",
      "#.*..*....>.......>....#",
      "#......M  #..*....#..o.#",
      "#..o.     #.......#....#",
      "#.....*...#...o...#.*X.#",
      "#.........#....*..#....#",
      "########################"] },
    { need: 11, m: [
      "##########################",
      "#@....o..#.d...o..+.....d#",
      "#..d.....#..*.....+..*.o.#",
      "#.....*..#......o.+......#",
      "#..o.....+........#####+##",
      "#........+....M   #......#",
      "####++####....    #.*..o.#",
      "#........#..d.....#....d.#",
      "#.*...o..#.....*..#......#",
      "#........######++##..o...#",
      "#..o...*.#.......#.....*.#",
      "#........#.*...o.#+++#####",
      "#.....o..#....d..#.......#",
      "#.d......>.....*.#..*..X.#",
      "##########################"] },
    { need: 18, m: [
      "############################",
      "#@..........#......o.....*.#",
      "#...*....o..#..*......#....#",
      "#...........>....o....#.o..#",
      "#...####+ +##.......o.#..*.#",
      "#.o.#..#+ +#....*.....#....#",
      "#...#.*#+B+#..............o#",
      "#...+..#+ +#..o....#####v###",
      "#.d.#..#####....M  #......*#",
      "#...######......   #..o....#",
      "#.....o...<....o...#...B   #",
      "#..*......#.*......#.+    .#",
      "#....o....#......o.#.+.....#",
      "#.*......d#..d.....+...*.X.#",
      "#.........#........+.......#",
      "############################"] }
  ];

  var DX = [0, 0, 1, 0, -1], DY = [0, -1, 0, 1, 0]; // 1 вверх, 2 вправо, 3 вниз, 4 влево

  function make(lv) {
    var w = lv.m[0].length, h = lv.m.length, n = w * h;
    var L = { w: w, h: h, g: lv.m.join("").split(""), s: new Array(n).fill(0), ox: new Array(n).fill(0), oy: new Array(n).fill(0), eat: {},
      hero: 0, look: 2, need: lv.need, left: lv.need, steps: 0, t: 0, st: "play", tnt: 0, fuse: null, wave: null, ev: [], map: lv, f: null };
    // Гнёзда лежат отдельным слоем f: на них может стоять модуль, Искра или упасть гайка.
    if (/[123]/.test(lv.m.join(""))) L.f = L.g.map(function (c, i) { var k = "123".indexOf(c) + 1; if (k) L.g[i] = " "; return k; });
    L.hero = L.g.indexOf("@");
    L.g.forEach(function (c, i) { if (mob(c)) L.s[i] = 1; });
    return L;
  }
  function copy(L) {
    var o = Object.assign({}, L);
    o.g = L.g.slice(); o.s = L.s.slice(); o.ox = L.ox.slice(); o.oy = L.oy.slice(); o.eat = Object.assign({}, L.eat); o.fuse = L.fuse && { i: L.fuse.i, n: L.fuse.n }; o.wave = L.wave && { i: L.wave.i, r: L.wave.r };
    return o;
  }
  function mob(c) { return c === "M" || c === "B" || c === "W"; }
  function gate(c) { return c === "^" ? 1 : c === ">" ? 2 : c === "v" ? 3 : c === "<" ? 4 : 0; }
  function lock(c) { return c === "7" ? 1 : c === "8" ? 2 : c === "9" ? 3 : 0; }
  function boom(L, i, done) {
    var x0 = i % L.w, y0 = (i / L.w) | 0, more = [], fire = L.g[i] === "B" ? "%" : "!";
    L.ev.push("boom");
    for (var y = y0 - 1; y <= y0 + 1; y++) for (var x = x0 - 1; x <= x0 + 1; x++) {
      if (x < 0 || y < 0 || x >= L.w || y >= L.h) continue;
      var j = y * L.w + x, c = L.g[j];
      if (c === "#" || c === "X" || c === "T" || c === "k" || lock(c) || gate(c)) continue;
      if (c === "@") L.st = "dead";
      if (c === "D") L.fuse = null;
      if ((mob(c) || c === "D" || c === "b") && j !== i) { more.push([j, c]); continue; }
      L.g[j] = fire; L.s[j] = 3; L.ox[j] = L.oy[j] = 0; done[j] = 1;
    }
    more.forEach(function (q) { if (L.g[q[0]] === q[1]) boom(L, q[0], done); });
  }

  // Один такт: сначала ходит Искра, потом снизу вверх падает и летает всё остальное.
  function step(L, dir) {
    var g = L.g, s = L.s, w = L.w, done = {}, i, j, d;
    L.t++; L.eat = {}; L.ev = [];
    for (i = 0; i < g.length; i++) if (!mob(g[i]) || g[i] === "W") L.ox[i] = L.oy[i] = 0;
    function go(a, b, st) {
      g[b] = g[a]; s[b] = st; g[a] = " "; s[a] = 0;
      L.ox[a] = L.oy[a] = 0;
      L.ox[b] = a % w - b % w; L.oy[b] = ((a / w) | 0) - ((b / w) | 0);
      done[b] = 1;
    }
    if (dir === 5) { if (L.st === "play" && L.tnt > 0 && !L.fuse) { L.tnt--; L.fuse = { i: L.hero, n: 8 }; L.ev.push("fuse"); } dir = 0; }
    if (L.st === "play" && dir) {
      i = L.hero; j = i + DX[dir] + DY[dir] * w; L.look = dir;
      if (gate(g[j]) === dir) j += DX[dir] + DY[dir] * w; // калитка: Искра сразу оказывается за ней
      var c = g[j], ok = c === " " || c === "." || c === "*" || c === "d";
      if (c === "o" && j === i + DX[dir] && DX[dir] && s[j] < 2 && g[j + DX[dir]] === " ") { go(j, j + DX[dir], 0); ok = true; L.ev.push("push"); }
      if (c === "k" && g[2 * j - i] === " ") {
        go(j, 2 * j - i, 0); ok = true; L.ev.push(L.f[2 * j - i] ? "plug" : "push");
        for (var q0 = 1; q0 < 4; q0++) if (g.indexOf(String(q0 + 6)) >= 0 && L.f.every(function (f, m) { return f !== q0 || g[m] === "k"; }))
          for (var m0 = 0; m0 < g.length; m0++) if (lock(g[m0]) === q0) { g[m0] = " "; L.ev.push("open"); }
      }
      if (c === "X" && L.left <= 0) { L.st = "won"; L.ev.push("won"); L.steps++; g[i] = " "; L.eat[j] = "@"; L.hero = j; return L; }
      if (c === "T" && !s[j]) { s[j] = 1; L.wave = { i: j, r: 0 }; L.steps++; L.ev.push("term"); }
      if (mob(c)) { L.steps++; boom(L, j, done); L.st = "dead"; }
      else if (ok) {
        if (c === "." || c === "*" || c === "d") L.eat[j] = c;
        if (c === ".") L.ev.push("dig");
        if (c === "d") { L.tnt++; L.ev.push("take"); }
        if (c === "*") { L.left--; L.ev.push(L.left === 0 ? "open" : "gem"); }
        go(i, j, 0); L.hero = j; L.steps++;
        if (L.fuse && L.fuse.i === i) g[i] = "D";
      }
    }
    if (L.fuse && --L.fuse.n <= 0) { i = L.fuse.i; L.fuse = null; boom(L, i, done); }
    if (L.wave) { // сигнал терминала расходится по плате на клетку за такт и по пути взрывает припаянные заряды
      L.wave.r++;
      for (i = 0; i < g.length; i++) if (g[i] === "b" && Math.abs(i % w - L.wave.i % w) + Math.abs(((i / w) | 0) - ((L.wave.i / w) | 0)) <= L.wave.r) boom(L, i, done);
      if (g.indexOf("b") < 0) L.wave = null;
    }
    for (var y = L.h - 1; y >= 0; y--) for (var x = 0; x < w; x++) {
      i = y * w + x;
      if (done[i]) continue;
      var q = g[i];
      if (q === "!" || q === "%") { if (--s[i] <= 0) { g[i] = q === "%" ? "*" : " "; s[i] = 0; } continue; }
      if (q === "o" || q === "*") {
        j = i + w;
        if (g[j] === " ") { if (s[i]) go(i, j, 2); else s[i] = 1; continue; } // перед падением камень один такт качается
        if (s[i] === 2 && (g[j] === "@" || mob(g[j]))) { boom(L, j, done); continue; }
        if (g[j] === "o" || g[j] === "*") {
          d = g[i - 1] === " " && g[j - 1] === " " ? -1 : g[i + 1] === " " && g[j + 1] === " " ? 1 : 0;
          if (d) { if (s[i]) go(i, i + d, 2); else s[i] = 1; continue; }
        }
        if (s[i] === 2) L.ev.push("land");
        s[i] = 0;
        continue;
      }
      if (mob(q) && (q === "W" || L.t % 2 === 0)) { // мышь держится левой стены, жук и ток правой; мышь и жук вдвое медленнее Искры, ток такой же быстрый
        L.ox[i] = L.oy[i] = 0;
        var l = q === "M" ? (s[i] + 2) % 4 + 1 : s[i] % 4 + 1, ways = [l, s[i]], moved = false;
        for (var k = 0; k < 2 && !moved; k++) {
          j = i + DX[ways[k]] + DY[ways[k]] * w;
          if (g[j] === "@") { boom(L, j, done); moved = true; }
          else if (g[j] === " ") { go(i, j, ways[k]); moved = true; }
        }
        if (!moved) s[i] = q === "M" ? s[i] % 4 + 1 : (s[i] + 2) % 4 + 1;
      }
    }
    return L;
  }
  function crystals(L) { return L.g.reduce(function (n, c) { return n + (c === "*" || c === "%" ? 1 : c === "B" ? 9 : 0); }, 0); } // жук может дать до девяти

  /* Рисунок. u — сторона клетки в пикселях, p — доля такта от 0 до 1. */
  function ball(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function poly(c, a, col) { c.fillStyle = col; c.beginPath(); for (var i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.closePath(); c.fill(); }
  // Все рисунки — в клетке 32 на 32.
  var PIC = {
    ".": function (c, v) {
      c.fillStyle = "#6b4a2f"; c.fillRect(0, 0, 32.5, 32.5);
      for (var i = 0; i < 9; i++) { var a = (v * 37 + i * 53) % 29 + 1, b = (v * 17 + i * 71) % 28 + 2; ball(c, a, b, 1 + i % 3 * 0.6, i % 2 ? "#543820" : "#86613f"); }
    },
    "#": function (c) {
      c.fillStyle = "#46566b"; c.fillRect(0, 0, 32.5, 32.5);
      c.fillStyle = "#61748d"; c.fillRect(1, 1, 30, 3); c.fillRect(1, 1, 3, 30);
      c.fillStyle = "#2f3b4b"; c.fillRect(1, 28, 30, 3); c.fillRect(28, 1, 3, 30);
      [[8, 8], [24, 8], [8, 24], [24, 24]].forEach(function (p) { ball(c, p[0], p[1], 2, "#8497b0"); });
    },
    "+": function (c) {
      c.fillStyle = "#d9c3ae"; c.fillRect(0, 0, 32.5, 32.5); c.fillStyle = "#b0523c";
      for (var r = 0; r < 4; r++) for (var i = -1; i < 2; i++) c.fillRect(Math.max(0, i * 16 + (r % 2 ? 8 : 0) + 1), r * 8 + 1, i < 0 ? (r % 2 ? 7 : 0) : Math.min(14, 31 - (i * 16 + (r % 2 ? 8 : 0))), 6);
    },
    "o": function (c) {
      poly(c, [10, 3, 21, 2, 29, 9, 31, 19, 25, 28, 14, 31, 5, 26, 1, 16, 4, 8], "#8c8f96");
      poly(c, [31, 19, 25, 28, 14, 31, 5, 26, 3, 21, 14, 25, 25, 20, 29, 9], "#666a72");
      poly(c, [10, 6, 18, 5, 14, 11, 7, 14, 7, 9], "#b9bcc3");
      c.strokeStyle = "#4d5057"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(20, 9); c.lineTo(17, 16); c.lineTo(22, 20); c.stroke();
    },
    "*": function (c) {
      poly(c, [16, 2, 28, 12, 16, 31, 4, 12], "#35c3d8"); poly(c, [16, 2, 11, 12, 16, 31, 4, 12], "#7fe7f2");
      poly(c, [16, 2, 21, 12, 11, 12], "#d5fbff"); poly(c, [21, 12, 28, 12, 16, 31], "#1b8fa8");
    },
    "d": function (c) {
      c.save(); c.translate(16, 18); c.rotate(-0.35);
      ["#a81f2d", "#d93a48", "#a81f2d"].forEach(function (k, i) { c.fillStyle = k; c.beginPath(); c.roundRect(-10 + i * 7, -9, 6, 20, 2); c.fill(); });
      c.fillStyle = "#e8d9b0"; c.fillRect(-11, -2, 22, 4); c.restore();
      c.strokeStyle = "#e8d9b0"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(13, 9); c.quadraticCurveTo(15, 2, 22, 4); c.stroke();
    },
    "g": function (c, d) { // калитка, d — куда пускает
      c.fillStyle = "#2b3a34"; c.fillRect(0, 0, 32.5, 32.5);
      c.translate(16, 16); c.rotate((d - 2) * Math.PI / 2); c.translate(-16, -16);
      c.fillStyle = "#c99b3b"; c.fillRect(0, 0, 32, 5); c.fillRect(0, 27, 32, 5);
      poly(c, [6, 9, 16, 16, 6, 23, 10, 16], "#ffe08a"); poly(c, [16, 9, 26, 16, 16, 23, 20, 16], "#ffe08a");
    },
    "X": function (c, open) {
      c.fillStyle = "#46566b"; c.fillRect(0, 0, 32.5, 32.5);
      c.fillStyle = open ? "#143d22" : "#20262f"; c.beginPath(); c.roundRect(5, 4, 22, 28, [11, 11, 0, 0]); c.fill();
      if (open) { c.fillStyle = "#4fe07c"; c.beginPath(); c.roundRect(9, 8, 14, 24, [7, 7, 0, 0]); c.fill(); poly(c, [12, 18, 17, 18, 17, 14, 22, 20, 17, 26, 17, 22, 12, 22], "#0d4a1c"); }
      else { c.strokeStyle = "#8497b0"; c.lineWidth = 2; for (var i = 10; i < 26; i += 6) { c.beginPath(); c.moveTo(i, 7); c.lineTo(i, 32); c.stroke(); } ball(c, 16, 20, 4.5, "#e0a530"); c.fillStyle = "#20262f"; c.fillRect(15, 18, 2, 5); }
    }
  };
  function hero(c, look, t, walk) {
    var ex = DX[look] * 2.5, ey = DY[look] * 2, b = walk ? Math.sin(t * 20) * 1.2 : 0;
    c.fillStyle = "#7a3d12"; c.fillRect(9, 26 + b, 5, 5 - b); c.fillRect(18, 26 - b, 5, 5 + b);
    ball(c, 16, 18, 11, "#f39a1e"); ball(c, 15, 17, 9, "#ffc93c");
    ball(c, 12 + ex, 18 + ey, 3.4, "#fff"); ball(c, 20 + ex, 18 + ey, 3.4, "#fff");
    ball(c, 12 + ex * 1.5, 18 + ey * 1.5, 1.6, "#26190c"); ball(c, 20 + ex * 1.5, 18 + ey * 1.5, 1.6, "#26190c");
    c.fillStyle = "#2f7fd6"; c.beginPath(); c.arc(16, 12, 10.5, Math.PI, 0); c.fill(); c.fillRect(3.5, 11, 25, 3);
    ball(c, 16, 6, 3.6, "#fff6c2");
  }
  function bat(c, t) {
    var f = Math.sin(t * 14) * 6;
    poly(c, [16, 14, 8, 6 - f, 0, 12 - f, 3, 21 - f / 2, 9, 18, 13, 23], "#8d4bc4"); poly(c, [16, 14, 24, 6 - f, 32, 12 - f, 29, 21 - f / 2, 23, 18, 19, 23], "#8d4bc4");
    poly(c, [10, 10, 11, 3, 15, 9], "#5f2c8c"); poly(c, [22, 10, 21, 3, 17, 9], "#5f2c8c");
    ball(c, 16, 16, 8, "#6f37a3"); ball(c, 13, 15, 2.4, "#ffe45e"); ball(c, 19, 15, 2.4, "#ffe45e"); ball(c, 13, 15, 1, "#200"); ball(c, 19, 15, 1, "#200");
    poly(c, [12, 20, 15, 20, 13.5, 24], "#fff"); poly(c, [17, 20, 20, 20, 18.5, 24], "#fff");
  }
  function bug(c, t) {
    var k = Math.sin(t * 16) * 2;
    c.strokeStyle = "#1b8fa8"; c.lineWidth = 2; c.beginPath();
    [9, 16, 23].forEach(function (y, i) { var m = i % 2 ? k : -k; c.moveTo(8, y); c.lineTo(2, y + m); c.moveTo(24, y); c.lineTo(30, y - m); }); c.stroke();
    c.fillStyle = "#0e5a4a"; c.beginPath(); c.ellipse(16, 17, 10, 12, 0, 0, 7); c.fill();
    poly(c, [16, 6, 23, 14, 16, 28, 9, 14], "#4fe0b0"); poly(c, [16, 6, 9, 14, 16, 28], "#a5ffe0");
    ball(c, 12.5, 6, 2.6, "#fff"); ball(c, 19.5, 6, 2.6, "#fff"); ball(c, 12.5, 5.6, 1.2, "#022"); ball(c, 19.5, 5.6, 1.2, "#022");
  }
  var CACHE = {};
  function sprite(k, v, u) {
    var id = k + v + "/" + u, e = CACHE[id];
    if (!e) { e = CACHE[id] = document.createElement("canvas"); e.width = e.height = u; var c = e.getContext("2d"); c.scale(u / 32, u / 32); PIC[k](c, v); }
    return e;
  }
  // cx, cy — левый верхний угол окна в клетках; cols, rows — размер окна; time — секунды для крыльев и блеска.
  function draw(c, L, p, u, cx, cy, cols, rows, time) {
    var z = c.getTransform().a, U = Math.ceil(u * z); // z — плотность экрана, если её задали через scale
    c.fillStyle = "#17120e"; c.fillRect(0, 0, cols * u, rows * u);
    function at(i, ox, oy, k, f) { c.save(); c.translate((i % L.w + ox - cx) * u, (((i / L.w) | 0) + oy - cy) * u); c.scale(u / 32, u / 32); if (k !== 1) { c.translate(16, 16); c.scale(k, k); c.translate(-16, -16); } f(c); c.restore(); }
    function pic(i, ox, oy, k, v) { c.drawImage(sprite(k, v, U), Math.round((i % L.w + ox - cx) * u * z) / z, Math.round((((i / L.w) | 0) + oy - cy) * u * z) / z, U / z, U / z); }
    function lit(i) { at(i, 0, 0, 1, function () { PIC.d(c); ball(c, 22, 4, 2 + Math.abs(Math.sin(time * 18)) * 2.5, "#ffd84a"); }); }
    var y0 = Math.max(0, Math.floor(cy) - 1), y1 = Math.min(L.h - 1, Math.ceil(cy + rows)), x0 = Math.max(0, Math.floor(cx) - 1), x1 = Math.min(L.w - 1, Math.ceil(cx + cols)), late = [];
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
      var i = y * L.w + x, k = L.g[i];
      if (L.eat[i] === ".") { c.globalAlpha = 1 - p; pic(i, 0, 0, ".", i % 7); c.globalAlpha = 1; }
      if (L.eat[i] === "d") at(i, 0, 0, Math.max(0.01, 1 - p), function () { PIC.d(c); });
      if (L.eat[i] === "*") at(i, 0, 0, Math.max(0.01, 1 - p), function () { PIC["*"](c); });
      if (k === "." || k === "#" || k === "+") pic(i, 0, 0, k, k === "." ? i % 7 : 0);
      else if (k === "d") pic(i, 0, 0, "d", 0);
      else if (k === "X") pic(i, 0, 0, "X", L.left <= 0 ? 1 : 0);
      else if (k !== " ") late.push(i);
    }
    late.sort(function (a, b) { return (gate(L.g[a]) ? 1 : 0) - (gate(L.g[b]) ? 1 : 0) || a - b; });
    late.forEach(function (i) {
      var k = L.g[i], q = mob(k) ? ((L.t % 2) + p) / 2 : p, ox = L.ox[i] * (1 - q), oy = L.oy[i] * (1 - q);
      if (k === "o" || k === "*") {
        if (L.s[i] === 1) ox += Math.sin(p * 12) * 0.05;
        pic(i, ox, oy, k, 0);
        if (k === "*") { var tw = (time * 0.7 + i * 0.37) % 1; if (tw < 0.25) at(i, ox, oy, 1, function () { c.globalAlpha = Math.sin(tw * 4 * Math.PI); poly(c, [10, 4, 11.5, 8.5, 16, 10, 11.5, 11.5, 10, 16, 8.5, 11.5, 4, 10, 8.5, 8.5], "#fff"); }); }
      }
      else if (k === "M") at(i, ox, oy, 1, function () { bat(c, time + i); });
      else if (k === "B") at(i, ox, oy, 1, function () { bug(c, time + i); });
      else if (k === "D") lit(i);
      else if (k === "@") {
        var gx = (i % L.w + ox - cx + 0.5) * u, gy = (((i / L.w) | 0) + oy - cy + 0.5) * u, gl = c.createRadialGradient(gx, gy, 0, gx, gy, u * 1.7);
        gl.addColorStop(0, "rgba(255,214,110,.42)"); gl.addColorStop(1, "rgba(255,214,110,0)"); c.fillStyle = gl; c.fillRect(gx - u * 1.7, gy - u * 1.7, u * 3.4, u * 3.4);
        if (L.fuse && L.fuse.i === i) lit(i);
        at(i, ox, oy, 1, function () { hero(c, L.look, time, ox || oy); });
      }
      else if (gate(k)) pic(i, 0, 0, "g", gate(k)); // поверх Искры: она проходит под калиткой
      else if (k === "!" || k === "%") at(i, 0, 0, 1, function () { var a = (3 - L.s[i] + p) / 3; c.globalAlpha = 1 - a * 0.9; ball(c, 16, 16, 10 + a * 12, k === "%" ? "#25b8a0" : "#ff7a1a"); ball(c, 16, 16, 5 + a * 9, k === "%" ? "#c8fff0" : "#ffd84a"); ball(c, 16, 16, 7 * (1 - a), "#fff"); });
    });
    if (L.st === "won" && p < 1) at(L.hero, 0, 0, Math.max(0.01, 1 - p), function () { hero(c, L.look, time, 1); });
  }

  var API = { LEVELS: LEVELS, DEEP: DEEP, make: make, copy: copy, step: step, draw: draw, crystals: crystals };
  if (typeof module !== "undefined" && module.exports) { module.exports = API; return; }
  window.BW = API;

  /* Страница игры. */
  var cv = document.getElementById("bw-board");
  if (!cv) return;
  var $ = function (id) { return document.getElementById(id); };
  var KEY = "jasem-bergwerk", lang = document.documentElement.lang, COLS = 11, ROWS = 9, TICK = 150, deep = false, old = false, SET = LEVELS, SELF = document.currentScript && document.currentScript.src, drawn = "", past = [];
  function tr(k, v) {
    var s = (UI[lang] && UI[lang][k]) || UI.ru[k] || k;
    for (var x in v || {}) s = s.replace("{" + x + "}", v[x]);
    return s;
  }
  function ton(n) { if (window.TON) TON.play(old ? "x." + n : n); }
  var ctx = cv.getContext("2d"), box = $("bw-pop"), pad = $("bw-pad");
  var mem = { n: 0, best: {}, deep: { n: 0, best: {} }, x: { on: 0, n: 0, best: {} }, m: 0 }, my = mem, L = null, n = 0, mode = "wait", held = 0, taps = [], acc = 0, last = 0, raf = 0, after = 0, camX = 0, camY = 0;
  try {
    var o = JSON.parse(localStorage.getItem(KEY));
    [[mem, o, LEVELS], [mem.deep, o && o.deep, DEEP]].forEach(function (q) {
      if (q[1] && q[2][q[1].n]) q[0].n = q[1].n;
      if (q[1] && q[1].best) q[2].forEach(function (_, i) { if (+q[1].best[i] > 0) q[0].best[i] = +q[1].best[i]; });
    });
    mem.m = o && o.m === 1 ? 1 : 0;
    if (o && o.x && o.x.on) { mem.x.on = 1; mem.x.n = +o.x.n || 0; for (var b in o.x.best || {}) if (+o.x.best[b] > 0) mem.x.best[b] = +o.x.best[b]; if (o.m === 2) mem.m = 2; }
  } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }

  function pop(text, btn) { box.hidden = !text; $("bw-text").textContent = text || ""; $("bw-act").textContent = btn || ""; $("bw-act").hidden = !btn; }
  function info() {
    $("bw-left").textContent = Math.max(0, L.left); $("bw-steps").textContent = L.steps;
    $("bw-best").textContent = my.best[n] || "–";
    $("bw-tnt").textContent = $("bw-put").lastChild.textContent = L.tnt; $("bw-put").classList.toggle("off", !L.tnt);
    $("bw-pause").disabled = mode !== "play" && mode !== "pause";
    $("bw-undo").hidden = !old; $("bw-undo").disabled = !past.length || mode === "won" || mode === "pause";
    $("bw-pause").textContent = tr(mode === "pause" ? "bw.go" : "bw.pause");
  }
  function chips() {
    [].forEach.call($("bw-levels").children, function (b, i) {
      b.textContent = i + 1; b.classList.toggle("done", !!my.best[i]);
      b.setAttribute("aria-label", tr("bw.level") + " " + (i + 1) + (my.best[i] ? " ✓" : ""));
      b.setAttribute("aria-pressed", String(i === n));
    });
  }
  // Переключатель шахты: свои уровни, свои результаты, своя скорость.
  function mine(m) {
    deep = !!m; old = m === 2; mem.m = m; SET = old ? BW286.LEVELS : deep ? DEEP : LEVELS; my = old ? mem.x : deep ? mem.deep : mem; if (!SET[my.n]) my.n = 0; cv.classList.toggle("old", old); TICK = deep ? 125 : 150;
    [].forEach.call($("bw-mode").querySelectorAll("[data-m]"), function (b) { b.setAttribute("aria-pressed", String(+b.dataset.m === m)); });
    [].forEach.call(document.querySelectorAll("#bw .deep"), function (e) { e.hidden = !deep; });
    [].forEach.call(document.querySelectorAll(".x286"), function (e) { e.hidden = !mem.x.on; });
    if (mem.x.on) $("bw-again").parentNode.appendChild(document.querySelector("#bw [data-ton]")); // с третьей кнопкой шахты звук не влезает в первый ряд
    $("bw-levels").textContent = ""; $("bw-levels").className = "gm-row" + (SET.length > 5 ? " many" : "");
    SET.forEach(function (_, i) { var b = document.createElement("button"); b.type = "button"; b.className = "gm-btn"; b.addEventListener("click", function () { start(i); }); $("bw-levels").appendChild(b); });
    start(my.n);
  }
  // Секрет: файл с уровнями и рисунками грузится только тому, кто его нашёл.
  function secret(first) {
    function go() { mem.x.on = 1; mine(2); if (first) { ton("open"); $("bw-say").textContent = tr("bw.egg"); $("bw").scrollIntoView({ block: "nearest" }); } }
    if (window.BW286) return go();
    if (secret.busy || !SELF) return;
    secret.busy = true;
    var s = document.createElement("script"); s.src = SELF.replace("bergwerk.js", "bergwerk286.js");
    s.onload = go; s.onerror = function () { secret.busy = false; s.remove(); };
    document.head.appendChild(s);
  }
  function start(i) {
    n = my.n = i; save();
    L = make(SET[n]); mode = "wait"; held = acc = after = 0; taps = []; camX = NaN; drawn = ""; past = [];
    $("bw-say").textContent = tr("bw.start"); pop(""); chips(); info(); kick();
  }
  function act() {
    if (mode === "dead") start(n);
    else if (mode === "won") start(n + 1 < SET.length ? n + 1 : n);
    else if (mode === "pause") pause();
  }
  function pause() {
    if (mode === "play") { mode = "pause"; held = 0; taps = []; pop(tr("bw.paused"), tr("bw.go")); }
    else if (mode === "pause") { mode = "play"; pop(""); cv.focus({ preventScroll: true }); }
    info(); kick();
  }
  function steer(d, more) { // d — направление, пока держат; more — отдельное нажатие: быстрые нажатия не теряются, помним до двух
    held = d;
    if (!more) taps = [];
    if (taps.length < 2) taps.push(d);
    if (mode === "wait") { mode = "play"; acc = TICK; $("bw-say").textContent = ""; info(); }
    kick();
  }
  // «Jasem 286»: вернуть всё, как было до последнего шага, даже если Искра погасла.
  function undo() {
    if (!old || !past.length || mode === "won" || mode === "pause" || L.st === "won") return;
    L = past.pop(); L.eat = {}; L.ox.fill(0); L.oy.fill(0); L.ev = [];
    mode = "play"; held = acc = after = 0; taps = []; drawn = ""; $("bw-say").textContent = ""; pop(""); info(); kick();
  }
  function charge() { if (deep && mode === "play" && L.tnt && !L.fuse) { if (taps.length > 1) taps.length = 1; taps.push(5); } }
  function tick() {
    var was = L.left, d = taps.shift() || held;
    var prev = old ? copy(L) : null;
    step(L, d);
    if (prev && L.steps !== prev.steps) { past.push(prev); if (past.length > 300) past.shift(); }
    L.ev.forEach(ton);
    if (was > 0 && L.left <= 0) $("bw-say").textContent = tr("bw.open");
    else if (L.st === "play" && L.left > 0 && crystals(L) < L.left) $("bw-say").textContent = tr("bw.few");
    if (L.st !== "play" && !after) after = L.st === "won" ? 2 : 6;
    else if (after && !--after) {
      mode = L.st; held = 0; taps = [];
      if (mode === "won") {
        if (!my.best[n] || L.steps < my.best[n]) my.best[n] = L.steps;
        save(); chips(); $("bw-say").textContent = "";
        var whole = SET.every(function (_, i) { return my.best[i]; });
        pop(tr(n + 1 === SET.length && whole ? "bw.all" : "bw.won", { n: L.steps }), tr(n + 1 < SET.length ? "bw.next" : "bw.again"));
      } else { ton("lose"); $("bw-say").textContent = ""; pop(tr("bw.dead"), tr("bw.again")); }
    }
    info();
  }
  function frame(now) {
    raf = 0;
    if (old) return frame286(now);
    var dt = Math.min(100, now - (last || now)); last = now;
    if (mode === "play") { acc += dt; while (acc >= TICK && mode === "play") { acc -= TICK; tick(); } }
    var p = mode === "wait" || mode === "dead" || mode === "won" ? 1 : Math.min(1, acc / TICK);
    var dpr = Math.min(window.devicePixelRatio || 1, 3), W = Math.round(cv.clientWidth * dpr), u = W / COLS;
    if (cv.width !== W) { cv.width = W; cv.height = Math.round(u * ROWS); CACHE = {}; }
    var hx = L.hero % L.w + L.ox[L.hero] * (1 - p), hy = ((L.hero / L.w) | 0) + L.oy[L.hero] * (1 - p);
    var tx = Math.max(0, Math.min(L.w - COLS, hx - (COLS - 1) / 2)), ty = Math.max(0, Math.min(L.h - ROWS, hy - (ROWS - 1) / 2));
    if (isNaN(camX)) { camX = tx; camY = ty; }
    camX += (tx - camX) * Math.min(1, dt / 90); camY += (ty - camY) * Math.min(1, dt / 90);
    draw(ctx, L, p, u, camX, camY, COLS, ROWS, now / 1000);
    if (!document.hidden && (mode === "play" || mode === "wait")) raf = requestAnimationFrame(frame);
  }
  // «Jasem 286»: рисуем, только если на экране что-то изменилось.
  function frame286(now) {
    var dt = Math.min(100, now - (last || now)); last = now;
    if (mode === "play") { acc += dt; while (acc >= TICK && mode === "play") { acc -= TICK; tick(); } }
    var p = mode === "wait" || mode === "dead" || mode === "won" ? 1 : Math.min(1, acc / TICK);
    var u = Math.max(16, Math.round(cv.clientWidth * Math.min(window.devicePixelRatio || 1, 3) / COLS));
    if (cv.width !== u * COLS || cv.height !== u * ROWS) { cv.width = u * COLS; cv.height = u * ROWS; drawn = ""; }
    var hx = L.hero % L.w + L.ox[L.hero] * (1 - p), hy = ((L.hero / L.w) | 0) + L.oy[L.hero] * (1 - p);
    var tx = Math.max(0, Math.min(L.w - COLS, hx - (COLS - 1) / 2)), ty = Math.max(0, Math.min(L.h - ROWS, hy - (ROWS - 1) / 2));
    if (isNaN(camX)) { camX = tx; camY = ty; }
    camX += (tx - camX) * Math.min(1, dt / 90); camY += (ty - camY) * Math.min(1, dt / 90);
    var x = Math.round(camX * u), y = Math.round(camY * u), beat = Math.floor(now / 125);
    var moves = mode === "play" && (L.wave || L.fuse || L.g.some(function (c, i) { return L.ox[i] || L.oy[i] || L.eat[i] || mob(c) || c === "!" || c === "%" || L.s[i] === 1 && (c === "o" || c === "*"); }));
    var id = [L.t, L.steps, moves ? p : 0, x, y, beat, mode].join();
    if (id !== drawn) { drawn = id; BW286.draw(ctx, L, p, u, x, y, beat, Math.floor(now / 60)); }
    if (!document.hidden && (mode === "play" || mode === "wait")) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

  // Клавиатура: держать можно несколько стрелок, действует последняя.
  var typed = "", knock = [], keys = [], MAP = { ArrowUp: 1, ArrowRight: 2, ArrowDown: 3, ArrowLeft: 4, KeyW: 1, KeyD: 2, KeyS: 3, KeyA: 4 };
  addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector("dialog[open]")) return;
    var d = MAP[e.code];
    if (d) { e.preventDefault(); if (!e.repeat && mode !== "pause") { keys = keys.filter(function (k) { return k !== d; }); keys.push(d); steer(d, true); } return; }
    if (old && (e.code === "KeyZ" || e.code === "Backspace")) { e.preventDefault(); undo(); return; }
    if (e.repeat) return;
    if (/^[0-9]$/.test(e.key)) { typed = (typed + e.key).slice(-3); if (typed === "286") { typed = ""; if (!old) secret(true); } }
    if (e.code === "KeyR") start(n);
    else if (e.code === "KeyP" || e.code === "Escape") pause();
    else if ((e.key === " " || e.code === "KeyE") && box.hidden && deep && !e.target.closest("button,a")) { e.preventDefault(); charge(); }
    else if ((e.key === "Enter" || e.key === " ") && !box.hidden && !e.target.closest("button,a")) { e.preventDefault(); act(); }
  });
  addEventListener("keyup", function (e) { var d = MAP[e.code]; if (d) { keys = keys.filter(function (k) { return k !== d; }); held = keys[keys.length - 1] || 0; } });

  // Палец или мышь: веди по полю — Искра идёт в ту же сторону, пока не отпустишь. Короткое касание — один шаг к этому месту.
  function dirOf(x, y) { return Math.abs(x) > Math.abs(y) ? (x > 0 ? 2 : 4) : (y > 0 ? 3 : 1); }
  var fin = null;
  cv.addEventListener("pointerdown", function (e) { if (fin || e.button) return; fin = { id: e.pointerId, x: e.clientX, y: e.clientY, went: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", function (e) {
    if (!fin || e.pointerId !== fin.id) return;
    var x = e.clientX - fin.x, y = e.clientY - fin.y;
    if (Math.hypot(x, y) < 16) return;
    var d = dirOf(x, y); fin.x = e.clientX; fin.y = e.clientY; // точка отсчёта едет за пальцем, поэтому поворот срабатывает сразу
    if (d !== held || !fin.went) steer(d);
    fin.went = true;
  });
  function lift(e) {
    if (!fin || e.pointerId !== fin.id) return;
    if (!fin.went && e.type === "pointerup") {
      var r = cv.getBoundingClientRect(), u = r.width / COLS;
      var hx = e.clientX - r.left - (L.hero % L.w - camX + 0.5) * u, hy = e.clientY - r.top - (((L.hero / L.w) | 0) - camY + 0.5) * u;
      if (deep && Math.abs(hx) < u * 0.6 && Math.abs(hy) < u * 0.6) charge(); // касание самой Искры ставит заряд
      else steer(dirOf(hx, hy), true);
    }
    held = 0; fin = null;
  }
  cv.addEventListener("pointerup", lift); cv.addEventListener("pointercancel", lift);

  // Кнопки-стрелки: палец можно перекатывать с одной на другую, не отрывая.
  var pid = null;
  function padDir(e) {
    var d = 0, near = 1e9; // ближайшая к пальцу кнопка
    [].forEach.call(pad.querySelectorAll("[data-d]"), function (b) {
      var r = b.getBoundingClientRect(), m = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
      if (m < near) { near = m; d = +b.dataset.d; }
    });
    if (d !== held) steer(d);
    light(d);
  }
  function light(d) { [].forEach.call(pad.querySelectorAll("[data-d]"), function (b) { b.classList.toggle("on", +b.dataset.d === d); }); }
  pad.addEventListener("pointerdown", function (e) { if (pid !== null) return; pid = e.pointerId; pad.setPointerCapture(pid); padDir(e); e.preventDefault(); });
  pad.addEventListener("pointermove", function (e) { if (e.pointerId === pid) padDir(e); });
  function padUp(e) { if (e.pointerId === pid) { pid = null; held = 0; light(0); } }
  pad.addEventListener("pointerup", padUp); pad.addEventListener("pointercancel", padUp);
  pad.addEventListener("contextmenu", function (e) { e.preventDefault(); });

  $("bw-put").addEventListener("pointerdown", function (e) { e.stopPropagation(); e.preventDefault(); charge(); });
  $("bw-mode").addEventListener("click", function (e) { var b = e.target.closest("[data-m]"); if (!b || +b.dataset.m === mem.m) return; if (+b.dataset.m === 2) secret(); else mine(+b.dataset.m); });
  var head = document.querySelector("h1");
  if (head) { head.style.touchAction = "manipulation"; head.addEventListener("click", function () { var t = Date.now(); knock = knock.filter(function (k) { return t - k < 2000; }); knock.push(t); if (knock.length >= 5) { knock = []; getSelection().removeAllRanges(); if (!old) secret(true); } }); }
  $("bw-undo").addEventListener("click", undo);
  $("bw-again").addEventListener("click", function () { start(n); });
  $("bw-pause").addEventListener("click", pause);
  $("bw-act").addEventListener("click", act);
  document.addEventListener("visibilitychange", function () { keys = []; held = 0; if (document.hidden) { if (mode === "play") pause(); } else kick(); });
  addEventListener("blur", function () { keys = []; held = 0; });
  addEventListener("resize", kick);
  if (mem.m === 2) { mine(0); secret(); } else mine(mem.m);
})();
