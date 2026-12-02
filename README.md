# RAMA · windows and doors manufacturer website

Two-page website for a fictional window and door manufacturer in Dnipro. Built mobile first as a portfolio piece for small-business sites.

**Live:** https://andriiafanasiev.github.io/rama-windows/

## Pages

- **Home** (`index.html`): hero, products, profile anatomy, price calculator, process, projects, measurement request
- **Catalog** (`catalog.html`): products by category in tabs (deep links like `catalog.html#doors`) and a profile comparison table

## Highlights

- Window price calculator: size, profile, glazing, opening sashes, frame colour, extras, with an itemised breakdown
- Live SVG preview that keeps real proportions, shows opening sashes, dimensions and the chosen frame colour
- Interactive cross-section of the frame profile with hotspots
- Tilted hero card that straightens on scroll, process line that draws itself, swipe gallery of projects
- Smooth scrolling (Lenis), heading reveals (GSAP + SplitText), `prefers-reduced-motion` respected

## Stack

Vite (multi-page), Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Font: Onest. Photos: Unsplash.

Calculator rates live in `src/data.js`.

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`. Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Notes

The company, address and prices are made up. Forms do not send data anywhere. Content is in Ukrainian.
