# Nhem Chan — Software Engineer

Personal portfolio built with **Astro + Tailwind CSS + TypeScript + Three.js** ([nhemchan.me](https://nhemchan.me)).

## Highlights

- Clean Navy & Teal design system (`#FFFFFF` / `#101829` navy / `#119B8D` teal / `#64748B` slate) with `Inter`, `JetBrains Mono`, and `Noto Sans Khmer`
- **Hero** — Two-column editorial layout with `DEVELOPER` watermark, portrait cutout, and concentric ring framing
- **01 / About** — RUPP Computer Science background, core engineering focus, and dedicated `/about/` biography page
- **02 / Tech Stack** — `17` core technologies across `5` categories with a radial `NC` hub diagram
- **03 / Selected Work** — `15` projects with category filters, live/GitHub links, and dedicated `/projects/[slug]` case study pages
- **04 / Behind the Scenes** — Interactive carousel and filterable lightbox gallery of real production setups
- **05 / Live Production** — Broadcast engineering, multi-camera switching, and real-time reliability overview
- **06 / Open Source** — Live GitHub repositories feed and interactive Three.js global delivery spotlight
- **07 / Contact** — Direct email copy, Telegram, GitHub, and social channels
- Astro `<Image />` WebP optimization, JSON-LD structured data, and `prefers-reduced-motion` support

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
- `src/components/` — Section components (`Hero3D`, `About`, `Stack`, `Projects`, `Gallery`, `LiveProduction`, `GlobeSpotlight`, `GitHub`, `Contact`, `Navbar`, `Footer`)
- `src/data/projects.ts` — Project catalog and case study details
- `src/layouts/Layout.astro` — SEO, Open Graph, JSON-LD schema, and scroll-reveal setup
- `src/styles/global.css` — Design tokens and shared utilities
