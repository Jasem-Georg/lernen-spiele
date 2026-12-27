/* Звуки игр. Свои, файлов нет: каждый звук складывается из простых волн прямо в браузере.
   TON.play("имя") — сыграть. Кнопка-выключатель: <button data-ton>, значок и подпись ставятся здесь.
   Выбор один на все игры, лежит в localStorage: jasem-ton ("0" — выключено). */
(function () {
  "use strict";
  var KEY = "jasem-ton", on = true, ac = null, out = null, noise = null, busy = {};
  try { on = localStorage.getItem(KEY) !== "0"; } catch (e) {}

  // Ноты: [волна, частота, частота в конце, начало, длина, громкость]. Волна "n" — шум, частота тогда задаёт фильтр.
  var S = {
    tap: [["sine", 520, 520, 0, 0.05, 0.25]],
    key: [["triangle", 330, 300, 0, 0.05, 0.3]],
    wrong: [["triangle", 180, 130, 0, 0.16, 0.4]],
    put: [["triangle", 240, 170, 0, 0.09, 0.5], ["n", 900, 400, 0, 0.05, 0.2]],
    clear: [["sine", 523, 523, 0, 0.12, 0.35], ["sine", 659, 659, 0.07, 0.12, 0.35], ["sine", 880, 880, 0.14, 0.2, 0.35]],
    pair: [["sine", 660, 660, 0, 0.08, 0.35], ["sine", 990, 990, 0.07, 0.16, 0.3]],
    mix: [["n", 1500, 700, 0, 0.07, 0.3], ["n", 1200, 600, 0.09, 0.07, 0.3], ["n", 1500, 700, 0.18, 0.07, 0.3]],
    flip: [["triangle", 392, 440, 0, 0.09, 0.3]],
    dig: [["n", 700, 350, 0, 0.05, 0.16]],
    gem: [["sine", 880, 880, 0, 0.07, 0.3], ["sine", 1320, 1320, 0.06, 0.15, 0.28]],
    push: [["n", 320, 200, 0, 0.12, 0.45]],
    land: [["sine", 120, 60, 0, 0.12, 0.6], ["n", 500, 200, 0, 0.05, 0.2]],
    boom: [["n", 1100, 90, 0, 0.55, 0.9], ["sine", 110, 35, 0, 0.45, 0.7]],
    take: [["triangle", 440, 660, 0, 0.12, 0.35]],
    fuse: [["n", 5000, 3500, 0, 0.3, 0.14]],
    open: [["sine", 523, 523, 0, 0.12, 0.3], ["sine", 784, 784, 0.1, 0.12, 0.3], ["sine", 1047, 1047, 0.2, 0.3, 0.3]],
    won: [["triangle", 523, 523, 0, 0.13, 0.35], ["triangle", 659, 659, 0.12, 0.13, 0.35], ["triangle", 784, 784, 0.24, 0.13, 0.35], ["triangle", 1047, 1047, 0.36, 0.35, 0.35]],
    lose: [["triangle", 392, 392, 0, 0.16, 0.35], ["triangle", 330, 330, 0.16, 0.16, 0.35], ["triangle", 247, 220, 0.32, 0.35, 0.35]],
    // «Jasem 286»: писк старого компьютерного динамика, только прямоугольная волна
    "x.dig": [["square", 95, 95, 0, 0.02, 0.07]],
    "x.gem": [["square", 1047, 1047, 0, 0.05, 0.1], ["square", 1568, 1568, 0.05, 0.08, 0.1]],
    "x.push": [["square", 70, 60, 0, 0.09, 0.12]],
    "x.plug": [["square", 660, 660, 0, 0.05, 0.1], ["square", 990, 990, 0.06, 0.1, 0.1]],
    "x.land": [["square", 140, 60, 0, 0.05, 0.12]],
    "x.boom": [["square", 400, 45, 0, 0.12, 0.16], ["square", 180, 40, 0.1, 0.3, 0.16]],
    "x.take": [["square", 523, 1047, 0, 0.1, 0.1]],
    "x.fuse": [["square", 2000, 2000, 0, 0.03, 0.07], ["square", 2000, 2000, 0.12, 0.03, 0.07]],
    "x.term": [["square", 800, 800, 0, 0.06, 0.1], ["square", 1200, 1200, 0.08, 0.06, 0.1], ["square", 400, 2400, 0.16, 0.3, 0.08]],
    "x.open": [["square", 659, 659, 0, 0.08, 0.1], ["square", 880, 880, 0.09, 0.08, 0.1], ["square", 1319, 1319, 0.18, 0.2, 0.1]],
    "x.won": [["square", 440, 440, 0, 0.09, 0.1], ["square", 554, 554, 0.1, 0.09, 0.1], ["square", 659, 659, 0.2, 0.09, 0.1], ["square", 880, 880, 0.3, 0.3, 0.1]],
    "x.lose": [["square", 330, 330, 0, 0.14, 0.1], ["square", 220, 220, 0.15, 0.14, 0.1], ["square", 110, 100, 0.3, 0.35, 0.12]]
  };

  function wake() { // браузер разрешает звук только после касания или клавиши
    if (!on) return;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    if (!ac) {
      try { ac = new C(); } catch (e) { return; }
      out = ac.createGain(); out.gain.value = 0.35; out.connect(ac.destination);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      for (var d = noise.getChannelData(0), i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state !== "running") ac.resume().catch(function () {});
  }
  function play(name) {
    if (!on || !S[name]) return false;
    wake();
    if (!ac || busy[name] > ac.currentTime) return false;
    busy[name] = ac.currentTime + 0.04; // десять камней сразу — один стук
    S[name].forEach(function (n) {
      var t = ac.currentTime + n[3], g = ac.createGain(), src, f;
      if (n[0] === "n") {
        src = ac.createBufferSource(); src.buffer = noise; src.loop = true;
        f = ac.createBiquadFilter(); f.type = "lowpass"; src.connect(f); f.connect(g); f = f.frequency;
      } else { src = ac.createOscillator(); src.type = n[0]; src.connect(g); f = src.frequency; }
      f.setValueAtTime(n[1], t); f.exponentialRampToValueAtTime(n[2], t + n[4]);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(n[5], t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + n[4]);
      g.connect(out); src.start(t); src.stop(t + n[4] + 0.02);
    });
    return true;
  }

  var ICO = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" style="display:block"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/>';
  function show() {
    var lang = document.documentElement.lang, t = (window.UI && ((UI[lang] && UI[lang]["gm.sound"]) || UI.ru["gm.sound"])) || "";
    [].forEach.call(document.querySelectorAll("[data-ton]"), function (b) {
      b.innerHTML = ICO + (on ? '<path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : '<path d="M15.5 9.5l5 5M20.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>') + "</svg>";
      b.setAttribute("aria-pressed", String(on)); b.setAttribute("aria-label", t); b.title = t;
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-ton]");
    if (!b) return;
    on = !on;
    try { if (on) localStorage.removeItem(KEY); else localStorage.setItem(KEY, "0"); } catch (x) {}
    show(); if (on) play("pair");
  });
  ["pointerdown", "pointerup", "keydown"].forEach(function (n) { addEventListener(n, wake, true); });
  window.TON = { play: play, names: Object.keys(S), state: function () { return { on: on, ctx: ac && ac.state }; } };
  show();
})();
