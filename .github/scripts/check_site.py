"""Fails the build when the landing page references something that is missing.

Checks: local src/href targets exist; every gallery screen exists (Arabic); every data-i18n key has an English translation in app.js.
"""

import pathlib
import re
import sys

SITE = pathlib.Path(__file__).resolve().parents[2] / "site"
html = (SITE / "index.html").read_text(encoding="utf-8")
js = (SITE / "app.js").read_text(encoding="utf-8")
css = (SITE / "styles.css").read_text(encoding="utf-8")
errors = []

for ref in re.findall(r'(?:src|href)="([^"#:]+)"', html):
    if not (SITE / ref).exists():
        errors.append(f"index.html references a missing file: {ref}")

screens = re.findall(r"\{ id: '([a-z-]+)'", js)
screens += re.findall(r'data-screen="([a-z-]+)"', html)
for lang in ("ar",):  # Arabic screens on both page languages
    for screen in sorted(set(screens)):
        path = SITE / "assets" / "screens" / lang / f"{screen}.webp"
        if not path.exists():
            errors.append(f"missing screenshot: {path.relative_to(SITE)}")

english = set(re.findall(r"^\s{4}([A-Za-z0-9]+):", js, re.M))
for key in re.findall(r'data-i18n(?:-aria|-alt)?="([A-Za-z0-9]+)"', html):
    if key not in english:
        errors.append(f"no English text for '{key}' in app.js")

if "url(" in css:
    for ref in re.findall(r'url\("?([^")]+)"?\)', css):
        if not ref.startswith("data:") and not (SITE / ref).exists():
            errors.append(f"styles.css references a missing file: {ref}")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print(f"site OK: {len(set(screens))} Arabic screens, {len(english)} English strings")
