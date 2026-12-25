// Форма «Обратная связь». Принимает её служба feedback/server.py на сервере сайта.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var form = $("fb"), text = $("fb-text"), go = $("fb-go"), msg = $("fb-msg"), done = $("fb-done");
  // На домашнем сервере своей службы нет, сообщение уходит на публичный сайт.
  var api = (location.hostname === "192.168.1.21" ? "https://jasem.tastevault.online" : "") + "/api/feedback";
  var opened = Date.now();
  var from = new URLSearchParams(location.hash.slice(1));
  // Открытая и предыдущая страница: адрес и название. «@ключ» — надпись сайта, владельцу она уходит по-русски.
  function place(path, name) {
    path = from.get(path) || "";
    if (!/^\/[\w./?=&-]*$/.test(path) || path.length > 200 || path === "/feedback.html") return { p: "", t: "" };
    return { p: path, t: (from.get(name) || "").slice(0, 120) };
  }
  function named(t, ru) { return t[0] === "@" ? (ru ? (window.UI && UI.ru && UI.ru[t.slice(1)]) : tr(t.slice(1))) || "" : t; }
  var page = place("von", "vont"), prev = place("vor", "vort");

  function left() { $("fb-left").textContent = text.value.length + " / 1000"; }
  function say(key) {
    msg.textContent = key ? tr(key) : "";
    if (key) msg.setAttribute("data-i18n", key); else msg.removeAttribute("data-i18n");
  }

  function show(id, x) {
    if (!x.p) return;
    var name = named(x.t);
    $(id + "-name").textContent = name ? name + " · " : "";
    $(id).textContent = x.p;
    $(id).parentNode.hidden = false;
  }
  function places() { show("fb-page", page); show("fb-prev", prev); }
  places();
  document.addEventListener("DOMContentLoaded", places);
  new MutationObserver(places).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (from.get("wort")) text.value = from.get("wort").slice(0, 200);
  left();
  text.addEventListener("input", function () { left(); say(""); });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (go.disabled) return;
    if (text.value.trim().length < 2) {
      say("fb.short");
      text.focus();
      return;
    }
    go.disabled = true;
    say("fb.wait");
    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 20000);
    // Сервер принимает форму за робота, если она заполнена быстрее трёх секунд.
    var rest = Math.max(0, 3200 - (Date.now() - opened));
    new Promise(function (ok) { setTimeout(ok, rest); }).then(function () {
      return fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "omit",
        signal: stop.signal,
        body: JSON.stringify({
          kind: form.elements.kind.value,
          text: text.value.trim(),
          contact: $("fb-contact").value.trim(),
          website: $("fb-website").value,
          page: page.p,
          title: named(page.t, true),
          prev: prev.p,
          ptitle: named(prev.t, true),
          lang: document.documentElement.lang,
          ver: window.SITE_VERSION || "",
          spent: Math.round((Date.now() - opened) / 1000)
        })
      });
    }).then(function (res) {
      if (!res.ok) throw res.status;
      say("");
      form.hidden = true;
      done.hidden = false;
      done.focus();
    }).catch(function (err) {
      say(err === 429 ? "fb.many" : "fb.fail");
    }).then(function () {
      clearTimeout(timer);
      go.disabled = false;
    });
  });

  $("fb-more").addEventListener("click", function () {
    text.value = "";
    left();
    done.hidden = true;
    form.hidden = false;
    text.focus();
  });
})();
