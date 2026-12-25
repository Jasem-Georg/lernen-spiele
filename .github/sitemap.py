"""Собирает sitemap.xml из страниц сайта. Запускается при публикации.

В Google идут первая страница сайта (с неё берётся имя), раздел PART и ветки OPEN; главная раздела PART там считается началом сайта.
Остальные страницы открыты людям, но закрыты от поиска через noindex.
Адрес берётся из rel="canonical". Страница с noindex в карту не попадает.
Без описания, основного адреса или noindex вне раздела публикация останавливается.
"""
import hashlib
import json
import re
import subprocess
import sys
from datetime import date
from pathlib import Path

root = Path(__file__).resolve().parent.parent
# Цифры для страницы «О сайте» считаются при каждой публикации.
subprocess.run(["node", str(root / ".github/stats.js")], check=True, stdout=subprocess.DEVNULL)
# Каждая страница должна стоять в структуре сайта.
subprocess.run(["node", str(root / ".github/struktur.js")], check=True)
PART = "lernen/integration/"
ENG = "lernen/englisch/"
# Русская и украинская ветки языковых копий не имеют: в Google идут как есть, без hreflang.
SOL = "lernen/grundschule/sonnensystem.html"
OPEN = (PART, ENG, SOL, "lernen/russisch/", "lernen/ukrainisch/")
# Собраны sprachen.js: /uk/lernen/integration/… Связь языков (hreflang) идёт через карту сайта.
LANGS = sorted(p.stem for p in (root / ".github/sprachen").glob("*.txt"))
SITE = "https://jasem.tastevault.online/"
urls, bad, pics, stamp = [], [], {}, {}
for page in sorted(root.rglob("*.html")):
    # Файл подтверждения Search Console: не страница, менять и удалять нельзя.
    if page.parent == root and re.fullmatch(r"google[0-9a-f]+\.html", page.name):
        continue
    text = page.read_text(encoding="utf-8")
    head = text.split("</head>")[0]
    if re.search(r'<meta name="robots"[^>]*noindex', head):
        continue
    if page not in (root / "index.html", root / "lernen/index.html") and not re.sub(rf"^({'|'.join(LANGS)})/", "", page.relative_to(root).as_posix()).startswith(OPEN):
        bad.append(f"{page.relative_to(root)} (нужен noindex)")
        continue
    url = re.search(r'<link rel="canonical" href="([^"]+)"', head)
    if not url or '<meta name="description"' not in head:
        bad.append(str(page.relative_to(root)))
        continue
    urls.append(url.group(1))
    # Отпечаток содержания без меток версий (?v=…): по нему видно, менялась ли страница.
    stamp[url.group(1)] = hashlib.sha1(re.sub(r"\?v=[0-9a-z]+", "", text).encode()).hexdigest()[:12]
    pics[url.group(1)] = re.findall(r'<img src="/(img/[^"]+)"', text)
    bad += [f"{page.relative_to(root)}: нет файла {p}" for p in pics[url.group(1)] if not (root / p).exists()]

# Поиск по листам берёт карточки из js/karten.js: раздел листа без карточки не находится.
# Не нужны: «Частая ошибка» (.err) и ссылка на тренажёр (.tr), у него своя карточка.
cards = (root / "js/karten.js").read_text(encoding="utf-8")
for page in sorted((root / PART / "regeln").rglob("*.html")):
    text, path = page.read_text(encoding="utf-8"), "/" + page.relative_to(root).as_posix()
    if 'class="sheet-screen' in text:
        bad += [f"{path}#{i}: нет карточки в js/karten.js" for i in re.findall(r'<h2[^>]*\bid="([^"]+)" data-i18n', text)
                if not i.endswith((".err", ".tr")) and f'"{path}#{i}"' not in cards]

if len(set(urls)) != len(urls):
    bad += sorted({u for u in urls if urls.count(u) > 1})
if bad:
    sys.exit("Нет описания, основного адреса или noindex, либо адрес повторяется:\n" + "\n".join(bad))

def links(url):
    """Все языковые версии страницы. Список у каждой версии один и тот же, иначе Google его не примет."""
    ru = re.sub(rf"^{SITE}({'|'.join(LANGS)})/", SITE, url)
    if not ru.startswith((SITE + PART, SITE + ENG, SITE + SOL)):
        return ""
    # Английский для школы есть по-русски и по-немецки; остальным показываем немецкую страницу.
    eng = ru.startswith(SITE + ENG)
    pairs = [("ru", ru)] + [(g, ru.replace(SITE, f"{SITE}{g}/")) for g in (["de"] if eng else LANGS)]
    pairs.append(("x-default", pairs[1][1] if eng else SITE + "en/" + SOL if ru == SITE + SOL else ru))
    lost = [u for _, u in pairs if u not in urls]
    if lost:
        sys.exit("Нет языковой версии:\n" + "\n".join(lost))
    return "".join(f'<xhtml:link rel="alternate" hreflang="{g}" href="{u}"/>' for g, u in pairs)



def images(url):
    return "".join(f"<image:image><image:loc>{SITE}{p}</image:loc></image:image>" for p in pics[url])


# Дата последней правки: .github/stand.json хранит отпечаток и день для каждого адреса. Файл лежит в git.
stand = root / ".github/stand.json"
old = json.loads(stand.read_text(encoding="utf-8")) if stand.exists() else {}
today = date.today().isoformat()
new = {u: old[u] if old.get(u, [""])[0] == stamp[u] else [stamp[u], today] for u in sorted(urls)}
stand.write_text("{\n" + ",\n".join(f"{json.dumps(u)}: {json.dumps(v)}" for u, v in new.items()) + "\n}\n", encoding="utf-8", newline="\n")

body = "".join(f"  <url><loc>{u}</loc><lastmod>{new[u][1]}</lastmod>{links(u)}{images(u)}</url>\n" for u in sorted(urls))
(root / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + body + "</urlset>\n",
    encoding="utf-8", newline="\n")
print(f"sitemap.xml: {len(urls)}")
