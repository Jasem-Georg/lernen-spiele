/* Проверка игры «Кран»: простой игрок играет много партий по настоящим правилам, после каждого хода смотрим, что поле в порядке.
   node .github/kran.js [партий] */
const K = require("../js/kran.js"), games = +process.argv[2] || 40, all = [];
let seed = 7, bad = 0, chains = 0;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, check = (ok, t) => { if (!ok) { bad++; console.log("ОШИБКА:", t); } };
const cost = S => { let h = 0, holes = 0, rough = 0, last = -1; for (let x = 0; x < K.W; x++) { let y = 0; while (y < K.H && !S.g[y * K.W + x]) y++; const t = K.H - y; for (let z = y; z < K.H; z++) if (!S.g[z * K.W + x]) holes++; h += t * t; if (last >= 0) rough += Math.abs(t - last); last = t; } return h * 0.08 + holes * 5 + rough; };
const tidy = S => { for (let n = 0; ; n++) { check(n < 500, "уборка не кончается"); if (n >= 500) return; if (K.fall(S).length) continue; if (!K.clear(S)) return; } };
for (let n = 0; n < games; n++) {
  const S = K.make(rnd); let moves = 0;
  while (!S.over && moves < 400) {
    let best = null;
    for (let r = 0; r < 4; r++) {
      const T = { ...S, g: S.g.slice(), p: { ...S.p } }; for (let i = 0; i < r; i++) K.turn(T);
      while (K.side(T, -1)); do { const Z = { ...T, g: T.g.slice(), p: { ...T.p } }; Z.p.y = K.floor(Z); K.lock(Z); tidy(Z); const c = cost(Z); if (!best || c < best.c) best = { c, r, x: T.p.x }; } while (K.side(T, 1));
    }
    for (let i = 0; i < best.r; i++) K.turn(S); while (S.p.x > best.x && K.side(S, -1)); while (S.p.x < best.x && K.side(S, 1));
    const was = S.g.filter(Boolean).length + S.p.c.length, r0 = S.rows; while (K.step(S)); K.lock(S); tidy(S); moves++;
    if (S.chain > 1) chains++;
    check(S.g.filter(Boolean).length === was - (S.rows - r0) * K.W, "клетки пропали или прибавились"); check(!K.rows(S).length && !K.fall({ ...S, g: S.g.slice() }).length, "осталось висеть или не убрано"); K.load(S);
  }
  all.push([S.rows, moves, S.score]);
}
all.sort((a, b) => a[0] - b[0]); const m = all[all.length >> 1];
console.log(`партий ${games}, ошибок ${bad}; рядов: меньше всего ${all[0][0]}, середина ${m[0]}, больше всего ${all[games - 1][0]}; ходов в средней партии ${m[1]}, цепочек ${chains}`);
process.exit(bad ? 1 : 0);
