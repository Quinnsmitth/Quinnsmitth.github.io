# Quintin Smith — Portfolio

A responsive, single-page software engineering portfolio built with semantic HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or serve the folder with:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Extract this archive.
2. Open your `Quinnsmitth.github.io` repository on GitHub.
3. Upload the **contents** of this folder to the repository root, replacing the existing `index.html`, `style.css`, and adding `script.js`.
4. Keep the `assets` folder in the repository.
5. Commit the changes. GitHub Pages will publish the update automatically.

## Design and interaction

- Midnight navy / violet surfaces with warm orange-to-pink accents and audio-wave details.
- Responsive layout for desktop, tablet, and mobile.
- Animated waveform in the hero.
- Scroll-triggered section and project-card reveals.
- Active navigation state and reading progress indicator.
- Respects `prefers-reduced-motion`.

All animations use lightweight CSS and vanilla JavaScript; there are no build tools or dependencies.
