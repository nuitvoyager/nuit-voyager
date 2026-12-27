# Nuit Voyager

A standalone React + Vite recreation of the Nuit Voyager portfolio site.

## Setup

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). In the repo, Settings > Pages > Source must be
set to "GitHub Actions". The custom domain is set on that same page; run the
workflow again after changing it.

To build locally instead: `npm run build`, then `npm run preview`.

## Images

All artwork lives in `src/imports/`. To swap an image, replace the file and keep
the same filename. To add one, put it in that folder and import it at the top of
`src/App.tsx`. Smaller copies for phones are made automatically on every build.
The browser tab icon and link-preview image are in `public/`.

## Phones

The phone layout is in `src/phone.tsx` and in the `@media` block at the bottom of
`src/index.css`. Screens wider than 900px don't use either one.

## Notes

- Tailwind v4 syntax is used (`@import 'tailwindcss'` in `src/index.css`),
  matching what was in your original CSS.
- Fixed a likely typo in the original Google Fonts URL: `Cormorant+Garant`
  does not exist as a font family; this was changed to `Cormorant+Garamond`,
  the closest actual Google Font match. If you intended a different font,
  swap the `@import` URL in `src/index.css`.
- All animations, scroll-driven fade/pop behavior, idle-ghost timer, hover
  interactions, and modals (Film/Novel/Comic/Illustration) are preserved
  exactly as in the source you provided.
- The `NovelModal`'s "Read" button links out externally since all three
  novel entries have a `url` set (per your instruction).
