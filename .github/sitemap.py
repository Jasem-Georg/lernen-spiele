"""Собирает sitemap.xml из страниц сайта. Запускается при публикации.

В Google идут первая страница сайта (с неё берётся имя), раздел PART и ветки OPEN; главная раздела PART там считается началом сайта.
Остальные страницы открыты людям, но закрыты от поиска через noindex.
Адрес берётся из rel="canonical". Страница с noindex в карту не попадает.
Без описания, основного адреса или noindex вне раздела публикация останавливается.
"""
import re
import subprocess
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
# Цифры для страницы «О сайте» считаются при каждой публикации.
subprocess.run(["node", str(root / ".github/stats.js")], check=True, stdout=subprocess.DEVNULL)
# Каждая страница должна стоять в структуре сайта.
subprocess.run(["node", str(root / ".github/struktur.js")], check=True)
PART = "lernen/integration/"
# Ветки без языковых копий: в Google идут как есть, без hreflang.
OPEN = (PART, "lernen/russisch/", "lernen/ukrainisch/")
# Собраны sprachen.js: /uk/lernen/integration/… Связь языков (hreflang) идёт через карту сайта.
LANGS = sorted(p.stem for p in (root / ".github/sprachen").glob("*.txt"))
SITE = "https://jasem.tastevault.online/"
urls, bad, pics = [], [], {}
for page in sorted(root.rglob("*.html")):
    # Файл подтверждения Search Console: не страница, менять и удалять нельзя.
    if page.parent == root and re.fullmatch(r"google[0-9a-f]+\.html", page.name):
        continue
    text = page.read_text(encoding="utf-8")
    head = text.split("</head>")[0]
    if re.search(r'<meta name="robots"[^>]*noindex', head):
        continue
    if page != root / "index.html" and not re.sub(rf"^({'|'.join(LANGS)})/", "", page.relative_to(root).as_posix()).startswith(OPEN):
        bad.append(f"{page.relative_to(root)} (нужен noindex)")
        continue
    url = re.search(r'<link rel="canonical" href="([^"]+)"', head)
    if not url or '<meta name="description"' not in head:
        bad.append(str(page.relative_to(root)))
        continue
    urls.append(url.group(1))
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
    if not ru.startswith(SITE + PART):
        return ""
    pairs = [("ru", ru)] + [(g, ru.replace(SITE, f"{SITE}{g}/")) for g in LANGS] + [("x-default", ru)]
    lost = [u for _, u in pairs if u not in urls]
    if lost:
        sys.exit("Нет языковой версии:\n" + "\n".join(lost))
    return "".join(f'<xhtml:link rel="alternate" hreflang="{g}" href="{u}"/>' for g, u in pairs)



def images(url):
    return "".join(f"<image:image><image:loc>{SITE}{p}</image:loc></image:image>" for p in pics[url])


body = "".join(f"  <url><loc>{u}</loc>{links(u)}{images(u)}</url>\n" for u in sorted(urls))
(root / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' + body + "</urlset>\n",
    encoding="utf-8", newline="\n")
print(f"sitemap.xml: {len(urls)}")
