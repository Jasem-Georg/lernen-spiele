"""Собирает sitemap.xml из страниц сайта. Запускается при публикации.

Адрес берётся из rel="canonical". Страница с noindex в карту не попадает.
Без описания или основного адреса публикация останавливается.
"""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
urls, bad = [], []
for page in sorted(root.rglob("*.html")):
    head = page.read_text(encoding="utf-8").split("</head>")[0]
    if re.search(r'<meta name="robots"[^>]*noindex', head):
        continue
    url = re.search(r'<link rel="canonical" href="([^"]+)"', head)
    if not url or '<meta name="description"' not in head:
        bad.append(str(page.relative_to(root)))
        continue
    urls.append(url.group(1))

if len(set(urls)) != len(urls):
    bad += sorted({u for u in urls if urls.count(u) > 1})
if bad:
    sys.exit("Нет описания или основного адреса, либо адрес повторяется:\n" + "\n".join(bad))

body = "".join(f"  <url><loc>{u}</loc></url>\n" for u in sorted(urls))
(root / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + "</urlset>\n",
    encoding="utf-8", newline="\n")
print(f"sitemap.xml: {len(urls)}")
