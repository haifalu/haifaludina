# Haifa Ludina · Portfolio

Personal portfolio of Haifa Ludina, AI Product Designer. Three pages: Home, About and the Kimee case study.

Built as a Vite multi-page site with plain HTML, CSS and JavaScript.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Where things live

- `index.html`, `about.html`, `kimee.html`: the pages. Each keeps its own styles and page script inline.
- `public/assets/shared.js`: project list (`PROJECTS`), tools list and the beach illustrations used across pages.
- `public/assets/fx.js`: shared effects (nav, card tilt, hover words).
- `public/assets/voyage.js`: the sea scene on Home and About.
- `public/assets/projects/`: project thumbnails and Kimee screens.
- `public/assets/logo.svg`: the hL mark, also used as the favicon.

To add a project, add one line to `PROJECTS.recent` or `PROJECTS.older` in `public/assets/shared.js` and drop its image in `public/assets/projects/`.

Files in `public/` are copied as-is to the build. Vite's own bundled output goes to `dist/static`.
