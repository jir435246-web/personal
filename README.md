# Nitin Rana — Animated Portfolio

A responsive, single-page portfolio built with HTML, CSS and JavaScript. Scroll-triggered reveals use the browser's native `IntersectionObserver` API; there is no framework or external animation-library dependency.

## Run locally
1. Extract this folder.
2. Open it in VS Code.
3. Start a local server (recommended because `script.js` uses an ES module):
   - VS Code: install/use **Live Server**, then right-click `index.html` → **Open with Live Server**.
   - Or run `npx serve .` from this folder.
4. Open the local URL shown by the server.

## Files
- `index.html` — all page content and sections
- `style.css` — layout, responsive styling and visual design
- `motion.css` — alternating timeline animations, navigation hover underline and motion styles
- `script.js` — scroll reveals, progress indicators and mobile navigation
- `resume/Nitin_Rana_Resume.pdf` — downloadable resume

## Before publishing
- Confirm the phone number and email are correct.
- Add a real portrait if desired (the supplied resume image is not embedded as a separate asset).
- The resume does not list named client projects or campaign metrics. The “Campaign work” cards therefore describe the skills and responsibilities stated in the resume and do not invent case studies or results.
- Google Fonts are loaded from a CDN; fallback fonts are used when offline.
