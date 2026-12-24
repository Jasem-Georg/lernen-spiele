/* Упражнения «Практики»: ответ пишет ученик, проверка по образцам,
   при несовпадении можно спросить ИИ (js/ki.js, свой ключ пользователя).
   Разметка: li.px-item data-word="deshalb" data-a="образец|образец" > p.px-q */
(function () {
  "use strict";

  var V2 = /^(deshalb|darum|deswegen)$/;
  var SUBJ = "(ich|du|er|sie|es|wir|ihr|man|der|die|das|mein\\w*|dein\\w*|sein\\w*|unser\\w*|euer\\w*|ihr\\w*)";

  function t(key) { return typeof window.tr === "function" ? window.tr(key) : key; }
  function norm(text) {
    return String(text || "")
      .replace(/[„“”«»"]/g, "")
      .replace(/…/g, "...")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.!?]+$/, "")
      .replace(/\s*[.;]\s+/g, ", ")
      .replace(/\s*,\s*/g, ", ")
      .replace(/\bso dass\b/gi, "sodass")
      .toLowerCase();
  }
  function el(tag, cls, key) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (key) {
      node.textContent = t(key);
      node.setAttribute("data-i18n", key);
    }
    return node;
  }

  // Подсказка по типичной ошибке, если ответ не совпал с образцом.
  function hint(item, answer) {
    var word = item.getAttribute("data-word");
    var low = norm(answer);
    var key = word === "so … dass" ? "dass" : word;
    if (low.indexOf(key) < 0) return "px.h.word";
    if (V2.test(word) && new RegExp("\\b" + word + "\\s+" + SUBJ + "\\b").test(low)) return "px.h.v2";
    if (word === "so … dass") {
      var adj = (item.getAttribute("data-adj") || "").toLowerCase();
      if (adj && low.indexOf("so " + adj) < 0) return "px.h.so";
    }
    if (word === "sodass" || word === "so … dass") {
      var model = norm(item.getAttribute("data-a").split("|")[0]).split(" ");
      var mine = low.split(" ");
      if (model[model.length - 1] !== mine[mine.length - 1]) return "px.h.end";
    }
    return "px.h.diff";
  }

  function mount(item, index, total, onSolved) {
    var models = item.getAttribute("data-a").split("|");
    var q = item.querySelector(".px-q");
    var num = document.createElement("span");
    num.className = "px-num";
    num.textContent = (index + 1) + ".";
    item.insertBefore(num, item.firstChild);

    var input = document.createElement("input");
    input.type = "text";
    input.className = "px-in";
    input.lang = "de";
    input.dir = "ltr";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("autocapitalize", "sentences");
    input.setAttribute("aria-label", t("px.in") + " " + (index + 1));
    var row = el("div", "px-row");
    var check = el("button", "px-btn px-check", "px.check");
    var show = el("button", "px-btn", "px.show");
    var ai = el("button", "px-btn px-ai", "ki.check");
    check.type = show.type = ai.type = "button";
    ai.hidden = true;
    row.appendChild(check);
    row.appendChild(show);
    row.appendChild(ai);
    var say = el("p", "px-say");
    say.setAttribute("aria-live", "polite");
    var box = document.createElement("div");
    box.className = "ki-res";
    box.hidden = true;
    var answer = document.createElement("p");
    answer.className = "px-ans";
    answer.lang = "de";
    answer.dir = "ltr";
    answer.hidden = true;
    answer.textContent = models[0];
    q.after(input);
    input.after(row);
    row.after(say);
    say.after(answer);
    answer.after(box);

    var solved = false;
    function done() {
      if (solved) return;
      solved = true;
      item.classList.add("ok");
      onSolved();
    }
    function verdict(key, good) {
      say.textContent = t(key);
      say.setAttribute("data-i18n", key);
      say.className = "px-say " + (good ? "good" : "bad");
    }
    function test() {
      var text = input.value.trim();
      if (!text) { input.focus(); return; }
      box.hidden = true;
      var mine = norm(text);
      var hit = models.some(function (m) { return norm(m) === mine; });
      if (hit) {
        verdict("px.right", true);
        ai.hidden = true;
        done();
        return;
      }
      item.classList.remove("ok");
      verdict(hint(item, text), false);
      ai.hidden = false;
    }
    check.addEventListener("click", test);
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") { event.preventDefault(); test(); }
    });
    show.addEventListener("click", function () {
      answer.hidden = !answer.hidden;
      show.setAttribute("aria-expanded", answer.hidden ? "false" : "true");
    });
    show.setAttribute("aria-expanded", "false");
    ai.addEventListener("click", function () {
      var text = input.value.trim();
      if (!text) { input.focus(); return; }
      function go() {
        var word = item.getAttribute("data-word");
        var adj = item.getAttribute("data-adj");
        var task = "Combine the two German sentences into one using \"" + word + "\"" +
          (adj ? " (put \"so\" before \"" + adj + "\")" : "") + ": " + q.textContent.trim();
        KI.run(ai, box, function () {
          return KI.checkAnswer({ task: task, models: models, answer: text }).then(function (res) {
            if (res.ok) done();
            return res;
          });
        });
      }
      if (window.KI) go();
      else {
        var tag = document.createElement("script");
        tag.src = "/js/ki.js?v=20261224e";
        tag.onload = go;
        document.head.appendChild(tag);
      }
    });
  }

  function init() {
    var items = document.querySelectorAll(".px-item");
    if (!items.length) return;
    var score = document.querySelector(".px-score");
    var count = 0;
    function paint() {
      if (!score) return;
      score.querySelector("b").textContent = count + " / " + items.length;
    }
    Array.prototype.forEach.call(document.querySelectorAll(".px-list"), function (list) {
      Array.prototype.forEach.call(list.querySelectorAll(".px-item"), function (item, i, all) {
        mount(item, i, all.length, function () { count++; paint(); });
      });
    });
    paint();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
