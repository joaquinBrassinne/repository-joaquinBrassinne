# Portfolio — Joaquín Brassinne

Static portfolio built with [Astro](https://astro.build) and TypeScript. No backend: the build outputs plain HTML and CSS with zero client-side JavaScript.

Visual spec: `design/portfolio/03-bento.html` (bento grid).

## Develop

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + static build into dist/
npm run preview   # serve dist/ locally
```

## Edit content

All content lives in `src/data/portfolio.ts` (profile, experience, featured project, projects, stack, extra links). Components in `src/components/` render from it; you should not need to touch markup to add or reorder a project.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository.
3. Vercel detects Astro automatically (build `npm run build`, output `dist`). No environment variables are needed.

After the first deploy, update `site` in `astro.config.mjs` with the final domain so canonical and Open Graph URLs are correct.
