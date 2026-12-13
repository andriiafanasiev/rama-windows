# RAMA

Demo website for a fictional window and door maker in Dnipro. English by default with a Ukrainian switch.

**Live:** https://andriiafanasiev.github.io/rama-windows/

## Features

- Industrial look: grid hero with the house photo split into four window panes
- Product bento grid with "from" prices
- Window price calculator: size sliders, profile, glazing, sashes, frame colour and extras, with a live SVG drawing and an itemised estimate
- Profile comparison with chamber diagrams, process timeline that fills on scroll, recent projects
- Measuring request form
- EN / UA language switch (`?lang=uk` also works)

## Stack

Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis. Photos from Unsplash.

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

This is a portfolio demo: the company, its projects and the prices are fictional, and the forms send nothing.
