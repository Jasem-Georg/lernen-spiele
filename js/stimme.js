/*
 * Чтение немецких слов вслух голосом самого устройства.
 *   <button type="button" class="say" data-say="sechzehn">▶</button>
 *   STIMME.say("sechzehn"), STIMME.ready(fn)
 * Нет немецкого голоса — кнопок не видно (у html нет класса has-voice).
 */
(function () {
  var synth = window.speechSynthesis;
  var voice = null;
  var wait = [];
  var style = document.createElement("style");
  style.textContent = "html:not(.has-voice) .say{display:none}" +
    ".say{min-width:32px;height:32px;margin-inline-start:6px;padding:0 8px;font:600 .8rem/1 var(--sans);color:var(--link);background:none;border:1px solid var(--line);border-radius:8px;cursor:pointer;vertical-align:middle;touch-action:manipulation}" +
    ".say:hover,.say:focus-visible{border-color:var(--link)}";
  document.head.appendChild(style);

  function find() {
    if (voice || !synth) return;
    var list = synth.getVoices().filter(function (v) { return /^de([-_]|$)/i.test(v.lang); });
    voice = list.filter(function (v) { return /^de[-_]DE/i.test(v.lang); })[0] || list[0] || null;
    if (!voice) return;
    document.documentElement.classList.add("has-voice");
    wait.splice(0).forEach(function (fn) { fn(); });
  }

  function say(text) {
    if (!voice) return;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.85;
    synth.speak(u);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-say]");
    if (b) say(b.getAttribute("data-say"));
  });

  if (synth) {
    find();
    if (synth.addEventListener) synth.addEventListener("voiceschanged", find);
  }
  window.STIMME = { say: say, ready: function (fn) { if (voice) fn(); else wait.push(fn); } };
})();
