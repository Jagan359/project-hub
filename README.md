# Project Hub

A compact, responsive homepage for collecting links to your projects. It is a static JavaScript app built with Vite and can be deployed as static assets on a Cloudflare Worker.

## What is in this project?

- `index.html` is the page shell and browser metadata.
- `src/main.js` contains the project directory, category filters, search, and page markup.
- `src/style.css` contains the responsive dark theme and card artwork.
- `public/` contains static files such as the favicon.
- `wrangler.jsonc` tells Cloudflare Workers to serve the built `dist/` directory.
- `AGENTS.md` gives coding agents project-specific guidance.

There is no backend or database. The project cards and their categories are maintained in `src/main.js`.

## Add your project links

Edit the `projects` array near the top of `src/main.js`. Each entry has a name, category, description, URL, label, accent color, and artwork style. Replace the starter names and `https://example.com` URLs with your own before publishing. Categories are generated from the entries, so adding a new category automatically adds a filter.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Vite prints a local URL; open it in a browser. To verify the production output locally:

```sh
npm run build
npm run preview
```

## Deploy to Cloudflare Workers

1. Install the project dependencies with `npm install`.
2. Authenticate with Cloudflare using `npx wrangler login`.
3. Replace the starter project links in `src/main.js`.
4. Run `npm run deploy`. This builds the site into `dist/` and publishes it using `wrangler.jsonc`.

For a local Cloudflare preview, run `npm run cf:dev`. The Worker name is `project-hub`; change the `name` in `wrangler.jsonc` if you want a different Cloudflare Worker name.

## Publish the source on GitHub

Create a GitHub repository, add this project as its remote, and push your branch. Keep `node_modules/` and `dist/` out of Git; they are generated or installed locally and are already ignored.
