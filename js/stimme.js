/*
 * Чтение немецких слов вслух голосом самого устройства.
 *   <button type="button" class="say" data-say="sechzehn">▶</button>
 *   <li data-say="A">…<button class="say">▶</button></li> — звучит вся карточка
 *   <button class="say" data-say-all=".ab-grid [data-say]">▶</button> — всё подряд, второе нажатие останавливает
 *   <p class="hint say-none" data-i18n="say.none"></p> — видно, только если немецкого голоса нет
 *   STIMME.say("sechzehn"), STIMME.ready(fn)
 * Другой язык: window.STIMME_LANG = "en" до этого файла (раздел «Английский»).
 * Нет немецкого голоса — кнопок не видно (у html нет класса has-voice, есть no-voice).
 */
(function () {
  var synth = window.speechSynthesis;
  // Язык чтения и предпочтительный вариант: немецкий из Германии, английский британский.
  var LANG = window.STIMME_LANG || "de", BEST = LANG === "en" ? "en-GB" : "de-DE";
  var root = document.documentElement;
  var voice = null;
  var loose = false;
  var wait = [];
  var run = 0;
  var all = null;
  var style = document.createElement("style");
  style.textContent = "html:not(.has-voice) .say,html:not(.no-voice) .say-none{display:none}" +
    ".say{min-width:32px;height:32px;margin-inline-start:6px;padding:0 8px;font:600 .8rem/1 var(--sans);color:var(--link);background:none;border:1px solid var(--line);border-radius:8px;cursor:pointer;vertical-align:middle;touch-action:manipulation}" +
    ".say:hover,.say:focus-visible{border-color:var(--link)}" +
    ".has-voice :not(button)[data-say]{cursor:pointer;touch-action:manipulation}" +
    ".is-say{outline:2px solid var(--link);outline-offset:1px}";
  document.head.appendChild(style);

  function on() {
    root.classList.remove("no-voice");
    root.classList.add("has-voice");
    wait.splice(0).forEach(function (fn) { fn(); });
  }
  function off() {
    loose = false;
    root.classList.remove("has-voice");
    root.classList.add("no-voice");
  }
  function find() {
    if (voice || !synth) return;
    var list = synth.getVoices().filter(function (v) { return v.lang.toLowerCase().split(/[-_]/)[0] === LANG; });
    voice = list.filter(function (v) { return v.lang.replace("_", "-").slice(0, 5).toLowerCase() === BEST.toLowerCase(); })[0] || list[0] || null;
    if (voice) on();
  }

  // Длинную фразу Chrome обрывает: гугол словами звучит по частям.
  function parts(text) {
    if (text.length <= 120) return [text];
    var out = [""];
    text.split(/\s+/).forEach(function (word) {
      var last = out[out.length - 1];
      if (last && (last + " " + word).length > 120) out.push(word);
      else out[out.length - 1] = last ? last + " " + word : word;
    });
    return out;
  }

  function stop() {
    run++;
    if (synth) synth.cancel();
    document.querySelectorAll(".is-say").forEach(function (el) { el.classList.remove("is-say"); });
    if (all) {
      all.querySelector("span").textContent = "▶";
      all.setAttribute("aria-pressed", "false");
      all = null;
    }
  }

  function speak(text, el, then) {
    var id = run;
    var queue = parts(String(text));
    function end() { if (el) el.classList.remove("is-say"); }
    if (el) el.classList.add("is-say");
    (function next() {
      if (id !== run) return;
      if (!queue.length) { end(); if (then) then(); return; }
      var u = new SpeechSynthesisUtterance(queue.shift());
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : BEST;
      u.rate = 0.85;
      u.onend = next;
      u.onerror = function (e) {
        if (id !== run) return;
        stop();
        if (loose && /unavailable|failed/.test(e.error || "")) off();
      };
      synth.speak(u);
    })();
  }

  function say(text, el) {
    if (!voice && !loose) return;
    stop();
    speak(text, el);
  }

  function sayAll(button) {
    var mine = all === button;
    stop();
    if (mine || (!voice && !loose)) return;
    all = button;
    button.querySelector("span").textContent = "■";
    button.setAttribute("aria-pressed", "true");
    var list = Array.from(document.querySelectorAll(button.getAttribute("data-say-all")));
    (function next() {
      var el = list.shift();
      if (!el) { stop(); return; }
      speak(el.getAttribute("data-say"), el, next);
    })();
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    var many = e.target.closest("[data-say-all]");
    if (many) { sayAll(many); return; }
    var b = e.target.closest("[data-say]");
    if (b) say(b.getAttribute("data-say"), b);
  });
  window.addEventListener("pagehide", stop);

  if (synth) {
    find();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", find);
  }
  // Часть телефонов списка голосов не отдаёт, но по-немецки говорит.
  setTimeout(function () {
    find();
    if (voice) return;
    if (synth && !synth.getVoices().length) { loose = true; on(); }
    else off();
  }, 2000);
  window.STIMME = { say: say, stop: stop, ready: function (fn) { if (voice || loose) fn(); else wait.push(fn); } };
})();
