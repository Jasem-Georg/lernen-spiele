/* Страница результатов поиска (?q=…): главная интеграционного курса, главная английского и /karte.html. Блоки #su-count и #hits. */
(function () {
  var box = document.getElementById("hits");
  var count = document.getElementById("su-count");
  function esc(s) {
    return String(s || "").replace(/[&<>]/g, function (c) {
      return c === "&" ? "&amp;" : c === "<" ? "&lt;" : "&gt;";
    });
  }
  function fold(s) {
    return String(s || "").toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ş/g, "s").replace(/ç/g, "c").replace(/\u0307/g, "");
  }
  function words(s) {
    return fold(s).split(/[^a-z0-9\u0400-\u04ff\u0600-\u06ff\u0750-\u077f]+/).filter(function (w) { return w.length >= 2; });
  }
  function flex(token) {
    return token.replace(/ss/g, "(?:ss|ß)").replace(/a/g, "[aä]").replace(/o/g, "[oö]").replace(/u/g, "[uü]");
  }
  function mark(s, raw) {
    var html = esc(s);
    words(raw).forEach(function (token) {
      var re = new RegExp(flex(token), "gi");
      html = html.replace(re, function (m) { return "<mark>" + m + "</mark>"; });
    });
    return html;
  }
  // Общая страница результатов (/karte.html): раздел приходит в адресе, ?s=/lernen/.
  var scope = new URLSearchParams(location.search).get("s") || "";
  function draw(raw) {
    if (scope && !(window.STRUKTUR && STRUKTUR.section(scope))) scope = "";
    raw = String(raw || "").trim();
    if (!raw) {
      box.innerHTML = "";
      count.textContent = "";
      return;
    }
    var hits = (window.SUCHE && SUCHE.search(raw, scope)) || [];
    var own = hits.filter(function (hit) { return !hit.far; });
    var far = hits.filter(function (hit) { return hit.far; });
    count.textContent = own.length ? tr("su.n", { n: own.length }) : tr("su.empty") + " ";
    if (!own.length) {
      var ask = document.createElement("a");
      ask.href = feedbackHref(raw);
      ask.textContent = tr("fb.ask");
      count.appendChild(ask);
    }
    function card(hit) {
      var kicker = hit.via === "graph" ? tr("su.near") + " · " + hit.page : hit.page;
      var text = hit.snippet ? "<span class=\"text\">" + mark(hit.snippet, raw) + "</span>" : "";
      var quiet = hit.via === "graph" ? " quiet" : "";
      return "<a class=\"card learn " + (hit.far ? "far" : "fit-" + (hit.grade || 4)) + quiet + "\" href=\"" + esc(window.hitHref ? hitHref(hit, raw) : hit.href) + "\"><span class=\"kicker\">" + esc(kicker) + "</span><span class=\"title\">" + mark(hit.title, raw) + "</span>" + text + "</a>";
    }
    // Выбран класс или уровень: сначала он, под чертой остальное из раздела.
    var step = own.filter(function (hit) { return hit.step; }), rest = own.filter(function (hit) { return !hit.step; });
    var html = step.map(card).join("") + (step.length && rest.length ? "<p class=\"far-lab\">" + esc(tr(hits.restKey)) + "</p>" : "") + rest.map(card).join("");
    if (far.length) html += "<p class=\"far-lab\">" + esc(tr("su.far")) + "</p>" + far.map(card).join("");
    else if (!own.length && hits.rest) html += "<p class=\"far-lab\"><a href=\"" + esc(SUCHE.home("/", raw)) + "\">" + esc(tr("su.far.n", { n: hits.rest })) + "</a></p>";
    box.innerHTML = html;
  }
  function start() {
    var params = new URLSearchParams(location.search);
    var raw = params.get("q") || "";
    if (!raw.trim()) return;
    // Данные поиска грузит верхняя строка (i18n.js); ждём, пока она появится.
    (function wait() {
      if (window.loadSearch) window.loadSearch().then(function () { draw(raw); });
      else setTimeout(wait, 40);
    })();
    document.addEventListener("stufe", function () { draw(raw); });
    document.addEventListener("change", function (event) {
      if (event.target.getAttribute && event.target.getAttribute("data-opt")) setTimeout(function () { draw(raw); }, 0);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
