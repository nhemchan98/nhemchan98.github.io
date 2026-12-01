# Nhem Chan — Portfolio

Personal portfolio built with **Astro + Tailwind CSS + TypeScript**, deployed statically to GitHub Pages at `https://nhemchan98.github.io`.

## Highlights

- Editorial light/dark hybrid layout (`#eef3f4` paper, `#0b1026` ink, `#086979` teal, `#ffd43b` yellow)
- Hero with `PORTFOLIO` watermark, switchable studio portraits, and smooth mobile/desktop responsive layout
- **01 / About** — Bio, RUPP Computer Science background, and core focus areas
- **02 / Toolkit** — 31 tools across Full-Stack Development, AI/Automation/Data, and Cloud/DevOps/Infra
- **03 / Behind the Work** — Interactive carousel and filterable lightbox gallery of real production setups
- **04 / Selected Work** — 13 projects with live site / GitHub links and dedicated `/projects/[slug]` case study pages
- **05 / Live Production** — Broadcast engineering & real-time reliability overview
- **06 / Open Source** — Live GitHub repositories feed
- **07 / Contact** — One-click copy email, Telegram, and GitHub links
- Astro `<Image />` WebP optimization and `prefers-reduced-motion` support

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

Push to `main` — `.github/workflows/deploy.yml` builds and publishes `./dist` to **GitHub Pages**.

## Project Structure

- `src/assets/` — Optimized portrait, gallery, and project images
- `src/components/` — Section components (`Hero`, `About`, `Stack`, `Gallery`, `Projects`, `LiveProduction`, `GitHub`, `Contact`, `Navbar`, `Footer`)
- `src/data/projects.ts` — Project catalog and case study details
- `src/layouts/Layout.astro` — SEO / Open Graph metadata and scroll-reveal setup
- `src/styles/global.css` — Theme tokens, HUD corner-bracket cards, and animations
