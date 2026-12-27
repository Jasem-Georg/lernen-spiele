/* Проверка уровней игры «Искра в шахте»: сам проходит каждый уровень настоящими правилами.
   node .github/bergwerk.js             — все уровни обеих шахт
   node .github/bergwerk.js deep 2      — один уровень «Глубокой шахты» (light — обычной)
   node .github/bergwerk.js light 3 all — собрать вообще все кристаллы (только обычная шахта)
   На уровень даётся не больше 50 секунд. */
const B = require("../js/bergwerk.js"), args = process.argv.slice(2), all = args.includes("all"), only = +args.find(a => +a) || 0;
// Записанные прохождения. Уровень сначала проверяется по записи; если правила или карта изменились и запись не подходит, путь ищется заново.
const PROOF = {
  "deep 1": "223222223312212233331444444433344422223331112222223223331111222233311111121111233333333334",
  "deep 2": "22223332402114442333500000441032233443333332222211403232211222215222222233340123414112111444111114133452222222322522222333351111112322122122233511111111143333433443013332221113334452222212144433333222",
  "deep 3": "3222343333343332334222222244444411111533333321111411122124344111122222222222402333240233333444423322222511111141222222112211133343332244433333454444444132222211112244433322113223433122",
  "light 1": "223222332222222111222333343333441144422222233",
  "light 2": "2233433323322323121112222233344412222221121211144144442222222333333333",
  "light 3": "223224344332233334422332222444411122212223221111122222231113333333331144444443322441122222232233",
  "light 4": "33322214333433334121122222222341411114413222222444332222222200411122233333333",
  "light 5": "223223234433343433222231221112223223332222122121242333",
  "light 6": "2233334333231211122212222223334441111441122222222232223332333343322",
  "light 7": "33322122112222444332233444334444333323122222211224444442222111112412221222223222222333333443441444333444142221122222233223",
  "light 8": "222223342111133333222343344444411124422211111222222222222222333434430212334332223",
  "light 9": "22322223222112222233221222232233333334233444441411411334333441144444411114222222332222223333222222",
  "light 10": "223223323333322221434333444443311422223322222444141111141111222220422212221230122223222324444213332444434442232443420134433332222222222233",
};
// Два состояния одинаковы, если одинаково всё, кроме вырытой земли: для поиска пути этого довольно.
// loose — не различать, где сейчас мыши и жуки: быстрее, но не умеет их пережидать.
const key = (L, loose) => L.g.map((c, i) => c === "." || c === " " || loose && (c === "M" || c === "B") ? " " : c + (L.s[i] || "")).join("") + (loose ? "" : L.t % 2) + L.tnt + (L.fuse ? L.fuse.i + "f" + L.fuse.n : "");
const near = (L, c) => { for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if (L.g[L.hero + y * L.w + x] === c) return true; return false; };
// Шаг вперёд — это не только кристалл, но и новый заряд, пробитый кирпич, взорванный жук.
const count = (L, c) => L.g.reduce((n, x) => n + (x === c ? 1 : 0), 0);
const mark = L => [L.left, -L.tnt, count(L, "+"), count(L, "B")];
// До want разных находок: ближайшая не всегда ведёт к победе.
function legs(L, goal, max, order, want, until, loose) {
  const q = [{ L, p: null, d: 0 }], seen = new Set([key(L, loose)]), out = [], at = new Set();
  for (let h = 0, n = 0; h < q.length && Date.now() < until; h++) {
    const here = q[h].L;
    for (const d of order) {
      if (d === 5 && !(here.tnt && !here.fuse && near(here, "+"))) continue;
      const M = B.step(B.copy(here), d);
      if (M.st === "dead" || B.crystals(M) < M.left) continue;
      if (goal(M)) {
        if (at.has(M.hero)) continue;
        at.add(M.hero);
        const way = [d]; for (let e = q[h]; e.p; e = e.p) way.unshift(e.d);
        out.push({ L: M, way }); if (out.length >= want) return out; continue;
      }
      const k = key(M, loose); if (seen.has(k)) continue;
      seen.add(k); q.push({ L: M, p: q[h], d });
      if (++n > max) return out;
    }
    q[h].L = null;
  }
  return out;
}
let bad = 0;
for (const [mode, list] of [["light", B.LEVELS], ["deep", B.DEEP]]) list.forEach((lv, i) => {
  if (args.includes(mode === "light" ? "deep" : "light") || only && only !== i + 1) return;
  lv.m.forEach((r, y) => { if (r.length !== lv.m[0].length) throw new Error(`${mode} ${i + 1}: ряд ${y} длиной ${r.length}, а не ${lv.m[0].length}`); });
  const total = lv.m.join("").split("*").length - 1, use = all ? { need: total, m: lv.m } : lv, until = Date.now() + 50000;
  let done = null, best = 99, tries = 0, stuck = "";
  if (!all && PROOF[mode + " " + (i + 1)]) { done = PROOF[mode + " " + (i + 1)].split("").map(Number); const L = B.make(use); done.forEach(d => B.step(L, d)); if (L.st !== "won") done = null; }
  while (!done && Date.now() < until) {
    let L = B.make(use), way = [], ok = true; const wild = tries++ > 0;
    while (L.left > 0 && ok) {
      const was = mark(L), loose = tries % 3 !== 0, order = [1, 2, 3, 4, 5, 0].map(d => [wild ? Math.random() : d || 9, d]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      const c = legs(L, M => mark(M).some((x, j) => x < was[j]), loose ? 12000 : 25000, order, wild ? 4 : 1, until, loose);
      if (!c.length) { ok = false; break; }
      const r = c[wild && Math.random() < 0.45 ? Math.floor(Math.random() * c.length) : 0]; L = r.L; way = way.concat(r.way);
    }
    if (ok) { const c = legs(L, M => M.st === "won", 40000, [1, 2, 3, 4, 5, 0], 1, until); if (c.length) done = way.concat(c[0].way); }
    if (!done && L.left < best) { best = L.left; stuck = L.g.join("").match(new RegExp(`.{${L.w}}`, "g")).join("\n") + "\nзарядов " + L.tnt; }
  }
  if (done) { const L = B.make(use); done.forEach(d => B.step(L, d)); if (L.st !== "won") done = null; } // ещё раз с начала, по записи
  if (!done) bad++;
  console.log(`${mode} ${i + 1}: кристаллов ${total}, нужно ${use.need} — ` + (done ? `пройден за ${done.length} тактов, попыток ${tries}: ${done.join("")}` : `НЕ ПРОЙДЕН, попыток ${tries}, ближе всего осталось ${best}\n${stuck}`));
});
process.exit(bad ? 1 : 0);
