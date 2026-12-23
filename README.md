# Evyatar Paz — Developer Portfolio

Fast, minimalist, dark-mode developer portfolio built with **Astro 5**, **Tailwind CSS v4**, **TypeScript**, and zero-overhead inline **SVG architecture diagrams**. Hosted for **$0 forever** on **GitHub Pages** via GitHub Actions.

Live URL: `https://evyatarpaz.github.io`

## Local Development

```bash
npm install
npm run dev       # Start dev server at http://localhost:4321
npm run build     # Type-check with astro check and build static site into ./dist
npm run preview   # Preview the production build locally
```

## Updating Your Content

- **CV PDF:** Replace `public/EvyatarPaz_Resume.pdf` with your latest exported PDF (keeping the same filename) and push to `main`.
- **Profile, Tech Stack & Links:** Edit `src/data/site.ts`.
- **Case Studies:** Edit `src/data/projects.ts`.
- **Project Screenshots / GIFs:** Drop PNG/GIF images into `public/images/projects/<slug>.png` (`engram.png`, `secure-file-share.png`, `fairnet.png`, `foobar.png`, `zuma-ai.png`) and render them in `src/pages/projects/[slug].astro`.

## Deployment

Push to `main` to trigger `.github/workflows/deploy.yml`, which builds the Astro static output and deploys it to GitHub Pages automatically.
