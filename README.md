# Puss

Dark browser-style homepage + in-page browser + games.

Inspired by abstract-style UIs. Name + logo lean Puss in Boots.

## Features

- Dark theme, animated thread background
- Cursor-following pixel cat (toggle in Settings)
- Homepage search → opens Browser view or new tab
- Bookmarks grid (editable)
- Games library (popular free web games)
- AI + Music quick links
- Settings: theme color, background, motion, search engine, clear data
- Fully static — ready for **GitHub Pages**

## Proxy note

GitHub Pages is static hosting. A full service-worker proxy (Ultraviolet / Scramjet / Wisp) needs a Node backend or a host that supports it (Railway, Render, Fly, Vercel serverless, etc.).

This build:

1. Loads sites in an iframe when the site allows it
2. Falls back to **New tab** when iframe is blocked (most modern sites)
3. Lets you choose Auto / Iframe / New Tab in the browser chrome

To add a real proxy later: point the browser form at your UV/Scramjet endpoint and keep the same UI.

## Deploy on GitHub Pages

1. Create a new repo (e.g. `puss`)
2. Upload everything in this folder to the repo root (or `/docs`)
3. Settings → Pages → Deploy from branch `main` / root
4. Open `https://<you>.github.io/puss/`

Or drag the folder into [GitHub Desktop](https://desktop.github.com) / use the web upload.

## Local preview

Any static server:

```bash
npx serve .
# or
python -m http.server 8080
```

## Structure

```
puss/
  index.html
  css/style.css
  js/app.js
  assets/favicon.svg
  README.md
```

## Credits

UI language and layout cues from abstract-style start pages. Games are third-party sites opened by link. Puss is a frontend shell only.
