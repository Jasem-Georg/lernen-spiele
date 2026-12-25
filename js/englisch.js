/*
 * «Английский язык»: гимназия Баварии с 5-го класса, дальше к взрослым. Адрес /lernen/englisch/.
 * Здесь список листов (PLAN), программа по классам и движок: листы, задания, тренажёры.
 * Содержание листов — js/englisch-<класс>.js, слова — js/englisch-woerter.js (собирает .github/englisch.js).
 * Программа: LehrplanPLUS Bayern, Gymnasium, Englisch (1. Fremdsprache), раздел Grammatik.
 */
(function () {
  // Какие листы есть, где они лежат и с какого класса идут — js/struktur.js (ENGLISH).
  var BASE = "/lernen/englisch/";
  // Что ещё впереди по программе. Готовый лист отсюда убирается.
  // Классы, которых ещё нет: [номер, [темы]]. Пустой список — блока «Что будет дальше» на странице нет.
  var NEXT = [
    [12, ["Sequence of tenses", "Aspect in all tenses", "Inversion: Never have I seen …", "Infinitive, gerund, participle", "Modal verbs", "Shakespeare and the Elizabethan age"]]];
  var ORDER = ["ru", "uk", "de", "ar", "sy", "ku", "tr", "en"], KEY = "jasem-english", DAYS = [0, 1, 3, 7, 16, 35], SIZE = 10;

  var lang = document.documentElement.lang || "ru", at = Math.max(0, ORDER.indexOf(lang));
  function t(k, o) { return typeof window.tr === "function" ? window.tr(k, o) : k; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]; }); }
  // Перевод примера. Тем, у кого сайт на английском, полезнее немецкий.
  function mean(row) { return row[lang === "en" ? 3 : at + 1]; }
  var tdir = /^(ar|sy|ku)$/.test(lang) ? "rtl" : "ltr", tlang = { en: "de", sy: "ar", ku: "ckb" }[lang] || lang;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  // Объяснение на языке с письмом справа налево: каждый английский кусок отдельно, иначе слова и точки меняются местами.
  // Целое предложение забирает свой знак в конце, у отдельных слов он остаётся в общем тексте.
  function mixed(text) {
    if (tdir !== "rtl") return esc(text);
    var re = /[-’]?[A-Za-z][A-Za-z0-9 ,.!?’'\/+\-–—→…]*/g, out = "", at = 0, m;
    text = String(text).replace(/\u200e/g, "");
    while ((m = re.exec(text))) {
      var run = m[0].replace(/[^A-Za-z0-9’…]+$/, ""), end = /^[.!?]/.exec(m[0].slice(run.length));
      if (end && (end[0] === "." ? /^[A-Z].* / : / /).test(run)) run += end[0];
      out += esc(text.slice(at, m.index)) + "<bdi class=\"en-in" + (/^[^A-Z]/.test(run) && run.length > 30 ? " en-list" : "") + "\" lang=\"en\" dir=\"ltr\">" + esc(run) + "</bdi>";
      at = re.lastIndex = m.index + run.length;
    }
    return (out + esc(text.slice(at))).replace(/\u200f/g, "");
  }
  function say(text) { return "<button type=\"button\" class=\"say\" data-say=\"" + esc(text) + "\" aria-label=\"" + esc(t("zl.listen") + ": " + text) + "\"><span aria-hidden=\"true\">▶</span></button>"; }
  function same(s) { return String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?,]+/g, "").replace(/\s+/g, " ").trim(); }

  var mem = {};
  try { mem = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {} }
  function today() { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }

  // Задание из строки (формат описан в englisch-5.js).
  function parse(row) {
    var m;
    if (row.charAt(0) === "=") { m = row.slice(1).trim(); return { k: "build", a: [m], say: m }; }
    if (row.indexOf(" | ") > 0) {
      m = row.split(" | ");
      var good = "", opts = m[1].split(" / ").map(function (o) { o = o.trim(); if (o.charAt(0) === "*") { o = o.slice(1); good = o; } return o; });
      return { k: "pick", q: m[0], o: opts, a: [good], say: m[0].replace("___", good) };
    }
    m = row.split(" > ");
    var a = m[1].split(";");
    return { k: "type", q: m[0], a: a, say: m[0].replace(/\s*\([^)]*\)/, "").replace("___", a[0]) };
  }

  // Ход занятия: одно задание на экране, ошибка возвращается в конце.
  function run(box, list, done) {
    var n = 0, tasks = list.slice(), bad = [], cur, over;
    box.innerHTML = "<div class=\"en-bar\" aria-hidden=\"true\"><i></i></div><p class=\"en-meta\"></p><div class=\"en-q\"></div><div class=\"en-a\"></div><div class=\"en-res\" aria-live=\"polite\"></div><div class=\"en-foot\"><button type=\"button\" class=\"en-next\" disabled></button></div>";
    var q = box.querySelector(".en-q"), a = box.querySelector(".en-a"), res = box.querySelector(".en-res"), next = box.querySelector(".en-next");
    next.textContent = t("rm.next");
    next.onclick = function () { if (over) { n++; show(); } };
    function end(ok, you) {
      over = true;
      // Второй раз то же задание приходит в конце; больше в этом занятии не повторяем.
      if (!ok && bad.indexOf(cur) < 0) { bad.push(cur); tasks.push(cur); }
      var full = cur.full || cur.say;
      res.innerHTML = "<p class=\"" + (ok ? "en-ok" : "en-no") + "\">" + esc(t(ok ? "tt.right" : "tt.wrong")) + "</p>" +
        "<p class=\"en-line\" lang=\"en\" dir=\"ltr\">" + esc(full) + say(cur.say) + "</p>" + (cur.tip ? "<p class=\"en-tr\" dir=\"" + tdir + "\" lang=\"" + tlang + "\">" + esc(cur.tip) + "</p>" : "");
      Array.prototype.forEach.call(a.querySelectorAll("button,input"), function (b) { b.disabled = true; });
      next.disabled = false; next.focus({ preventScroll: true });
    }
    function show() {
      box.querySelector(".en-bar i").style.width = Math.round(n / tasks.length * 100) + "%";
      if (n >= tasks.length) { finish(); return; }
      cur = tasks[n]; over = false; next.disabled = true; res.innerHTML = ""; a.innerHTML = "";
      box.querySelector(".en-meta").textContent = t("lt.step", { i: n + 1, n: tasks.length }) + " · " + (cur.hint || t("eng." + cur.k));
      q.hidden = !cur.q; q.textContent = cur.q || "";
      q.lang = cur.own ? tlang : "en"; q.dir = cur.own ? tdir : "ltr";
      if (cur.voice) q.insertAdjacentHTML("beforeend", say(cur.voice));
      if (cur.k === "pick") pick(); else if (cur.k === "build") build(); else type();
    }
    function pick() {
      var o = shuffle(cur.o.slice()), my = cur.k2 === "own";
      a.className = "en-a en-opts"; a.dir = my ? tdir : "ltr"; a.lang = my ? tlang : "en";
      o.forEach(function (x) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = x;
        b.onclick = function () {
          if (over) return;
          var ok = x === cur.a[0];
          Array.prototype.forEach.call(a.children, function (c) { if (c.textContent === cur.a[0]) c.classList.add("ok"); });
          if (!ok) b.classList.add("no");
          end(ok);
        };
        a.appendChild(b);
      });
    }
    function type() {
      a.className = "en-a en-type"; a.dir = "ltr"; a.lang = "en";
      a.innerHTML = "<input type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" autocorrect=\"off\" spellcheck=\"false\"><button type=\"button\" class=\"en-check\"></button><button type=\"button\" class=\"en-skip\"></button>";
      var i = a.querySelector("input"); i.setAttribute("aria-label", t("eng.type"));
      function go(skip) {
        if (over || (!skip && !i.value.trim())) return;
        var ok = !skip && cur.a.some(function (x) { return same(x) === same(i.value); });
        i.classList.add(ok ? "ok" : "no"); end(ok);
      }
      a.querySelector(".en-check").textContent = t("kt.check"); a.querySelector(".en-check").onclick = function () { go(false); };
      a.querySelector(".en-skip").textContent = t("kt.skip"); a.querySelector(".en-skip").onclick = function () { go(true); };
      i.onkeydown = function (e) { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); go(false); } };
      if (matchMedia("(pointer:fine)").matches && n) i.focus({ preventScroll: true });
    }
    function build() {
      var goal = cur.a[0].split(" "), w = shuffle(goal.map(function (x, i) { return i; })), got = [], tries = 0;
      while (goal.length > 1 && w.every(function (x, i) { return x === i; }) && tries++ < 9) shuffle(w);
      a.className = "en-a"; a.dir = "ltr"; a.lang = "en";
      a.innerHTML = "<p class=\"en-got\"></p><div class=\"en-words\"></div>";
      var line = a.querySelector(".en-got"), pool = a.querySelector(".en-words");
      function chip(i, to, on) { var b = document.createElement("button"); b.type = "button"; b.textContent = goal[i]; b.onclick = function () { if (!over) on(); }; to.appendChild(b); }
      function draw() {
        line.innerHTML = ""; pool.innerHTML = "";
        got.forEach(function (i, p) { chip(i, line, function () { got.splice(p, 1); draw(); }); });
        w.forEach(function (i) { if (got.indexOf(i) < 0) chip(i, pool, function () { got.push(i); draw(); }); });
        if (got.length === goal.length && !over) {
          var ok = same(got.map(function (i) { return goal[i]; }).join(" ")) === same(cur.a[0]);
          line.classList.add(ok ? "ok" : "no"); end(ok);
        }
      }
      draw();
    }
    function finish() {
      var right = list.length - bad.length;
      box.innerHTML = "<p class=\"en-sum\">" + esc(t("lt.sum", { r: right, n: list.length })) + "</p>";
      done(right, bad, box);
    }
    show();
  }
  function button(box, key, fn, quiet) {
    var b = document.createElement("button"); b.type = "button"; b.className = quiet ? "en-skip" : "en-go"; b.textContent = t(key); b.onclick = fn; box.appendChild(b); return b;
  }

  function table(rows) {
    return "<div class=\"vb-scroll\"><table class=\"vb-table en-t\" dir=\"ltr\" lang=\"en\"><thead><tr>" + rows[0].map(function (c) { return "<th scope=\"col\">" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.slice(1).map(function (r) { return "<tr>" + r.map(function (c, i) { return i ? "<td>" + esc(c) + "</td>" : "<th scope=\"row\">" + esc(c) + "</th>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }
  function text(id) {
    var data = (window.ENGLISCH || {})[id], h = "";
    data.b.forEach(function (b) {
      if (b.p) h += "<p class=\"prose en-p\">" + mixed(b.p[at]) + "</p>";
      if (b.t) h += table(b.t);
      if (b.ex) h += "<h2 id=\"ex\">" + esc(t("eng.ex")) + "</h2><ul class=\"en-ex\">" + b.ex.map(function (r) {
        return "<li><span lang=\"en\" dir=\"ltr\">" + esc(r[0]) + say(r[0]) + "</span><small lang=\"" + tlang + "\" dir=\"" + tdir + "\">" + esc(mean(r)) + "</small></li>";
      }).join("") + "</ul>";
      if (b.err) h += "<h2 id=\"err\">" + esc(t("sz.err")) + "</h2><ul class=\"en-err\" lang=\"en\" dir=\"ltr\">" + b.err.map(function (r) { return "<li><s>" + esc(r[0]) + "</s> <b>" + esc(r[1]) + "</b></li>"; }).join("") + "</ul>";
    });
    return h + "<h2 id=\"quiz\">" + esc(t("eng.quiz")) + "</h2><div class=\"en-card\"></div>";
  }
  function sheet(id, box) {
    var data = (window.ENGLISCH || {})[id];
    if (!data) return;
    box.innerHTML = text(id);
    var card = box.querySelector(".en-card");
    (function start() {
      run(card, data.q.map(parse), function (right, bad, end) {
        mem["q." + id] = Math.max(mem["q." + id] || 0, Math.round(right / data.q.length * 100)); save();
        button(end, "eng.again", start);
      });
    })();
  }

  // Урок: до шести слов на повторение, остальное новые. Память: код -> [ступень, день].
  function lesson(pool) {
    var d = today();
    function due(x) { var m = mem[x.id]; return m && d - m[1] >= DAYS[m[0]]; }
    var old = shuffle(pool.filter(due)).sort(function (a, b) { return mem[a.id][0] - mem[b.id][0]; }).slice(0, 6);
    var out = old.concat(shuffle(pool.filter(function (x) { return !mem[x.id]; })).slice(0, SIZE - old.length));
    if (out.length < SIZE) out = out.concat(shuffle(pool.filter(function (x) { return out.indexOf(x) < 0; })).slice(0, SIZE - out.length));
    return shuffle(out);
  }
  function learn(words, bad) {
    var d = today();
    words.forEach(function (x) {
      var m = mem[x.id];
      if (bad.some(function (b) { return b.id === x.id; })) mem[x.id] = [0, d];
      else if (!m) mem[x.id] = [1, d];
      else if (!m[0] || d - m[1] >= DAYS[m[0]]) mem[x.id] = [Math.min(m[0] + 1, DAYS.length - 1), d];
    });
    save();
  }
  function options(list) { return list.map(function (g) { return "<option value=\"" + g[0] + "\">" + esc(g[1]) + " (" + g[2].length + ")</option>"; }).join(""); }
  // plain — не слова (числа, формы): строка «слов выучено» не нужна.
  function trainer(box, groups, make, extra, plain) {
    box.innerHTML = "<div class=\"en-card\"><div class=\"en-set\"></div></div>" + (extra || "");
    var card = box.querySelector(".en-card"), pickF = "";
    try { pickF = new URLSearchParams(location.search).get("f") || ""; } catch (e) {}
    function setup() {
      // g[3] — тема чужого класса: в списке она есть, в «Все темы» не входит.
      var all = groups.filter(function (g) { return !g[3]; }).reduce(function (s, g) { return s.concat(g[2]); }, []);
      card.innerHTML = "<label class=\"en-set\">" + esc(t("tt.topic")) + " <select></select></label><p class=\"en-tr\"></p>";
      var sel = card.querySelector("select"), info = card.querySelector("p");
      if (groups.length < 2) card.querySelector("label").hidden = true;
      sel.innerHTML = "<option value=\"\">" + esc(t("tt.alltopics")) + "</option>" + options(groups.filter(function (g) { return !g[3]; })) + (groups.some(function (g) { return g[3]; }) ? "<optgroup label=\"" + esc(t("st.rest.g")) + "\">" + options(groups.filter(function (g) { return g[3]; })) + "</optgroup>" : "");
      if (groups.some(function (g) { return g[0] === pickF; })) sel.value = pickF;
      function pool() { var g = groups.filter(function (x) { return x[0] === sel.value; })[0]; return g ? g[2] : all; }
      function count() {
        var p = pool(), k = p.filter(function (x) { return mem[x.id] && mem[x.id][0] >= 4; }).length, w = p.filter(function (x) { return mem[x.id]; }).length - k;
        info.textContent = plain ? "" : t("lt.prog", { n: p.length, k: k, w: w }); pickF = sel.value;
      }
      sel.onchange = count; count();
      button(card, "lt.start", function () { go(lesson(pool()), pool()); });
    }
    function go(words, pool) {
      run(card, words.map(function (x, i) { return make(x, i, pool, groups); }), function (right, bad, end) {
        learn(words, bad);
        if (bad.length) end.insertAdjacentHTML("beforeend", "<p class=\"en-tr\">" + esc(t("lt.bad")) + "</p><ul class=\"en-ex\">" + bad.map(function (b) {
          return "<li><span lang=\"en\" dir=\"ltr\">" + esc(b.full || b.say) + say(b.say) + "</span><small dir=\"" + tdir + "\" lang=\"" + tlang + "\">" + esc(b.tip) + "</small></li>"; }).join("") + "</ul>");
        button(end, "lt.new", function () { go(lesson(pool), pool); });
        button(end, "lt.set", setup, true);
      });
    }
    setup();
  }
  function others(x, pool, all, f) {
    var out = [f(x)];
    shuffle(pool.slice()).concat(shuffle(all.slice())).some(function (y) { if (out.indexOf(f(y)) < 0) out.push(f(y)); return out.length === 4; });
    return out;
  }
  function wordGroups(v) {
    return allWords().map(function (g) {
      return [g[0], t("eng.f." + g[0]), g[1].map(function (r) { return { id: "w." + r[0], en: r[0], my: mean(r), f: g[0] }; }), !!v && g[2] !== v, g[2], g[3]];
    });
  }
  // Список слов: по группам тем, у темы её класс.
  function listOf(part) {
    var head = "";
    return part.map(function (g) {
      var h = g[5] !== head ? "<h3>" + esc(t(head = g[5])) + "</h3>" : "";
      return h + "<details class=\"en-det\" id=\"f-" + g[0] + "\"><summary>" + esc(g[1]) + " · " + g[2].length + " <small class=\"en-lv\">" + esc(STRUKTUR.lvName(g[4])) + "</small></summary><ul class=\"en-ex en-two\">" + g[2].map(function (x) {
        return "<li id=\"w-" + esc(x.en) + "\"><span lang=\"en\" dir=\"ltr\">" + esc(x.en) + say(x.en) + "</span><small dir=\"" + tdir + "\" lang=\"" + tlang + "\">" + esc(x.my) + "</small></li>"; }).join("") + "</ul></details>";
    }).join("");
  }
  function wordTrainer(box) {
    var v = STRUKTUR.focus(BASE), groups = wordGroups(v);
    var other = groups.filter(function (g) { return g[3]; });
    var all = groups.reduce(function (s, g) { return s.concat(g[2]); }, []);
    trainer(box, groups, function (x, i, pool) {
      var near = groups.filter(function (g) { return g[0] === x.f; })[0][2].filter(function (y) { return /^to /.test(y.en) === /^to /.test(x.en); });
      var o = { id: x.id, say: x.en, tip: x.my }, kind = i % 3;
      if (kind === 0) { o.k = "pick"; o.k2 = "own"; o.q = x.en; o.voice = x.en; o.o = others(x, near, all, function (y) { return y.my; }); o.a = [x.my]; o.hint = t("lt.q.choose"); }
      else if (kind === 1) { o.k = "pick"; o.q = x.my; o.own = 1; o.o = others(x, near.filter(function (y) { return y.my !== x.my; }), all, function (y) { return y.en; }); o.a = [x.en]; o.hint = t("eng.how"); }
      else {
        // Другое слово с тем же переводом тоже верно; to у глагола можно не писать.
        o.k = "type"; o.q = x.my; o.own = 1; o.hint = t("eng.write", { l: x.en.replace(/^to /, "").charAt(0) });
        o.a = [x.en].concat(all.filter(function (y) { return y.my === x.my; }).map(function (y) { return y.en; }));
        o.a = o.a.concat(o.a.map(function (s) { return s.replace(/^to /, ""); }));
      }
      return o;
    }, "<h2>" + esc(t("eng.all")) + "</h2>" + listOf(groups.filter(function (g) { return !g[3]; })) + (other.length ? "<details class=\"st-rest\"><summary>" + esc(t("st.rest.g")) + "</summary>" + listOf(other) + "</details>" : ""));
  }
  function verbs(third) {
    return (window.ENGLISCH_VERBEN || []).map(function (r) { return { id: (third ? "p." : "v.") + r[0][0], f: r[0], my: mean([""].concat(r[1])) }; });
  }
  function verbTable(list, third) {
    return "<h2>" + esc(t("eng.table")) + "</h2><p class=\"prose en-p\">" + mixed(t(third ? "eng.v6" : "eng.v3")) + "</p><div class=\"vb-scroll\"><table class=\"vb-table en-t\" dir=\"ltr\"><thead><tr lang=\"en\"><th scope=\"col\">infinitive</th><th scope=\"col\">simple past</th><th scope=\"col\">past participle</th><th scope=\"col\">" + esc(t("lt.to")) + "</th></tr></thead><tbody>" +
      list.map(function (x) { return "<tr id=\"v-" + esc(x.f[0]) + "\"><th scope=\"row\" lang=\"en\">" + esc(x.f[0]) + say(x.f.join(", ").replace(/\//g, ", ")) + "</th><td lang=\"en\">" + esc(x.f[1]) + "</td><td lang=\"en\">" + esc(x.f[2]) + "</td><td dir=\"" + tdir + "\" lang=\"" + tlang + "\">" + esc(x.my) + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }
  // third — 6-й класс: спрашиваем третью форму, память отдельная.
  function verbTrainer(box, third) {
    var list = verbs(third);
    trainer(box, [["v", "", list]], function (x, i) {
      var n = third ? 2 : 1, past = x.f[n].split("/"), base = x.f[0];
      var o = { id: x.id, tip: x.my, say: x.f.map(function (s) { return s.split("/")[0]; }).join(", "), full: x.f.join(" – "), q: third ? base + ", " + x.f[1] + ", ___" : base + " → ___ (simple past)", hint: t(i % 2 ? "eng.type" : "eng.pick") };
      if (i % 2) { o.k = "type"; o.a = past.concat(x.f[n]); }
      else {
        o.k = "pick"; o.a = [x.f[n]]; o.o = [x.f[n]];
        [base + (/e$/.test(base) ? "d" : "ed"), x.f[3 - n], base].concat(shuffle(list.map(function (y) { return y.f[n]; }))).some(function (s) { if (o.o.indexOf(s) < 0) o.o.push(s); return o.o.length === 3; });
      }
      return o;
    }, verbTable(list, third));
  }

  // Главная раздела: что ещё впереди по программе. Разделы и отбор по классу строит struktur.js.
  function hub(box) {
    if (!NEXT.length) { box.innerHTML = ""; return; }
    box.innerHTML = "<h2 id=\"next\">" + esc(t("eng.next")) + "</h2><p class=\"prose en-p\">" + esc(t("eng.next.p")) + "</p>" + NEXT.map(function (c) {
      return "<details class=\"en-det\"><summary>" + esc(t("eng.class", { n: c[0] })) + "</summary><ul class=\"en-plan\" lang=\"en\" dir=\"ltr\">" + c[1].map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>";
    }).join("");
  }
  // Все таблицы грамматики по темам дерева; выбранный класс сверху, остальные свёрнуты ниже.
  function draw(own) {
    var html = "", last = "";
    (function walk(list, head) {
      list.forEach(function (n) {
        var data = n.id && (window.ENGLISCH || {})[n.id], rows = data ? data.b.filter(function (b) { return b.t; }) : [];
        if (rows.length && own(n)) {
          if (head !== last) html += "<h2>" + esc(t(last = head)) + "</h2>";
          html += "<h3><a href=\"" + BASE + n.id + ".html\" lang=\"en\" dir=\"ltr\">" + esc(n.t.slice(3)) + "</a> <small class=\"en-lv\">" + esc(STRUKTUR.lvName(n.lv)) + "</small></h3>" + rows.map(function (b) { return table(b.t); }).join("");
        }
        walk(n.sub || [], n.h && !n.hub ? head : n.t);
      });
    })(STRUKTUR.english, "");
    return html;
  }
  function tables(box) {
    var v = STRUKTUR.focus(BASE);
    if (!v) { box.innerHTML = draw(function () { return true; }); return; }
    box.innerHTML = (draw(function (n) { return n.lv === v; }) || "<p class=\"hint\">" + esc(t("st.none")) + "</p>") + "<details class=\"st-rest\"><summary>" + esc(t("st.rest.g")) + "</summary>" + draw(function (n) { return n.lv !== v; }) + "</details>";
  }
  // Слова всех классов одним списком: [тема, строки, класс].
  function allWords() {
    var by = {};
    ["", "_6", "_7", "_8", "_9", "_10", "_11"].forEach(function (x) { (window["ENGLISCH_WOERTER" + x] || []).forEach(function (g) { by[g[0]] = g[1]; }); });
    return STRUKTUR.fields().map(function (f) { return [f[0], by[f[0]] || [], f[1], f[2]]; });
  }
  function start() {
    var box = document.getElementById("englisch");
    if (!box) return;
    var id = box.getAttribute("data-id");
    if (id === "hub") hub(box);
    else if (id === "tabellen") tables(box);
    else if (id === "words") wordTrainer(box);
    else if ((window.ENGLISCH_SPIEL || {})[id]) ENGLISCH_SPIEL[id](box, { t: t, esc: esc, say: say, mean: mean, table: table, trainer: trainer });
    else if (/^irregular/.test(id)) verbTrainer(box, id === "irregular-6");
    else sheet(id, box);
    // Сменили класс на этой же странице: рисуем заново.
    if (id === "tabellen" || id === "words") document.addEventListener("stufe", function () { if (id === "words") wordTrainer(box); else tables(box); });
    show();
    window.addEventListener("hashchange", show);
  }
  // Поиск ведёт к слову (#w-…) или глаголу (#v-…): раскрыть его тему и показать строку.
  function show() {
    var id = "";
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    var row = /^[wv]-/.test(id) && document.getElementById(id);
    if (!row) return;
    for (var box = row.closest("details"); box; box = box.parentNode.closest("details")) box.open = true;
    Array.prototype.forEach.call(document.querySelectorAll(".en-hit"), function (x) { x.classList.remove("en-hit"); });
    row.classList.add("en-hit");
    setTimeout(function () { row.scrollIntoView({ block: "center" }); }, 350);
  }
  // Содержание страницы строкой, для готового HTML: его видно и без скриптов. Кнопок озвучки там нет.
  window.ENGLISCH_HTML = function (id) {
    var h = (window.ENGLISCH || {})[id] ? text(id) : id === "tabellen" ? draw(function () { return true; }) :
      id === "words" ? "<h2>" + esc(t("eng.all")) + "</h2>" + listOf(wordGroups("")) : /^irregular/.test(id) ? verbTable(verbs(id === "irregular-6"), id === "irregular-6") : "";
    return h.replace(/<button[^>]*class="say"[\s\S]*?<\/button>/g, "").replace(/<h2 id="quiz">[^<]*<\/h2><div class="en-card"><\/div>/, "");
  };
  window.ENGLISCH_PLAN = { next: NEXT };
  if (typeof document === "undefined" || !document.getElementById) return;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
