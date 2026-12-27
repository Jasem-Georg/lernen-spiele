/* «Jasem 286» — секретный режим игры «Искра в шахте»: внутри старого компьютера. Уровни, рисунки и правила свои.
   Файл подгружает js/bergwerk.js, только когда секрет найден. Сами такты считает общий step() из bergwerk.js.
   Клетки те же, что в «Глубокой шахте», и ещё: «T» терминал, «b» припаянный заряд (все такие срабатывают от терминала), «W» ток, бегущий вдоль стен.
   И ещё модули и гнёзда, см. js/bergwerk.js. Неподвижное лежит готовым на отдельном слое, каждый рисунок делается один раз под размер экрана. */
(function () {
  "use strict";
  var LEVELS = [
    { need: 9, m: [
      "########################",
      "#@....o....#....*..o...#",
      "#..*.......#..o......*.#",
      "#.....o..*.+...........#",
      "#..o.......b....*...o..#",
      "#....*.....+...........#",
      "#.......o..###########.#",
      "###.########...........#",
      "#......#.T.#..*..o..*..#",
      "#..*...#...#...........#",
      "#....o.....#+b+#########",
      "#..*.......#......*...X#",
      "########################"] },
    { need: 14, m: [
      "########################",
      "#@..*..#         #..*..#",
      "#......# .*.*.*. #.o...#",
      "#..o...# ....... #.....#",
      "#......> .*.o.*. >..*..#",
      "#.*....# ....... #.....#",
      "#....o.#W        #..o..#",
      "#..*...#####v#####.....#",
      "#......#.........<.....#",
      "#.o..*.#..*...o..#.*...#",
      "#......#.........#...o.#",
      "#..*...<....*....#....X#",
      "########################"] },
    { need: 12, m: [
      "##########################",
      "#@.....o.....#....o......#",
      "#..*.........#..*.....*..#",
      "#......o.....+...........#",
      "#.o..........b.....o.....#",
      "#.......*....+.....*.....#",
      "####.#########.....#######",
      "#......o.....#...........#",
      "#............#..o..*...o.#",
      "#......B     #...........#",
      "#.....   ....####+b+######",
      "#.T.......*..#...........#",
      "#.........o..#..*....*.X.#",
      "##########################"] },
    { need: 12, m: [
      "##########################",
      "#@....d....#......o.....*#",
      "#..o....*..+..*..........#",
      "#..........+......o..*...#",
      "#.*....o...+.............#",
      "#..........########+b+####",
      "#..o..*....#             #",
      "#..........# ...*...*... #",
      "#####v######W            #",
      "#..........######^########",
      "#..*...o...#.............#",
      "#..........>...o...*...o.#",
      "#.o...*....#.............#",
      "#..T.......#..*.....*...X#",
      "##########################"] },
    { need: 14, m: [
      "############################",
      "#@...o.....#....*....#.....#",
      "#..*....o..#..o...o..#..*..#",
      "#..........>.........+.....#",
      "#.o..*.....#....*....b..o..#",
      "#........o.#.........+.....#",
      "######v#####+b+#######..*..#",
      "#..........#         #.....#",
      "#..*...o...# ..*.*.. ###.###",
      "#..........# ....... #.....#",
      "#.o....*...#W        #.o.*.#",
      "#..........####^######.....#",
      "#....d.....#.........+..o..#",
      "#..T...*...>..*..o...+.....#",
      "#.......o..#.......*.+..*.X#",
      "############################"] },
    // Дальше — модули и гнёзда. Комнаты составлены программой от решённого положения назад, поэтому каждая проходима.
    { need: 7, m: [
      "############################",
      "#@....o....###    1##..*...#",
      "#..*.......##  o  1 #.o....#",
      "#.....o..*.#   #k   #....*.#",
      "#..o.......> k      7......#",
      "#....*.....##  #  # #..o...#",
      "#.*.....o..#   ##   #....*.#",
      "#.......*..##    ####*....X#",
      "############################"] },
    { need: 9, m: [
      "############################",
      "#@...o..*..# o #   ##o.*...#",
      "#.*....o...##.   1 ##......#",
      "#....M     #   #  k #.W  .*#",
      "#..o.......>  o###  7..  ..#",
      "#*.....*o..#  .# #  #......#",
      "#....o.....#  k     #*.o...#",
      "#..*.....*.#  # ###1#....*X#",
      "############################"] },
    { need: 13, m: [
      "############################",
      "#@..o...*..#    ## ##..*...#",
      "#......o...#    #  ##....o.#",
      "#.*..o.....##  1# k #*.....#",
      "#......*...> k #    7...o..#",
      "#..o.....o.#1 o     #.....*#",
      "#*....o..*.#  .     #..o...#",
      "#...*......# #      #......#",
      "########################v###",
      "#.*..o...o.##o    2 #......#",
      "#......*...# . # ## #*...o.#",
      "#..o.......# #    o##......#",
      "#......o...8    # k <..o...#",
      "#*...*.....#   #  k #....*.#",
      "#....o...*.#2  #    #.*....#",
      "#X.........#    #   #......#",
      "############################"] },
    { need: 8, m: [
      "############################",
      "#@.o...o...# ## #  1#o..*..#",
      "#...*......#  o     #......#",
      "#*.....o.*.#  k  o# #..M   #",
      "#...o......> k# #.  7......#",
      "#.....W    #  # k # #*..o..#",
      "#.*..o..*..# #1  ##1#.....*#",
      "#o......o..#     #  #..*..X#",
      "############################"] },
    { need: 15, m: [
      "############################",
      "#@...o...*.#  1 #   #*..o..#",
      "#.*....o...# o kk   #....*.#",
      "#...o....*.# .  ## 1#..o...#",
      "#*.....o...>   k #  7......#",
      "#...M      #  # ## ##*..W  #",
      "#o....*..o.#  o  #  #......#",
      "#..*.......# ###  1 #.*....#",
      "########################v###",
      "#..o..*....#       ##......#",
      "#*....o..*.#    #kk #..o..*#",
      "#...o......#  ##  k #*.....#",
      "#*.....o...8     o  <.....o#",
      "#..W     ..#    #.o##..*...#",
      "#.o..*...*.# 2   #. #....o.#",
      "#X.....o...# 22  ## #*.....#",
      "############################"] }
  ];
  if (typeof module !== "undefined" && module.exports) { module.exports = { LEVELS: LEVELS }; return; }

  var N = 64, COLS = 11, ROWS = 9, CACHE = {}, size = 0, layer = null, old = [], own = null, seenT = "";
  var LAMP = ["", "#35e0ff", "#9dff57", "#ffb13d"]; // цвета групп гнёзд и замков; число точек то же, чтобы различать и без цвета
  /* Все рисунки — в клетке 64 на 64, рисуются один раз в нужном размере экрана и потом только копируются. */
  function lin(c, x0, y0, x1, y1, a) { var g = c.createLinearGradient(x0, y0, x1, y1); for (var i = 0; i < a.length; i += 2) g.addColorStop(a[i], a[i + 1]); return g; }
  function rad(c, x, y, r, a, fx, fy) { var g = c.createRadialGradient(fx || x, fy || y, 0, x, y, r); for (var i = 0; i < a.length; i += 2) g.addColorStop(a[i], a[i + 1]); return g; }
  function box(c, x, y, w, h, r, f) { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  function disc(c, x, y, r, f, ry) { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, r, ry || r, 0, 0, 7); c.fill(); }
  function poly(c, a, f) { c.fillStyle = f; c.beginPath(); for (var i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.closePath(); c.fill(); }
  function line(c, a, f, w) { c.strokeStyle = f; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; c.beginPath(); for (var i = 0; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); }
  function dice(s) { return function () { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; }; }
  function shade(c, y, r) { disc(c, 32, y || 56, r || 23, "rgba(0,0,0,.38)", 6); }
  function lampAt(c, x, y, r, col) { disc(c, x, y, r * 3, rad(c, x, y, r * 3, [0, col, 0.3, col + "66", 1, col + "00"])); disc(c, x, y, r * 0.55, "#fff"); }
  function dots(c, n, x, y, r, col) { for (var i = 0; i < n; i++) disc(c, x + (i - (n - 1) / 2) * r * 3, y, r, col); }
  function can(c, a, b, d, top) { // конденсатор
    shade(c, 57, 18); c.fillStyle = "#c9ced8"; c.fillRect(24, 52, 3, 8); c.fillRect(37, 52, 3, 8);
    box(c, 15, 12, 34, 43, [6, 6, 8, 8], lin(c, 15, 0, 49, 0, [0, d, 0.22, a, 0.38, b, 0.6, a, 1, d]));
    c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(39, 19, 5, 32); c.fillStyle = d; [23, 31, 39, 46].forEach(function (y) { c.fillRect(40, y, 3, 2); });
    disc(c, 32, 13, 17, lin(c, 15, 6, 49, 20, [0, "#fdfdff", 0.5, "#aeb6c4", 1, "#6d7586"]), 6.5);
    line(c, [24, 10, 40, 16], "#767f90", 1.6); line(c, [40, 10, 24, 16], "#767f90", 1.6);
    if (top) { box(c, 22, 25, 14, 21, 3, "#fff3c4"); poly(c, [27, 28, 32, 28, 31, 38, 28, 38], d); disc(c, 29.5, 42, 2, d); }
  }
  var PIC = {
    " ": function (c, v) { // плата; 1 — дорожки вдоль, 2 — поперёк, 4 — тень сверху, 8 — тень слева
      c.fillStyle = "#0c1a36"; c.fillRect(0, 0, 64, 64);
      var r = dice(v * 97 + 5), i; for (i = 0; i < 26; i++) { c.fillStyle = i % 2 ? "rgba(120,170,255,.05)" : "rgba(0,0,0,.14)"; c.fillRect(r() * 62, r() * 62, 1 + r() * 2, 1 + r() * 2); }
      function way(h) { [20, 32, 44].forEach(function (p) { c.fillStyle = "#173f6b"; if (h) c.fillRect(0, p - 2, 64, 4); else c.fillRect(p - 2, 0, 4, 64); c.fillStyle = "#2f74ad"; if (h) c.fillRect(0, p - 2, 64, 1); else c.fillRect(p - 2, 0, 1, 64); }); }
      if (v & 1) way(1); if (v & 2) way(0);
      if ((v & 3) === 3) [20, 32, 44].forEach(function (p) { disc(c, p, p, 5.5, rad(c, p, p, 5.5, [0, "#ffe2a6", 1, "#a8682c"], p - 2, p - 2)); disc(c, p, p, 2.2, "#060c1a"); });
      if (v & 4) { c.fillStyle = lin(c, 0, 0, 0, 20, [0, "rgba(0,0,0,.6)", 1, "rgba(0,0,0,0)"]); c.fillRect(0, 0, 64, 20); }
      if (v & 8) { c.fillStyle = lin(c, 0, 0, 12, 0, [0, "rgba(0,0,0,.4)", 1, "rgba(0,0,0,0)"]); c.fillRect(0, 0, 12, 64); }
    },
    ".": function (c, v) { // пыль; старшие биты — с каких сторон она вырыта (сверху, справа, снизу, слева)
      var m = v >> 2, r = dice(v % 4 * 313 + 17), a = [], i, t = m & 1 ? 5 : 0, rt = m & 2 ? 59 : 64, b = m & 4 ? 59 : 64, l = m & 8 ? 5 : 0;
      function w(on, k) { return on ? Math.sin(k * 1.9 + v) * 2.6 : 0; }
      for (i = 0; i < 9; i++) a.push(l + (rt - l) * i / 9, t + w(m & 1, i)); for (i = 0; i < 9; i++) a.push(rt + w(m & 2, i), t + (b - t) * i / 9);
      for (i = 0; i < 9; i++) a.push(rt - (rt - l) * i / 9, b + w(m & 4, i)); for (i = 0; i < 9; i++) a.push(l + w(m & 8, i), b - (b - t) * i / 9);
      poly(c, a, "#625a73"); c.save(); c.clip();
      for (i = 0; i < 26; i++) { var x = 6 + r() * 52, y = 6 + r() * 52, s = 4 + r() * 6; disc(c, x, y, s, rad(c, x, y, s, [0, i % 3 ? "rgba(146,136,168,.5)" : "rgba(52,46,68,.6)", 1, "rgba(98,90,115,0)"])); }
      for (i = 0; i < 9; i++) { x = 5 + r() * 50; y = 5 + r() * 50; c.strokeStyle = i % 2 ? "rgba(205,196,222,.45)" : "rgba(40,34,54,.5)"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + r() * 14 - 7, y + r() * 14 - 7, x + r() * 18 - 9, y + r() * 12 - 6); c.stroke(); }
      for (i = 0; i < 7; i++) disc(c, 4 + r() * 56, 4 + r() * 56, 0.8 + r(), "#d9cfe8");
      c.lineWidth = 5; c.lineJoin = "round"; c.strokeStyle = "rgba(190,180,210,.55)"; if (m & 1) { c.beginPath(); for (i = 0; i < 20; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); }
      c.strokeStyle = "rgba(30,24,44,.6)"; if (m & 4) { c.beginPath(); for (i = 36; i < 56; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); }
      c.restore();
    },
    "#": function (c, m) { // радиатор; m — с каких сторон есть сосед
      for (var i = 0; i < 4; i++) { c.fillStyle = lin(c, i * 16, 0, i * 16 + 16, 0, [0, "#1d232e", 0.18, "#5d6a7d", 0.42, "#b7c3d3", 0.6, "#7d8b9f", 0.85, "#39434f", 1, "#1d232e"]); c.fillRect(i * 16, 0, 16.5, 64); }
      c.fillStyle = "rgba(10,16,28,.25)"; c.fillRect(0, 0, 64, 64);
      if (!(m & 1)) { c.fillStyle = lin(c, 0, 0, 0, 14, [0, "#eef4fb", 0.35, "#a9b6c8", 1, "#55616f"]); c.fillRect(0, 0, 64, 12); c.fillStyle = "rgba(0,0,0,.45)"; c.fillRect(0, 12, 64, 3); }
      if (!(m & 4)) { c.fillStyle = lin(c, 0, 50, 0, 64, [0, "#7c899b", 0.5, "#3c4755", 1, "#10151d"]); c.fillRect(0, 52, 64, 12); c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(0, 52, 64, 1.5); }
      if (!(m & 8)) { c.fillStyle = lin(c, 0, 0, 8, 0, [0, "#dfe8f2", 1, "#6d7a8b"]); c.fillRect(0, m & 1 ? 0 : 3, 6, 64); }
      if (!(m & 2)) { c.fillStyle = lin(c, 56, 0, 64, 0, [0, "#55616f", 1, "#151b24"]); c.fillRect(58, 0, 6, 64); }
    },
    "+": function (c) { // керамические резисторы
      c.fillStyle = "#0a1226"; c.fillRect(0, 0, 64, 64);
      [[0, ["#b5432e", "#2b2320", "#d9a441"]], [32, ["#3d6bc4", "#b5432e", "#4a8f4a"]]].forEach(function (q) {
        c.fillStyle = "#c9ced8"; c.fillRect(0, q[0] + 14, 64, 3);
        box(c, 3, q[0] + 2, 58, 28, 11, lin(c, 0, q[0] + 2, 0, q[0] + 30, [0, "#fff6e0", 0.25, "#ecdcb8", 0.7, "#bfa878", 1, "#6f5d3c"]));
        q[1].forEach(function (k, i) { c.fillStyle = k; c.globalAlpha = 0.9; c.fillRect(15 + i * 12, q[0] + 2, 6, 28); }); c.globalAlpha = 1;
        c.fillStyle = "rgba(255,255,255,.45)"; c.fillRect(9, q[0] + 6, 46, 3);
      });
    },
    "o": function (c) { // латунная гайка
      var h = [], k = [], i; for (i = 0; i < 6; i++) { var a = i * Math.PI / 3 + 0.26; h.push(32 + Math.cos(a) * 30, 32 + Math.sin(a) * 30); k.push(32 + Math.cos(a) * 25, 32 + Math.sin(a) * 25); }
      poly(c, h, lin(c, 10, 4, 52, 60, [0, "#ffe9ae", 0.45, "#b9822c", 1, "#4d300b"])); poly(c, k, lin(c, 14, 8, 50, 58, [0, "#f7cf73", 0.5, "#d29a3b", 1, "#8a5a18"]));
      disc(c, 32, 32, 20, lin(c, 16, 14, 48, 50, [0, "#fff3cc", 0.4, "#e2ae4d", 1, "#8f5e1b"])); disc(c, 32, 32, 14, "#5b390e"); disc(c, 32, 32, 13, lin(c, 22, 20, 42, 46, [0, "#120b04", 1, "#3a2914"]));
      [11.5, 9].forEach(function (r) { c.strokeStyle = "rgba(226,174,77,.45)"; c.lineWidth = 1.2; c.beginPath(); c.arc(32, 32, r, 0.3, 2.9); c.stroke(); });
      c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 2.5; c.lineCap = "round"; c.beginPath(); c.arc(32, 32, 22, 3.5, 4.5); c.stroke();
    },
    "*": function (c, v) { // кварц
      disc(c, 32, 32, 31, rad(c, 32, 32, 31, [0, "rgba(255,90,240,.5)", 1, "rgba(255,90,240,0)"]));
      poly(c, [32, 3, 49, 20, 45, 47, 32, 61, 19, 47, 15, 20], "#8a1c93"); poly(c, [32, 3, 24, 22, 15, 20], "#ffc4fb"); poly(c, [32, 3, 40, 22, 24, 22], "#fff0fe"); poly(c, [32, 3, 49, 20, 40, 22], "#f47dea");
      poly(c, [15, 20, 24, 22, 26, 46, 19, 47], lin(c, 15, 20, 26, 47, [0, "#ff9ff6", 1, "#c332c4"])); poly(c, [24, 22, 40, 22, 38, 46, 26, 46], lin(c, 24, 22, 38, 46, [0, "#ff7bf2", 0.5, "#e04fdc", 1, "#a526ad"]));
      poly(c, [40, 22, 49, 20, 45, 47, 38, 46], lin(c, 40, 20, 46, 47, [0, "#c738c8", 1, "#6a1273"])); poly(c, [26, 46, 38, 46, 32, 61], "#7d1787"); poly(c, [19, 47, 26, 46, 32, 61], "#d14fd2");
      line(c, [27, 25, 28, 41], "rgba(255,255,255,.75)", 2.2);
      if (v) { disc(c, 43, 14, 13, rad(c, 43, 14, 13, [0, "rgba(255,255,255,.9)", 1, "rgba(255,255,255,0)"])); poly(c, [43, 0, 45, 12, 57, 14, 45, 16, 43, 28, 41, 16, 29, 14, 41, 12], "#fff"); }
    },
    "k": function (c, v) { // модуль: v — включён в гнездо
      c.fillStyle = "rgba(0,0,0,.4)"; c.fillRect(6, 9, 56, 55);
      for (var i = 0; i < 5; i++) { var p = 11 + i * 9; box(c, p, 1, 6, 62, 1.5, lin(c, 0, 0, 0, 64, [0, "#fff0bd", 0.12, "#c8923a", 0.88, "#a8752a", 1, "#5e3e12"])); box(c, 1, p, 62, 6, 1.5, lin(c, 0, 0, 64, 0, [0, "#fff0bd", 0.12, "#c8923a", 0.88, "#a8752a", 1, "#5e3e12"])); }
      box(c, 6, 6, 52, 52, 6, lin(c, 6, 6, 58, 58, [0, "#6b7486", 0.12, "#3a4150", 0.6, "#232833", 1, "#0d1016"])); box(c, 10, 10, 44, 44, 4, lin(c, 10, 10, 54, 54, [0, "#444c5c", 0.5, "#2a303c", 1, "#191d26"]));
      c.fillStyle = "rgba(255,255,255,.1)"; poly(c, [10, 10, 40, 10, 10, 40], "rgba(255,255,255,.07)");
      box(c, 15, 28, 34, 20, 3, v ? "#0f3a22" : "#d8dde6"); c.fillStyle = v ? "#7dffb0" : "#2a303c"; c.font = "bold 15px monospace"; c.textAlign = "center"; c.fillText("286", 32, 43);
      if (v) { c.strokeStyle = "rgba(110,255,170,.8)"; c.lineWidth = 2.5; c.beginPath(); c.roundRect(7, 7, 50, 50, 5); c.stroke(); }
      lampAt(c, 20, 19, 4.5, v ? "#4dff8e" : "#ff5a4a"); disc(c, 46, 18, 3, "#11141b");
    },
    "S": function (c, n) { // гнездо для модуля
      var k = LAMP[n]; box(c, 5, 5, 54, 54, 7, "#050a16"); c.strokeStyle = k; c.lineWidth = 3; c.shadowColor = k; c.shadowBlur = 8; c.beginPath(); c.roundRect(5, 5, 54, 54, 7); c.stroke(); c.shadowBlur = 0;
      for (var i = 0; i < 5; i++) { var p = 11 + i * 9; [[p, 8, 6, 5], [p, 51, 6, 5], [8, p, 5, 6], [51, p, 5, 6]].forEach(function (q) { box(c, q[0], q[1], q[2], q[3], 1, "#c8923a"); }); }
      box(c, 18, 18, 28, 28, 4, "#0b1730"); dots(c, n, 32, 32, 3.2, k);
    },
    "L": function (c, n) { // замок
      var k = LAMP[n]; c.fillStyle = "#0a0e18"; c.fillRect(0, 0, 64, 64);
      c.fillStyle = lin(c, 0, 0, 0, 10, [0, "#dfe8f2", 1, "#55616f"]); c.fillRect(0, 0, 64, 9); c.fillStyle = lin(c, 0, 55, 0, 64, [0, "#8a97a8", 1, "#1d232e"]); c.fillRect(0, 55, 64, 9);
      [12, 27, 42].forEach(function (x) { c.shadowColor = k; c.shadowBlur = 10; box(c, x, 9, 9, 46, 3, lin(c, x, 0, x + 9, 0, [0, k, 0.5, "#ffffff", 1, k])); c.shadowBlur = 0; });
      box(c, 11, 21, 42, 22, 5, lin(c, 0, 21, 0, 43, [0, "#8793a4", 0.5, "#414c5a", 1, "#1b212b"])); dots(c, n, 32, 32, 4, k);
    },
    "d": function (c) { can(c, "#2f62d6", "#9cc0ff", "#132a68"); },
    "b": function (c, v) { box(c, 3, 46, 58, 15, 4, lin(c, 0, 46, 0, 61, [0, "#ffdf9b", 0.5, "#b8792f", 1, "#5e3a10"])); if (v) disc(c, 32, 32, 32, rad(c, 32, 32, 32, [0, "rgba(255,220,90,.95)", 1, "rgba(255,120,30,0)"])); can(c, v ? "#ff7a3a" : "#c4262f", v ? "#ffe6a0" : "#ff8d85", v ? "#a33a10" : "#560c12", 1); },
    "T": function (c, v) { // терминал
      shade(c, 59, 27); box(c, 12, 51, 40, 9, 3, lin(c, 0, 51, 0, 60, [0, "#d9cfb0", 1, "#83785a"])); box(c, 25, 46, 14, 7, 1, "#8d8262");
      box(c, 4, 3, 56, 45, 6, lin(c, 4, 3, 60, 48, [0, "#fbf4dc", 0.5, "#d8cca6", 1, "#93875f"])); box(c, 9, 8, 46, 33, 6, "#3b3524");
      box(c, 11, 10, 42, 29, 5, rad(c, 32, 24, 28, v === 2 ? [0, "#1c5a33", 1, "#04140a"] : [0, "#4a2f05", 1, "#120a01"])); var k = v === 2 ? "#7dffb0" : "#ffb52e"; c.shadowColor = k; c.shadowBlur = 5;
      if (v === 2) { line(c, [22, 25, 29, 32, 43, 17], k, 4); } else { c.fillStyle = k; c.font = "bold 13px monospace"; c.textAlign = "left"; c.fillText("C:\\>", 14, 24); if (v) c.fillRect(15, 29, 9, 4); }
      c.shadowBlur = 0; poly(c, [13, 12, 34, 12, 20, 37, 13, 37], "rgba(255,255,255,.09)"); disc(c, 52, 44.5, 1.8, v === 2 ? "#4dff8e" : "#ff8a3a");
    },
    "X": function (c, v) { // выход
      c.fillStyle = lin(c, 0, 0, 64, 64, [0, "#b9c5d4", 0.5, "#5d6a7a", 1, "#222a35"]); c.fillRect(0, 0, 64, 64); [[6, 6], [58, 6], [6, 58], [58, 58]].forEach(function (p) { disc(c, p[0], p[1], 2.6, "#1b212b"); disc(c, p[0] - 0.6, p[1] - 0.6, 1.4, "#dfe8f2"); });
      box(c, 10, 9, 44, 55, [20, 20, 0, 0], "#090d15");
      if (v) { box(c, 13, 12, 38, 52, [18, 18, 0, 0], rad(c, 32, 40, 36, [0, "#eafff2", 0.35, "#5dffa0", 1, "#0a5a30"])); poly(c, [20, 35, 32, 35, 32, 26, 47, 41, 32, 56, 32, 47, 20, 47], "#07381e"); lampAt(c, 32, 5, 3, "#4dff8e"); }
      else { box(c, 13, 12, 38, 52, [18, 18, 0, 0], lin(c, 13, 0, 51, 0, [0, "#2d3643", 0.48, "#56636f", 0.5, "#0a0e15", 0.52, "#56636f", 1, "#1d2530"])); [26, 38, 50].forEach(function (y) { c.fillStyle = "rgba(0,0,0,.4)"; c.fillRect(13, y, 38, 2); }); lampAt(c, 32, 5, 3, "#ff4a3a"); }
    },
    "g": function (c, d) { // диод: d — куда пускает
      c.translate(32, 32); c.rotate((d - 2) * Math.PI / 2); c.translate(-32, -32); c.fillStyle = "rgba(6,10,20,.72)"; c.fillRect(0, 0, 64, 64);
      [0, 54].forEach(function (y) { c.fillStyle = lin(c, 0, y, 0, y + 10, [0, "#ffe9ae", 0.4, "#c8923a", 1, "#5e3e12"]); c.fillRect(0, y, 64, 10); });
      c.shadowColor = "#ff8a2a"; c.shadowBlur = 8; [8, 26, 44].forEach(function (x, i) { c.globalAlpha = 0.5 + i * 0.25; line(c, [x, 19, x + 12, 32, x, 45], "#ffb05a", 5.5); }); c.globalAlpha = 1; c.shadowBlur = 0;
    },
    "M": function (c, v) { // моль
      var s = [1, 0.72, 0.4, 0.72][v]; shade(c, 58, 16);
      [-1, 1].forEach(function (k) { c.save(); c.translate(32, 32); c.scale(k * s, 1);
        c.fillStyle = rad(c, 4, -4, 32, [0, "#fff3d6", 0.6, "#cbb487", 1, "#7f6840"]); c.beginPath(); c.moveTo(2, -4); c.bezierCurveTo(10, -30, 32, -28, 30, -10); c.bezierCurveTo(28, 2, 14, 4, 2, 4); c.fill();
        c.fillStyle = rad(c, 4, 6, 26, [0, "#f4e2b8", 1, "#94794c"]); c.beginPath(); c.moveTo(2, 2); c.bezierCurveTo(16, 2, 28, 12, 20, 24); c.bezierCurveTo(12, 28, 4, 16, 2, 6); c.fill();
        disc(c, 19, -12, 5, "#5d4322"); disc(c, 19, -12, 2.4, "#ff9a3a"); disc(c, 14, 14, 3, "#6d5230"); c.restore(); });
      disc(c, 32, 35, 6.5, lin(c, 26, 0, 38, 0, [0, "#4a3820", 0.5, "#a88a5a", 1, "#3a2a16"]), 17); [28, 35, 42].forEach(function (y) { line(c, [27, y, 37, y], "rgba(40,26,10,.5)", 2); });
      disc(c, 32, 20, 7, "#8a6d42"); line(c, [29, 15, 24, 5], "#d8c294", 2); line(c, [35, 15, 40, 5], "#d8c294", 2); disc(c, 28.5, 19, 3, "#ff4a3a"); disc(c, 35.5, 19, 3, "#ff4a3a"); disc(c, 27.8, 18, 1, "#fff"); disc(c, 34.8, 18, 1, "#fff");
    },
    "B": function (c, v) { // жук-микросхема
      var k = [3, 0, -3, 0][v]; shade(c, 57, 20); [18, 32, 46].forEach(function (y, i) { var m = i % 2 ? k : -k; line(c, [18, y, 9, y - 3 + m, 3, y + 5 + m], "#dfe5ee", 3.5); line(c, [46, y, 55, y - 3 - m, 61, y + 5 - m], "#dfe5ee", 3.5); });
      box(c, 14, 8, 36, 49, 10, lin(c, 14, 8, 50, 57, [0, "#78849a", 0.15, "#3a4251", 1, "#0c0f15"])); line(c, [32, 22, 32, 55], "#0a0c12", 2);
      disc(c, 32, 38, 15, rad(c, 32, 38, 15, [0, "rgba(255,110,245,.8)", 1, "rgba(255,110,245,0)"])); poly(c, [32, 25, 41, 34, 32, 52, 23, 34], "#e04fdc"); poly(c, [32, 25, 23, 34, 32, 52], "#ffb0f8");
      [25, 39].forEach(function (x) { disc(c, x, 15, 5, "#fff"); disc(c, x, 16, 2.5, "#1a0a20"); });
    },
    "W": function (c, v) { // ток
      var r = dice(v * 77 + 3), i, j; disc(c, 32, 32, 32, rad(c, 32, 32, 32, [0, "rgba(80,220,255,.75)", 0.45, "rgba(30,130,255,.35)", 1, "rgba(30,130,255,0)"])); c.shadowColor = "#35e0ff"; c.shadowBlur = 7;
      for (i = 0; i < 6; i++) { var a = i * 1.047 + r(), p = [32, 32]; for (j = 1; j < 5; j++) p.push(32 + Math.cos(a) * j * 6.6 + r() * 8 - 4, 32 + Math.sin(a) * j * 6.6 + r() * 8 - 4); line(c, p, i % 2 ? "#8df0ff" : "#e6fdff", 2.6 - i * 0.2); }
      c.shadowBlur = 0; disc(c, 32, 32, 10, rad(c, 32, 32, 10, [0, "#ffffff", 0.6, "#c8f8ff", 1, "rgba(90,220,255,.3)"]));
    },
    "!": function (c, v) { bang(c, v, "255,", ["255,245,200", "255,170,50", "190,50,20"]); },
    "%": function (c, v) { bang(c, v, "255,", ["255,235,255", "255,110,245", "120,25,140"]); },
    "G": function (c) { c.fillStyle = rad(c, 32, 32, 32, [0, "rgba(255,205,110,.34)", 0.5, "rgba(255,180,80,.12)", 1, "rgba(255,180,80,0)"]); c.fillRect(0, 0, 64, 64); },
    "@": function (c, v) { // Искра; v — куда смотрит, десятки — шаг
      var d = v % 10, s = (v / 10) | 0, x = d === 2 ? 1 : d === 4 ? -1 : 0, y = d === 1 ? -1 : d === 3 ? 1 : 0, k = [0, 3, 0, -3][s], h = s % 2 ? -1.5 : 0;
      shade(c, 59, 19); box(c, 17 + x * k, 51 - Math.max(0, k), 12, 9, 4, "#6b3410"); box(c, 35 - x * k, 51 + Math.min(0, k), 12, 9, 4, "#6b3410"); c.translate(0, h);
      disc(c, 32, 35, 22.5, rad(c, 32, 35, 23, [0, "#fff3a8", 0.35, "#ffcb3a", 0.8, "#f08c14", 1, "#a8500a"], 25, 26));
      disc(c, 9 + (x < 0 ? -2 : 0), 39 - k, 5, rad(c, 9, 38, 5, [0, "#ffd75a", 1, "#c96d0c"])); disc(c, 55 + (x > 0 ? 2 : 0), 39 + k, 5, rad(c, 55, 38, 5, [0, "#ffd75a", 1, "#c96d0c"]));
      if (y >= 0) c.fillStyle = "#7a3208", c.beginPath(), c.ellipse(32 + x * 7, 46 + y, 6, 3.4, 0, 0, Math.PI), c.fill();
      [23.5, 40.5].forEach(function (e) { disc(c, e + x * 5, 35 + y * 4, 7, "#fff", 8); disc(c, e + x * 8, 36 + y * 7, 3.8, "#2a1608"); disc(c, e + x * 8 - 1.3, 34.4 + y * 7, 1.4, "#fff"); });
      c.fillStyle = lin(c, 12, 6, 52, 28, [0, "#9fd0ff", 0.35, "#3a83e0", 1, "#123a7c"]); c.beginPath(); c.arc(32, 27, 21.5, Math.PI, 0); c.fill(); box(c, 7, 24, 50, 6, 3, lin(c, 0, 24, 0, 30, [0, "#7ab4f5", 1, "#17468e"]));
      line(c, [20, 15, 26, 10.5], "rgba(255,255,255,.75)", 3); box(c, 24, 8, 16, 14, 5, "#2b3442"); disc(c, 32 + x * 2, 15, 5.4, "#fffbe0"); disc(c, 32 + x * 2, 15, 11, rad(c, 32 + x * 2, 15, 11, [0, "rgba(255,250,200,.8)", 1, "rgba(255,240,150,0)"]));
    }
  };
  function bang(c, v, _, k) {
    var r = dice(v * 31 + 9), R = 24 + v * 4, a = [1, 0.85, 0.5][v], i; disc(c, 32, 32, 32, rad(c, 32, 32, 32, [0, "rgba(" + k[Math.min(2, v)] + "," + a + ")", 0.5, "rgba(" + k[Math.min(2, v + 1)] + "," + a * 0.8 + ")", 1, "rgba(" + k[2] + ",0)"]));
    for (i = 0; i < 12; i++) { var q = r() * 6.3, m = r() * R; disc(c, 32 + Math.cos(q) * m, 32 + Math.sin(q) * m, 1.5 + r() * 3, "rgba(" + k[v && i % 2 ? 1 : 0] + "," + a + ")"); }
  }
  function sprite(k, v) {
    var id = k + v, e = CACHE[id];
    if (!e) { e = CACHE[id] = document.createElement("canvas"); e.width = e.height = k === "G" ? size * 2 : size; var c = e.getContext("2d"); c.scale(e.width / N, e.width / N); PIC[k](c, v); }
    return e;
  }
  function gate(c) { return c === "^" ? 1 : c === ">" ? 2 : c === "v" ? 3 : c === "<" ? 4 : 0; }
  function lock(c) { return c === "7" ? 1 : c === "8" ? 2 : c === "9" ? 3 : 0; }

  // Что неподвижно в клетке i: пол и то, что на нём. Слой перерисовывает клетку, только когда этот код меняется.
  function still(L, i, beat) {
    var g = L.g, w = L.w, k = g[i], x = i % w, y = (i / w) | 0;
    if (k === "#") return "#:" + ((y && g[i - w] === "#" ? 1 : 0) + (x < w - 1 && g[i + 1] === "#" ? 2 : 0) + (g[i + w] === "#" ? 4 : 0) + (x && g[i - 1] === "#" ? 8 : 0));
    var up = g[i - w], le = g[i - 1], b = "" + ((y % 4 === 1 ? 1 : 0) + (x % 5 === 2 ? 2 : 0) + (up === "#" || up === "." || lock(up) ? 4 : 0) + (le === "#" || le === "." || lock(le) ? 8 : 0)), t = "";
    function dug(j) { return g[j] !== "." && g[j] !== "#"; }
    if (k === ".") t = ".:" + (((dug(i - w) ? 1 : 0) + (dug(i + 1) ? 2 : 0) + (dug(i + w) ? 4 : 0) + (dug(i - 1) ? 8 : 0)) * 4 + (x * 7 + y * 5) % 4);
    else if (k === "+" || k === "d") t = k + ":0";
    else if (k === "X") t = "X:" + (L.left <= 0 ? 1 : 0);
    else if (k === "T") t = "T:" + (L.s[i] ? 2 : (beat >> 2) % 2);
    else if (k === "b") t = "b:" + (L.wave ? beat % 2 : 0);
    else if (lock(k)) t = "L:" + lock(k);
    else if (gate(k)) t = "g:" + gate(k);
    else if ((k === "o" || k === "*" || k === "k") && !L.ox[i] && !L.oy[i] && L.s[i] !== 1) t = k + ":" + (k === "*" ? ((i * 7 + (beat >> 2)) % 23 ? 0 : 1) : k === "k" && L.f && L.f[i] ? 1 : 0);
    return b + "|" + (L.f ? L.f[i] : 0) + "|" + t;
  }
  // u — сторона клетки; cx, cy — левый верхний угол окна в точках; p — доля такта; beat — мигание (8 раз в секунду); ph — быстрый счётчик для крыльев и искр.
  function draw(c, L, p, u, cx, cy, beat, ph) {
    var w = L.w, i, x, y;
    if (size !== u) { size = u; CACHE = {}; own = null; }
    if (own !== L.map) { own = L.map; old = []; seenT = ""; if (!layer) layer = document.createElement("canvas"); layer.width = w * u; layer.height = L.h * u; }
    var stamp = [L.t, L.steps, beat].join();
    if (stamp !== seenT) {
      seenT = stamp; var l = layer.getContext("2d");
      for (i = 0; i < L.g.length; i++) {
        var code = still(L, i, beat);
        if (code === old[i]) continue;
        old[i] = code; x = i % w * u; y = ((i / w) | 0) * u;
        if (code[0] === "#") { l.drawImage(sprite("#", +code.slice(2)), x, y); continue; }
        var q = code.split("|"); l.drawImage(sprite(" ", +q[0]), x, y);
        if (+q[1]) l.drawImage(sprite("S", +q[1]), x, y);
        if (q[2]) l.drawImage(sprite(q[2][0], +q[2].slice(2)), x, y);
      }
    }
    c.drawImage(layer, cx, cy, COLS * u, ROWS * u, 0, 0, COLS * u, ROWS * u);
    function put(i, k, v, q, turn) {
      var a = Math.round((i % w + L.ox[i] * (1 - q)) * u) - cx, b = Math.round((((i / w) | 0) + L.oy[i] * (1 - q)) * u) - cy;
      if (!turn) return c.drawImage(sprite(k, v), a, b);
      c.save(); c.translate(a + u / 2, b + u / 2); c.rotate(turn); c.drawImage(sprite(k, v), -u / 2, -u / 2); c.restore();
    }
    var x0 = Math.max(0, ((cx / u) | 0) - 1), x1 = Math.min(w - 1, ((cx / u) | 0) + COLS + 1), y0 = Math.max(0, ((cy / u) | 0) - 1), y1 = Math.min(L.h - 1, ((cy / u) | 0) + ROWS + 1);
    for (y = y0; y <= y1; y++) for (x = x0; x <= x1; x++) {
      i = y * w + x; var k = L.g[i], e = L.eat[i], sx = x * u - cx, sy = y * u - cy;
      if (e && e !== "@" && p < 1) { c.globalAlpha = 1 - p; var z = e === "*" ? u * (1 + p * 0.5) : u; c.drawImage(sprite(e, e === "." ? 60 : 0), sx + (u - z) / 2, sy + (u - z) / 2, z, z); c.globalAlpha = 1; }
      if (L.wave) { var far = Math.abs(x - L.wave.i % w) + Math.abs(y - ((L.wave.i / w) | 0)) - L.wave.r; if (far <= 0 && far > -3 && k !== "#") { c.globalAlpha = 1 + far * 0.35; c.drawImage(sprite("W", (ph + i) % 4), sx + u * 0.2, sy + u * 0.2, u * 0.6, u * 0.6); c.globalAlpha = 1; } }
      if (k === "o" || k === "*" || k === "k") {
        if (L.s[i] === 1 && !L.ox[i] && !L.oy[i]) put(i, k, 0, 1, Math.sin(p * 12.6) * 0.09);
        else if (L.ox[i] || L.oy[i]) put(i, k, k === "k" && L.f[i] && p > 0.8 ? 1 : 0, p, k === "o" ? -L.ox[i] * (p - 1) * -1.047 : 0);
      } else if (k === "M" || k === "B") put(i, k, (k === "M" ? ph : ph >> 1) % 4, (L.t % 2 + p) / 2);
      else if (k === "W") put(i, k, ph % 4, p);
      else if (k === "!" || k === "%") { var f = Math.max(0, Math.min(2, 3 - L.s[i])), r = u * (1.15 + (f + p) * 0.18); c.drawImage(sprite(k, f), sx + (u - r) / 2, sy + (u - r) / 2, r, r); }
      if (k === "D" || L.fuse && L.fuse.i === i) { c.drawImage(sprite("d", 0), sx, sy); if (ph % 2) c.drawImage(sprite("W", ph % 4), sx + u * 0.2, sy - u * 0.2, u * 0.6, u * 0.6); }
    }
    i = L.hero;
    if (L.g[i] === "@") {
      var hx = Math.round((i % w + L.ox[i] * (1 - p)) * u) - cx, hy = Math.round((((i / w) | 0) + L.oy[i] * (1 - p)) * u) - cy;
      c.drawImage(sprite("G", 0), hx - u * 1.5, hy - u * 1.5, u * 4, u * 4);
      put(i, "@", L.look + (L.ox[i] || L.oy[i] ? ((L.steps % 2 * 2 + (p < 0.5 ? 1 : 0)) % 4) * 10 : 0), p);
      if (Math.abs(L.ox[i]) + Math.abs(L.oy[i]) === 2) { var j = i + L.ox[i] / 2 + L.oy[i] / 2 * w; c.drawImage(sprite("g", gate(L.g[j])), j % w * u - cx, ((j / w) | 0) * u - cy); }
    }
  }
  window.BW286 = { LEVELS: LEVELS, draw: draw };
})();
