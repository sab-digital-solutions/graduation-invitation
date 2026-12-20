# Luna Abu Salah — Graduation Invitation

Files: `index.html`, `style.css`, `script.js`, `assets/` (no build step, no dependencies).

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Set the university / venue
Open `script.js` and edit the `CONFIG` block at the top: change `university` (currently `"[اسم الجامعة]"`).
Date, time, timezone, title and specialization are in the same block.
(If you change the date or time, also update `dateText`/`timeText`, and the `<meta description>` in `index.html`.)

## Deploy free
- **Netlify:** go to app.netlify.com/drop and drag this folder in.
- **GitHub Pages:** push the folder to a repo → Settings → Pages → deploy from `main` / root.

## WhatsApp preview image
Add a 1200×630 PNG at `assets/og.png` and add `<meta property="og:image" content="https://YOUR-SITE/assets/og.png">` in `index.html`, using the full deployed URL.

## Envelope (cover)
- `assets/panel-left.webp` / `assets/panel-right.webp` — the supplied cover image split down the middle (seal removed).
- `assets/wax-seal.webp` — burgundy (#733645) wax seal engraved "LUNA", placed exactly where the original seal was.
- Opening (same sequence as the reference invitation): the seal splits and falls away, the two panels slide apart, the card is revealed. Timings: `.panel` transition in `style.css` and the two `setTimeout`s in `script.js`.
- Cover text: `#hint` in `index.html`.
