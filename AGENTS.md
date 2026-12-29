# Project guidance

## Purpose

This repository is a small, static project-link directory built with Vite. Its production output is deployed as static assets on a Cloudflare Worker.

## Structure

- `src/main.js`: project entries and client-side rendering, search, and category filters.
- `src/style.css`: page styling, responsive layout, and card artwork.
- `index.html`: document metadata and app mount point.
- `public/`: static assets copied into the build.
- `wrangler.jsonc`: Cloudflare Worker static-assets configuration.

## Working in this repository

- Keep the page dependency-light and compatible with the static Vite build.
- Add, edit, or remove project cards in the `projects` array in `src/main.js`; do not hardcode a separate filter list.
- Keep external project links opening in a new tab with `rel="noopener noreferrer"`.
- Maintain keyboard access, visible focus styles, responsive behavior, and reduced-motion support when changing the interface.
- Use local/system fonts and avoid adding remote runtime services for this static directory.
- Do not commit credentials, local environment files, `node_modules/`, or generated `dist/` output.

## Verification

- Run `npm run build` after changing application code or build configuration.
- Run `npm run cf:dev` to test the built site through Wrangler.
- Run `npm run deploy` only when a deployment is requested.
