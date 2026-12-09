(function () {
  var CODES = ["uk", "ru", "de", "ar"];
  var look = document.createElement("style");
  look.textContent = ".langbar{position:sticky;top:0;z-index:40;display:flex;justify-content:flex-end;gap:6px;padding:8px 14px;background:rgba(20,18,16,.94);border-bottom:1px solid var(--line,#3c362f)}.langbtn{font:inherit;font-size:.82rem;letter-spacing:.04em;color:var(--muted,#b7aea3);background:transparent;border:1px solid var(--line,#3c362f);border-radius:999px;padding:4px 10px;cursor:pointer}.langbtn[aria-pressed=true]{color:var(--ink,#f4efe6);border-color:var(--link,#9ec5ef);background:rgba(126,176,230,.16)}html[dir=rtl] .de,html[dir=rtl] .formula,html[dir=rtl] [lang=de]{direction:ltr;text-align:start}html[dir=rtl] .crumb{flex-direction:row-reverse}html[lang=de] .ex{grid-template-columns:1fr}";
  document.head.appendChild(look);

  function pack() {
    var lang = document.documentElement.lang;
    return (window.UI && UI[lang]) || (window.UI && UI.ru) || {};
  }

  function ruPack() {
    return (window.UI && UI.ru) || {};
  }

  window.tr = function (key, vars) {
    var value = pack()[key];
    if (value == null) value = ruPack()[key];
    if (value == null) return key;
    var text = String(value);
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return text;
  };

  window.trn = function (key, n) {
    var forms = window.tr(key).split("|");
    var lang = document.documentElement.lang;
    var index = 2;
    if (lang === "de" || lang === "ar") index = n === 1 ? 0 : 1;
    else if (n % 10 === 1 && n % 100 !== 11) index = 0;
    else if (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) index = 1;
    return forms[Math.min(index, forms.length - 1)];
  };

  function applyText() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var value = pack()[key];
      if (value == null) value = ruPack()[key];
      if (value == null) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
      else el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-value]").forEach(function (el) {
      el.value = tr(el.getAttribute("data-i18n-value"));
    });
    var title = document.querySelector("title[data-i18n]");
    if (title) document.title = title.textContent;
  }

  function applyGloss() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".gloss[data-g]").forEach(function (el) {
      var row = (window.GLOSS && GLOSS[el.getAttribute("data-g")]) || {};
      if (lang === "de") {
        el.hidden = true;
        return;
      }
      el.hidden = false;
      el.textContent = row[lang] || row.ru || el.textContent;
      el.lang = lang;
      el.dir = lang === "ar" ? "rtl" : "ltr";
    });
  }

  function applyPacks() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".ru[id]").forEach(function (el) {
      if (!el.dataset.ruHtml) el.dataset.ruHtml = el.innerHTML;
      var row = (window.PACKS && PACKS[el.id]) || {};
      if (lang === "uk" || lang === "ar") {
        if (row[lang]) {
          el.innerHTML = row[lang];
          el.lang = lang;
          el.dir = lang === "ar" ? "rtl" : "ltr";
          return;
        }
      }
      el.innerHTML = el.dataset.ruHtml;
      el.lang = "ru";
      el.dir = "ltr";
    });
  }

  function applyLetters() {
    var lang = document.documentElement.lang;
    document.querySelectorAll(".letter > button").forEach(function (btn) {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.hidden = lang === "de";
      btn.textContent = open ? tr("hide") : tr("show");
      if (lang === "de" && open) {
        var card = btn.closest(".letter");
        card.classList.remove("open");
        var gloss = card.querySelector(".ru");
        if (gloss) gloss.hidden = true;
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = tr("show");
      }
    });
  }

  function applyPacksVisible() {
    document.querySelectorAll(".langpack").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== document.documentElement.lang;
    });
  }

  function switcher() {
    if (document.querySelector(".langbar")) return;
    var bar = document.createElement("div");
    bar.className = "langbar";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", tr("lang.switch"));
    CODES.forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "langbtn";
      btn.textContent = code === "uk" ? "UA" : code.toUpperCase();
      btn.setAttribute("aria-pressed", document.documentElement.lang === code ? "true" : "false");
      btn.title = tr("lang." + code);
      btn.addEventListener("click", function () {
        try { localStorage.setItem("jasem-lang", code); } catch (err) {}
        location.reload();
      });
      bar.appendChild(btn);
    });
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function apply() {
    applyText();
    applyGloss();
    applyPacks();
    applyLetters();
    applyPacksVisible();
    switcher();
    document.documentElement.classList.add("i18n-ready");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
