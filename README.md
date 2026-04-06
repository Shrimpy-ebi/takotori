# Tako Tori Ch. - Hololive EN Renamer

A Chrome/Edge/Brave extension that renames the hololive English YouTube channel to **Tako Tori Ch. Hololive EN** everywhere on YouTube.

---

## How to Install

1. Download and unzip this folder
2. Open your browser and go to `chrome://extensions`
3. Turn on **Developer Mode** (top-right toggle)
4. Click **Load unpacked**
5. Select the unzipped `tako-tori-extension` folder
6. Visit [youtube.com/@hololiveEnglish](https://www.youtube.com/@hololiveEnglish) to see it working

---

## How It Works

**`manifest.json`** — Tells the browser what the extension is and which website it runs on (`youtube.com`).

**`content.js`** — The main script that does the renaming.
- Searches the page for any text that says "hololive English"
- Replaces it with "Tako Tori Ch. Hololive EN"
- Watches for new content loading (YouTube loads content dynamically as you scroll and navigate)
- Re-runs automatically when you move between pages without a full reload

The script only changes text — it does not touch images, videos, or anything else.

---

## Files

```
tako-tori-extension/
├── manifest.json
├── content.js
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```
