# devopsabdel-site

Personal site for devopsabdel.com, v1. Astro + Tailwind CSS, static output, in English, French and Arabic (RTL).

- English at `/`, French at `/fr/`, Arabic at `/ar/`
- Zero client JavaScript, no forms, no cookies, no analytics, no external fonts (system fonts only)
- Canonical and hreflang tags on every page (`src/layouts/Base.astro`)
- Website, LinkedIn and Email show "coming soon" as plain text until they are live (`src/data/links.ts`)

## Develop

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview
```

## Edit content

- Text in all three languages: `src/i18n/ui.ts` (Arabic without tashkeel)
- Projects: `src/data/projects.ts`
- Links: `src/data/links.ts` (add `href` and set `comingSoon: false` when a link goes live)

## Deploy on Cloudflare Pages

- Framework preset: Astro
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`
