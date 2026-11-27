# Alamal Portal — landing page

The public page for the Alamal Portal family app: what it does, with a gallery
of the app's Arabic screens (light and dark); the page itself switches
between Arabic and English.

**Live:** https://abdobarakatdev.github.io/alamal-portal-site/

## Download

The Android app is published as a GitHub Release of this repo. The page's
buttons use a link that always serves the newest one:

https://github.com/AbdoBarakatDev/alamal-portal-site/releases/latest/download/alamal-portal.apk

New version: bump `version:` in the app's `pubspec.yaml`, then run
`tool/release_apk.sh` in the app repository. The page shows the new version
and size automatically.

## Deploy

Every push to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. `check_site.py`: every linked file exists, every screen image exists,
   every text has an English translation.
2. The `site/` folder is published to GitHub Pages.

You can also run it by hand from the **Actions** tab ("Run workflow").

## Edit

Plain HTML/CSS/JS, no build step:

- `site/index.html`: the page (Arabic text lives here)
- `site/app.js`: English text, the gallery list and captions, the viewer
- `site/styles.css`: styles (colours match the app)

Preview locally: `python3 -m http.server -d site 8000`, then open
http://localhost:8000.

## Refresh the screenshots

The screenshots are rendered from the app's real screens with **neutral
sample data**: people appear only by role ("الأب", "الأم"), no names, phone or
ID numbers, or street addresses. Never publish a screenshot of real data. In
the app repository, on a Mac:

```bash
tool/screenshots/capture.sh                 # → build/screenshots/webp/ar
cp build/screenshots/webp/ar/*.webp ../alamal-portal-site/site/assets/screens/ar/
```

Commit and push: the site redeploys by itself.
