"""Рисует изображения для страниц и поиска по картинкам: img/umschlag…, img/brief…, img/familie-<язык>.

Запускать вручную после правки рисунка: python -X utf8 .github/bilder.py. Нужны Chrome, Node и Pillow.
Готовые файлы лежат в git. Если размер изменился, поправить width и height на странице.
Имена и адреса выдуманные, настоящие сюда не ставить.
"""
import json
import subprocess
import tempfile
from html import escape
from pathlib import Path

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parent.parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
SITE = "jasem.tastevault.online"
BASE = """<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}body{background:#f0f;font:16px/1.4 "Segoe UI",Tahoma,sans-serif;color:#2b2620}
.n{display:inline-grid;place-items:center;width:1.5em;height:1.5em;border-radius:50%;background:#a3431f;color:#fff;font:600 12.5px/1 "Segoe UI";margin-right:6px;vertical-align:1px}
.t{color:#a3431f;font-weight:600}"""


def shot(name, body, css, width, scale, high=2200):
    with tempfile.TemporaryDirectory() as tmp:
        page, png = Path(tmp, "a.html"), Path(tmp, "a.png")
        page.write_text(BASE + css + "</style>" + body, encoding="utf-8")
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", f"--user-data-dir={tmp}/p",
                        f"--force-device-scale-factor={scale}", f"--window-size={width + 60},{high}",
                        f"--screenshot={png}", page.as_uri()], check=True, capture_output=True, timeout=90)
        im = Image.open(png).convert("RGB")
        im = im.crop(ImageChops.difference(im, Image.new("RGB", im.size, (255, 0, 255))).getbbox())
        out = ROOT / "img" / f"{name}.webp"
        im.save(out, lossless=True, quality=100, method=6)
        print(out.name, im.size, out.stat().st_size // 1024, "КБ")


def n(i, text=""):
    return f'<b class="n">{i}</b>' + (f'<span class="t">{text}</span>' if text else "")


def umschlag():
    shot("umschlag-beschriften", f"""<div class="u">
<div class="a">{n(1, "Absender")}<br>Markus Berger<br>Gartenweg 5<br>12345 Lindenhain</div>
<div class="m">{n(2)}<span class="t">Brief-<br>marke</span></div>
<div class="e">{n(3, "Empfänger")}<br>Frau<br>Anna Keller<br>Marktplatz 3<br>12345 Falkenried</div></div>""", """
.u{position:relative;width:400px;height:250px;background:#f6f0e2;border:1px solid #d9cfb8}.u div{position:absolute}
.a{left:14px;top:12px;font-size:13px}.e{left:184px;bottom:14px;font-size:17px;font-weight:600;line-height:1.35}
.m{right:14px;top:14px;width:70px;height:84px;border:2px dashed #8a7a5c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;font-size:12.5px;line-height:1.2}.m .n{margin:0}
.t{font-size:13.5px}""", 400, 3, 500)


def brief():
    gap = lambda: '<p class="g"><i>·</i></p>'
    tag = lambda t: f'<span class="t r">{t}</span>'
    rows = [f"<p>{n(1)}Markus Berger{tag('Absender')}</p><p>Gartenweg 5</p><p>12345 Lindenhain</p>", gap(), gap(),
            f"<p>{n(2)}Hausverwaltung Sommer GmbH{tag('Empfänger')}</p><p>Frau Anna Keller</p><p>Marktplatz 3</p><p>12345 Falkenried</p>",
            gap(), f'<p class="d">{n(3)}<span class="t">Datum</span><span class="r">14. Dezember 2026</span></p>', gap(), gap(),
            f"<p>{n(4)}<b>Heizung defekt, Gartenweg 5</b>{tag('Betreff')}</p><p><b>Kundennummer 471122</b></p>", gap(), gap(),
            f"<p>{n(5)}Sehr geehrte Frau Keller,{tag('Anrede')}</p>", gap(),
            f"<p>{n(6)}seit Donnerstag funktioniert die Heizung in meiner Wohnung nicht.{tag('Text')}</p>", gap(),
            "<p>Ich habe am Freitag bei Ihnen angerufen, aber bisher ist niemand gekommen. Abends sind es nur noch 15 Grad.</p>", gap(),
            "<p>Bitte schicken Sie bis Freitag, den 18. Dezember, einen Techniker. Ich bin ab 16 Uhr zu Hause.</p>", gap(),
            f"<p>{n(7)}Mit freundlichen Grüßen{tag('Grußformel')}</p>", gap(),
            f'<p>{n(8)}<span class="s">Markus Berger</span>{tag("Unterschrift")}</p>', gap(), "<p>Markus Berger</p>", gap(),
            f"<p>{n(9)}Anlage{tag('Anlagen')}</p><p>Foto vom Thermometer</p>"]
    shot("offizieller-brief-aufbau", f'<div class="b">{"".join(rows)}</div>', """
.b{width:440px;background:#f6f0e2;padding:20px 20px 22px;font-size:16px}.b p{min-height:22.4px}
.r{float:right}.t{font-size:14.5px}.g{height:20px;line-height:20px}.g i{color:#8a5a2b;font:700 20px/20px "Segoe UI"}
.s{font-family:"Segoe Script",cursive;font-size:17px;color:#2f4a7d}""", 440, 2.5)


# место в ряду, ряд, ветка, ключ слова из js/verwandt.js
FAM = {
    "opa1": (.55, 0, 1, "PP.m"), "oma1": (1.55, 0, 1, "PP.f.m"), "opa2": (3.45, 0, 2, "PP.m"), "oma2": (4.45, 0, 2, "PP.f.f"),
    "onkel": (.55, 1, 1, "PB.m.m"), "vater": (1.95, 1, 1, "P.m"), "mutter": (3.05, 1, 2, "P.f"), "tante": (4.45, 1, 2, "PB.f.f"),
    "schwester": (0, 2, 3, "B.f"), "bruder": (1, 2, 3, "B.m"), "ich": (2, 2, 0, ""), "paar": (3, 2, 4, "S"),
    "cousin": (4, 2, 2, "PBC.m"), "cousine": (5, 2, 2, "PBC.f"),
    "neffe": (0, 3, 3, "BC.m.f"), "nichte": (1, 3, 3, "BC.f.f"), "sohn": (2, 3, 4, "C.m"), "tochter": (3, 3, 4, "C.f"),
    "enkel": (2, 4, 4, "CC.m.m"), "enkelin": (3, 4, 4, "CC.f.f"),
}
PAARE = [("opa1", "oma1", "onkel vater"), ("opa2", "oma2", "mutter tante"), ("vater", "mutter", "schwester bruder ich"),
         ("ich", "paar", "sohn tochter"), ("tante", "tante", "cousin cousine"), ("schwester", "schwester", "neffe nichte"),
         ("sohn", "sohn", "enkel"), ("tochter", "tochter", "enkelin")]


def familie():
    js = "global.window=global;for(const f of ['ui','ui-lang','ui-more','ui-en','verwandt'])require('./js/'+f+'.js');" \
         "const o={};for(const l in UI)o[l]={h:UI[l]['vw.h'],me:UI[l]['vw.me']};" \
         "console.log(JSON.stringify({u:o,w:(global.VERWANDT||require('./js/verwandt.js')).words}))"
    data = json.loads(subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, check=True, encoding="utf-8").stdout)
    W, H, SX, SY, X0, Y0 = 188, 96, 200, 136, 106, 124
    at = lambda k: (X0 + FAM[k][0] * SX, Y0 + FAM[k][1] * SY + H / 2)
    lines = []
    for a, b, kids in PAARE:
        (ax, ay), (bx, _) = at(a), at(b)
        mid, bus = (ax + bx) / 2, ay + SY / 2
        if a != b:
            lines.append(f'<path class="w" d="M{ax} {ay}H{bx}"/>')
        for kid in kids.split():
            x, y = at(kid)
            lines.append(f'<path d="M{mid} {ay}V{bus}H{x}V{y}"/>')
    for i, lang in enumerate(("de", "ru", "uk", "ar", "sy", "ku", "tr", "en")):
        rtl = ' dir="rtl"' if lang in ("ar", "sy", "ku") else ""
        cells = []
        for k, (_, _, f, key) in FAM.items():
            x, y = at(k)
            if k == "ich":
                de, own = "ich", data["u"][lang]["me"].lower()
            else:
                rows = [data["w"][q].split(" | ") for q in (["S.m", "S.f"] if key == "S" else [key])]
                # У супругов по одному слову на каждого, иначе по-турецки «eş» стоит дважды.
                word = lambda r, j: escape(r[j].split(", ")[0] if key == "S" else r[j])
                de, own = "<br>".join(word(r, 0) for r in rows), ("، " if rtl else ", ").join(word(r, i) for r in rows)
            own = "" if lang == "de" else f"<i{rtl}>{own}</i>"
            cells.append(f'<div class="p f{f}" style="left:{x - W / 2}px;top:{y - H / 2}px"><b>{de}</b>{own}</div>')
        h = "" if lang == "de" else f'<span{rtl}>{escape(data["u"][lang]["h"])}</span>'
        shot(f"familie-{lang}", f"""<div class="k"><h1>Die Familie</h1>{h}<svg>{"".join(lines)}</svg>{"".join(cells)}<em>{SITE}</em></div>""", f"""
.k{{position:relative;width:1212px;height:{Y0 + 4 * SY + H + 28}px;background:#f6f0e2}}
h1{{position:absolute;left:24px;top:20px;font:600 38px/1.2 Palatino Linotype,serif}}.k>span{{position:absolute;right:24px;top:30px;font-size:24px;color:#6b6152}}
svg{{position:absolute;inset:0;width:100%;height:100%}}path{{fill:none;stroke:#b5564b;stroke-width:3}}.w{{stroke:#3f74ad;stroke-width:4}}
.p{{position:absolute;width:{W}px;height:{H}px;border:2px solid;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;line-height:1.2}}
.p b{{font-size:24px;font-weight:600}}.p i{{font-style:normal;font-size:19px;color:#574e41;padding:0 2px}}
.f0{{background:#a3431f;border-color:#a3431f;color:#fff}}.f0 b{{font-size:30px}}.f0 i{{color:#fff}}
.f1{{background:#f3e3a0;border-color:#c0a33a}}.f2{{background:#c5e6ee;border-color:#4d9db2}}.f3{{background:#f6ccd3;border-color:#c96a7c}}.f4{{background:#d3e8c3;border-color:#74a253}}
em{{position:absolute;right:24px;bottom:18px;font-style:normal;font-size:17px;color:#6b6152}}""", 1212, 1.25, 900)


if __name__ == "__main__":
    umschlag()
    brief()
    familie()
