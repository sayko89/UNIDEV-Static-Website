"""Checks that need no dependencies: local links resolve, and both languages keep the same structure."""
import sys
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.tags, self.links = [], []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs.get("class")))
        self.links += [attrs[k] for k in ("href", "src") if attrs.get(k)]
        self.links += [part.split()[0] for part in (attrs.get("srcset") or "").split(",") if part.strip()]


errors = []
pages = {name: Page(ROOT / name) for name in ("index.html", "tr.html")}

for name, page in pages.items():
    for link in page.links:
        if "://" not in link and not link.startswith("#") and not (ROOT / link).is_file():
            errors.append(f"{name}: {link} does not exist")

if pages["index.html"].tags != pages["tr.html"].tags:
    errors.append("index.html and tr.html no longer have the same structure")

print("\n".join(errors) or "Links and page structure are fine.")
sys.exit(bool(errors))
