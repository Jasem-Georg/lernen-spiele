/*
 * Циферблат курса. Ставится в любое место страницы:
 *   <div data-uhr data-time="14:30"></div>
 * Необязательно: data-step="1" (шаг минутной стрелки при перетаскивании),
 * data-fields="0" (без полей ввода).
 *
 * Снаружи:
 *   Uhr.mount(el, {time: "14:30", step: 1, fields: true}) -> clock
 *   clock.get() -> {h: 0..23, m: 0..59}
 *   clock.set(h, m)
 *   clock.on(fn)            fn({h, m}) при каждой смене времени
 *   clock.zone({from, to, color, label, cls})  сектор на слое зон, from/to в минутах 0..60
 *   clock.clearZones()
 *   clock.layers            {face, zones, hands, labels} — слои SVG
 * На элементе всплывает событие "uhr:change" с detail {h, m}.
 * Перед началом перетаскивания всплывает "uhr:press" (cancelable) с detail
 *   {minute: 0..60 по углу, dist: 0..~110 от центра, hand: "hour"|"min"|null}.
 *   preventDefault() — стрелку не трогать.
 */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var DAY = 1440;
  var R = 100;

  var RU = {
    "uh.c.h": "Час", "uh.c.m": "Минуты", "uh.c.hh": "Часовая стрелка", "uh.c.mh": "Минутная стрелка",
    "uh.c.dial": "Циферблат", "uh.c.plus": "Больше", "uh.c.minus": "Меньше"
  };

  function t(key) {
    if (typeof window.tr === "function") {
      var v = window.tr(key);
      if (v !== key) return v;
    }
    var lang = document.documentElement.lang;
    var pack = window.UI && (UI[lang] || UI.ru);
    return (pack && pack[key]) || RU[key] || key;
  }

  function el(name, attrs, parent) {
    var node = document.createElementNS(NS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function html(name, attrs, parent) {
    var node = document.createElement(name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function mod(a, n) { return ((a % n) + n) % n; }

  // угол от 12 часов по часовой стрелке, градусы
  function point(deg, r) {
    var a = (deg - 90) * Math.PI / 180;
    return [Math.cos(a) * r, Math.sin(a) * r];
  }

  function parseTime(s) {
    var m = /^\s*(\d{1,2})\s*[:.]\s*(\d{1,2})\s*$/.exec(String(s || ""));
    if (!m) return null;
    var h = +m[1], mi = +m[2];
    if (h > 23 || mi > 59) return null;
    return h * 60 + mi;
  }

  var STYLE = [
    ".uhr{display:flex;flex-direction:column;align-items:center;gap:14px;margin:12px auto;width:100%;max-width:26.4rem;box-sizing:border-box}",
    ".uhr-dial{width:100%;max-width:24rem;height:auto;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;overflow:visible}",
    ".uhr-face{fill:var(--card,#221f1b);stroke:var(--line,#3c362f);stroke-width:2}",
    ".uhr-tick{stroke:var(--muted,#b7aea3);stroke-width:1;stroke-linecap:round}",
    ".uhr-tick.big{stroke:var(--ink,#f4efe6);stroke-width:2.5}",
    ".uhr-num{fill:var(--ink,#f4efe6);font:15px var(--serif,Georgia,serif);text-anchor:middle;dominant-baseline:central;pointer-events:none}",
    ".uhr-hand{cursor:grab;outline:none}",
    ".uhr.drag .uhr-hand,.uhr.drag .uhr-dial{cursor:grabbing}",
    ".uhr-hand .line{stroke-linecap:round;pointer-events:none}",
    ".uhr-hand .hit{stroke:transparent;stroke-width:26;stroke-linecap:round}",
    ".uhr-hand.hour .line{stroke:var(--ink,#f4efe6);stroke-width:7}",
    ".uhr-hand.min .line{stroke:var(--lv,var(--stripe,#7eb0e6));stroke-width:4}",
    ".uhr-hand:focus-visible .line{filter:drop-shadow(0 0 4px var(--link,#9ec5ef))}",
    ".uhr-hand.active .line{filter:drop-shadow(0 0 3px var(--link,#9ec5ef))}",
    ".uhr-pin{fill:var(--ink,#f4efe6);stroke:var(--card,#221f1b);stroke-width:2;pointer-events:none}",
    ".uhr-zone{opacity:.35;pointer-events:none}",
    ".uhr-zone-label{fill:var(--ink,#f4efe6);font:11px var(--sans,sans-serif);text-anchor:middle;dominant-baseline:central;pointer-events:none}",
    ".uhr-time{display:flex;align-items:flex-end;gap:10px;direction:ltr}",
    ".uhr-field{display:flex;flex-direction:column;align-items:center;gap:4px}",
    ".uhr-field>span{font-size:13px;color:var(--muted,#b7aea3)}",
    ".uhr-spin{display:flex;align-items:center;gap:4px}",
    ".uhr-spin input{width:3ch;box-sizing:content-box;padding:6px 8px;font:600 26px/1.1 var(--sans,sans-serif);text-align:center;color:var(--ink,#f4efe6);background:var(--bg,#141210);border:1px solid var(--line,#3c362f);border-radius:8px}",
    ".uhr-spin input:focus{outline:2px solid var(--link,#9ec5ef);outline-offset:1px}",
    ".uhr-spin button{width:36px;height:44px;font:20px/1 var(--sans,sans-serif);color:var(--ink,#f4efe6);background:var(--card,#221f1b);border:1px solid var(--line,#3c362f);border-radius:8px;cursor:pointer;touch-action:manipulation}",
    ".uhr-spin button:hover{border-color:var(--link,#9ec5ef)}",
    ".uhr-colon{font:600 26px/1 var(--sans,sans-serif);padding-bottom:12px}"
  ].join("");

  function addStyle() {
    if (document.getElementById("uhr-style")) return;
    var s = document.createElement("style");
    s.id = "uhr-style";
    s.textContent = STYLE;
    document.head.appendChild(s);
  }

  function mount(root, opts) {
    if (root.uhr) return root.uhr;
    opts = opts || {};
    addStyle();

    var step = +(opts.step || root.getAttribute("data-step") || 1);
    var showFields = opts.fields != null ? !!opts.fields : root.getAttribute("data-fields") !== "0";
    var start = parseTime(opts.time || root.getAttribute("data-time"));
    if (start == null) {
      var now = new Date();
      start = now.getHours() * 60 + Math.round(now.getMinutes() / step) * step;
    }
    var total = mod(start, DAY);
    var listeners = [];

    root.classList.add("uhr");
    root.innerHTML = "";

    // ---------- SVG ----------
    var svg = el("svg", {
      viewBox: "-112 -112 224 224", "class": "uhr-dial", role: "group", "aria-label": t("uh.c.dial")
    }, root);
    var face = el("g", {"class": "uhr-layer-face"}, svg);
    var zones = el("g", {"class": "uhr-layer-zones"}, svg);
    var labels = el("g", {"class": "uhr-layer-labels"}, svg);
    var hands = el("g", {"class": "uhr-layer-hands"}, svg);

    el("circle", {r: R, "class": "uhr-face"}, face);
    for (var i = 0; i < 60; i++) {
      var big = i % 5 === 0;
      var a = point(i * 6, R - 4), b = point(i * 6, R - (big ? 13 : 8));
      el("line", {x1: a[0], y1: a[1], x2: b[0], y2: b[1], "class": "uhr-tick" + (big ? " big" : "")}, face);
    }
    for (var n = 1; n <= 12; n++) {
      var p = point(n * 30, R - 26);
      var txt = el("text", {x: p[0].toFixed(2), y: p[1].toFixed(2), "class": "uhr-num"}, labels);
      txt.textContent = n;
    }

    function makeHand(cls, len, label) {
      var g = el("g", {
        "class": "uhr-hand " + cls, tabindex: "0", role: "slider", "aria-label": label
      }, hands);
      el("line", {x1: 0, y1: 12, x2: 0, y2: -len, "class": "hit"}, g);
      el("line", {x1: 0, y1: 10, x2: 0, y2: -len, "class": "line"}, g);
      return g;
    }
    var hourHand = makeHand("hour", 52, t("uh.c.hh"));
    var minHand = makeHand("min", 80, t("uh.c.mh"));
    el("circle", {r: 5, "class": "uhr-pin"}, hands);

    hourHand.setAttribute("aria-valuemin", "0");
    hourHand.setAttribute("aria-valuemax", "23");
    minHand.setAttribute("aria-valuemin", "0");
    minHand.setAttribute("aria-valuemax", "59");

    // ---------- поля ----------
    var hInput, mInput;
    function spin(label, key, delta, max) {
      var box = html("div", {"class": "uhr-field"});
      var cap = html("span", {"data-i18n": key}, box);
      cap.textContent = t(key);
      var row = html("span", {"class": "uhr-spin"}, box);
      var minus = html("button", {type: "button", "aria-label": t("uh.c.minus") + " · " + t(key), tabindex: "-1"}, row);
      minus.textContent = "−";
      var input = html("input", {
        type: "text", inputmode: "numeric", maxlength: "2", autocomplete: "off",
        "aria-label": t(key), "data-max": String(max)
      }, row);
      var plus = html("button", {type: "button", "aria-label": t("uh.c.plus") + " · " + t(key), tabindex: "-1"}, row);
      plus.textContent = "+";
      minus.addEventListener("click", function () { setTotal(total - delta); });
      plus.addEventListener("click", function () { setTotal(total + delta); });
      return {box: box, input: input};
    }
    if (showFields) {
      var bar = html("div", {"class": "uhr-time"}, root);
      var fh = spin("h", "uh.c.h", 60, 23);
      var fm = spin("m", "uh.c.m", 1, 59);
      bar.appendChild(fh.box);
      var colon = html("span", {"class": "uhr-colon", "aria-hidden": "true"}, bar);
      colon.textContent = ":";
      bar.appendChild(fm.box);
      hInput = fh.input;
      mInput = fm.input;
      wireInput(hInput, 60, function (v) { return v * 60 + total % 60; });
      wireInput(mInput, 1, function (v) { return Math.floor(total / 60) * 60 + v; });
    }

    function wireInput(input, unit, compose) {
      var max = +input.getAttribute("data-max");
      input.addEventListener("input", function () {
        input.value = input.value.replace(/\D/g, "").slice(0, 2);
        if (input.value === "") return;
        var v = +input.value;
        if (v > max) { v = max; input.value = String(max); }
        setTotal(compose(v), input);
      });
      input.addEventListener("focus", function () { input.select(); });
      input.addEventListener("blur", function () { draw(); });
      input.addEventListener("keydown", function (e) {
        var d = 0;
        if (e.key === "ArrowUp") d = 1;
        else if (e.key === "ArrowDown") d = -1;
        else if (e.key === "PageUp") d = 5;
        else if (e.key === "PageDown") d = -5;
        else if (e.key === "Enter") { draw(); input.select(); return; }
        if (!d) return;
        e.preventDefault();
        if (e.shiftKey) d *= 5;
        setTotal(total + d * unit);
        input.select();
      });
      input.addEventListener("wheel", function (e) {
        e.preventDefault();
        setTotal(total + (e.deltaY < 0 ? 1 : -1) * unit);
      }, {passive: false});
    }

    // ---------- состояние ----------
    function get() {
      return {h: Math.floor(total / 60), m: total % 60};
    }

    function draw(typing) {
      var v = get();
      var minDeg = v.m * 6;
      var hourDeg = ((total / 60) % 12) * 30;
      minHand.setAttribute("transform", "rotate(" + minDeg + ")");
      hourHand.setAttribute("transform", "rotate(" + hourDeg + ")");
      hourHand.setAttribute("aria-valuenow", String(v.h));
      minHand.setAttribute("aria-valuenow", String(v.m));
      var text = pad(v.h) + ":" + pad(v.m);
      hourHand.setAttribute("aria-valuetext", text);
      minHand.setAttribute("aria-valuetext", text);
      if (hInput && hInput !== typing) hInput.value = pad(v.h);
      if (mInput && mInput !== typing) mInput.value = pad(v.m);
    }

    function setTotal(value, typing) {
      var next = mod(Math.round(value), DAY);
      var changed = next !== total;
      total = next;
      draw(typing);
      if (!changed) return;
      var v = get();
      listeners.forEach(function (fn) { fn(v); });
      root.dispatchEvent(new CustomEvent("uhr:change", {bubbles: true, detail: v}));
    }

    // ---------- перетаскивание ----------
    var drag = null;

    function angleOf(e) {
      var pt = svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      var loc = pt.matrixTransform(svg.getScreenCTM().inverse());
      var deg = Math.atan2(loc.y, loc.x) * 180 / Math.PI + 90;
      return {deg: mod(deg, 360), dist: Math.sqrt(loc.x * loc.x + loc.y * loc.y)};
    }

    function moveMinute(deg) {
      var cur = total % 60;
      var want = mod(Math.round(deg / 6 / step) * step, 60);
      var d = want - cur;
      if (d > 30) d -= 60;
      if (d < -30) d += 60;
      setTotal(total + d);
    }

    function moveHour(deg) {
      var m = total % 60;
      var h12 = mod(Math.round(deg / 30 - m / 60), 12);
      var cur = Math.floor(total / 60);
      var best = h12, gap = 99;
      [h12, h12 + 12].forEach(function (h) {
        var g = Math.abs(mod(h - cur + 12, 24) - 12);
        if (g < gap) { gap = g; best = h; }
      });
      setTotal(best * 60 + m);
    }

    // Стрелки накрыли друг друга — решает расстояние от центра:
    // ближе к центру часовая, дальше минутная.
    function pick(e) {
      var at = angleOf(e);
      var byDist = at.dist < 58 ? "hour" : "min";
      function off(deg) { return Math.abs(mod(at.deg - deg + 180, 360) - 180); }
      var nearHour = off(((total / 60) % 12) * 30) < 15;
      var nearMin = off((total % 60) * 6) < 15;
      if (nearHour && nearMin) return byDist;
      var target = e.target.closest ? e.target.closest(".uhr-hand") : null;
      if (target === hourHand) return "hour";
      if (target === minHand) return "min";
      return byDist;
    }

    // Стрелка под пальцем или рядом с ней, иначе null.
    function handNear(e, at) {
      var target = e.target.closest ? e.target.closest(".uhr-hand") : null;
      if (target === hourHand) return "hour";
      if (target === minHand) return "min";
      function off(deg) { return Math.abs(mod(at.deg - deg + 180, 360) - 180); }
      if (off((total % 60) * 6) < 12 && at.dist <= 92) return "min";
      if (off(((total / 60) % 12) * 30) < 12 && at.dist <= 64) return "hour";
      return null;
    }

    svg.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button > 0) return;
      // Страница может забрать нажатие себе (например, выбор сектора): preventDefault на uhr:press.
      var at = angleOf(e);
      var press = new CustomEvent("uhr:press", {
        bubbles: true, cancelable: true,
        detail: {minute: at.deg / 6, dist: at.dist, hand: handNear(e, at)}
      });
      if (!root.dispatchEvent(press)) return;
      e.preventDefault();
      drag = {kind: pick(e), id: e.pointerId};
      try { svg.setPointerCapture(e.pointerId); } catch (err) {}
      root.classList.add("drag");
      var hand = drag.kind === "hour" ? hourHand : minHand;
      hand.classList.add("active");
      hand.focus({preventScroll: true});
      follow(e);
    });

    function follow(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var deg = angleOf(e).deg;
      if (drag.kind === "hour") moveHour(deg);
      else moveMinute(deg);
    }

    function stop(e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      root.classList.remove("drag");
      hourHand.classList.remove("active");
      minHand.classList.remove("active");
    }

    svg.addEventListener("pointermove", follow);
    svg.addEventListener("pointerup", stop);
    svg.addEventListener("pointercancel", stop);
    svg.addEventListener("lostpointercapture", stop);

    // ---------- клавиатура на стрелках ----------
    function handKeys(hand, unit) {
      hand.addEventListener("keydown", function (e) {
        var d = 0;
        if (e.key === "ArrowUp" || e.key === "ArrowRight") d = 1;
        else if (e.key === "ArrowDown" || e.key === "ArrowLeft") d = -1;
        else if (e.key === "PageUp") d = 5;
        else if (e.key === "PageDown") d = -5;
        if (!d) return;
        e.preventDefault();
        if (e.shiftKey) d *= 5;
        setTotal(total + d * unit);
      });
    }
    handKeys(hourHand, 60);
    handKeys(minHand, 1);

    // ---------- зоны ----------
    function zone(z) {
      var from = +z.from, to = +z.to;
      var r1 = z.r1 != null ? z.r1 : R - 2;
      var r0 = z.r0 != null ? z.r0 : 0;
      var a0 = from * 6, a1 = to * 6;
      if (a1 <= a0) a1 += 360;
      var large = a1 - a0 > 180 ? 1 : 0;
      var p0 = point(a0, r1), p1 = point(a1, r1);
      var d;
      if (r0 > 0) {
        var q0 = point(a1, r0), q1 = point(a0, r0);
        d = "M" + p0 + "A" + r1 + "," + r1 + " 0 " + large + " 1 " + p1 +
          "L" + q0 + "A" + r0 + "," + r0 + " 0 " + large + " 0 " + q1 + "Z";
      } else {
        d = "M0,0L" + p0 + "A" + r1 + "," + r1 + " 0 " + large + " 1 " + p1 + "Z";
      }
      var g = el("g", {"class": "uhr-zone-g " + (z.cls || "")}, zones);
      var path = el("path", {d: d, "class": "uhr-zone"}, g);
      if (z.color) path.setAttribute("fill", z.color);
      if (z.label) {
        var mid = point((a0 + a1) / 2, z.labelR || (r0 + r1) / 2);
        var lab = el("text", {x: mid[0].toFixed(2), y: mid[1].toFixed(2), "class": "uhr-zone-label"}, g);
        lab.textContent = z.label;
      }
      return g;
    }

    function clearZones() {
      while (zones.firstChild) zones.removeChild(zones.firstChild);
    }

    draw();

    var api = {
      get: get,
      set: function (h, m) { setTotal(+h * 60 + +m); },
      on: function (fn) { listeners.push(fn); return api; },
      zone: zone,
      clearZones: clearZones,
      layers: {face: face, zones: zones, hands: hands, labels: labels},
      el: root
    };
    root.uhr = api;
    return api;
  }

  function auto() {
    document.querySelectorAll("[data-uhr]").forEach(function (node) { mount(node); });
  }

  window.Uhr = {mount: mount, auto: auto};
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", auto);
  else auto();
})();
