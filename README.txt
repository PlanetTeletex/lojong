LOJONG — installable version
============================

This folder is the whole app: index.html, sw.js (offline cache), manifest.webmanifest
(home-screen install), fonts/ (bundled, SIL Open Font License) and icons/.
It makes no requests to any other site, and your notes never leave the phone.

1 · Put it online once (free, GitHub Pages)
   a. On github.com: New repository → name it "lojong" → Public → Create.
   b. "uploading an existing file" → drag in everything from this folder
      (keep the fonts and icons folders) → Commit changes.
   c. Settings → Pages → Source: "Deploy from a branch", Branch: main, folder: / (root) → Save.
   d. After a minute or two the app is at  https://YOUR-USERNAME.github.io/lojong/
   (Any static host works the same way: Netlify, Cloudflare Pages, your own server.
    It must be served over https.)

2 · Install it on the phone
   iPhone:  open the address in Safari → Share → Add to Home Screen.
   Android: open it in Chrome → ⋮ menu → Install app (or Add to Home screen).
   Open it once while online; from then on it starts offline.

3 · Bring your notes across
   In the old copy: Today → Back up notes → Copy (or Save as file).
   In the installed app: Today → Restore notes → paste the text (or Choose file).
   On iPhone, the home-screen app keeps its own storage, separate from Safari,
   so restore inside the installed app, not in a Safari tab.

Changing a file later: also raise VERSION at the top of sw.js (lojong-v1 → lojong-v2),
so phones pick up the new version on their next launch.
