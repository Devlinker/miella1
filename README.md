# SEO Analyst Portfolio — Animated (Black + Purple)

A clean dark portfolio with smooth, attractive animations and a black-and-purple
theme. Single sans-serif (Inter), one purple accent.

## New in this version
- **Hero traffic graph** — an animated SVG growth chart (drawing line, volume bars, gridlines, pulsing end dot, "+312%" chip) beside the headline
- **Tools & platforms auto-slider** — a seamless marquee that scrolls automatically, fades at the edges, and pauses on hover

## Animations included
- Hero entrance: staggered word-by-word title, fading badge/blurb/buttons
- Two floating purple glow blobs + drifting grid behind the hero
- Stat & metric **count-up** numbers when scrolled into view
- Scroll-reveal (fade + rise) on every section, with stagger on grids
- Hover: card lift, gradient top-line, accent side-line, glowing buttons
- Pulsing "available" status dot
- Purple **scroll-progress bar** at the top of the page
- Fully respects `prefers-reduced-motion` (all motion disabled if requested)

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview
```

## Customize
- Content: `src/data/content.js` (name, stats, case studies, services, etc.)
- Colors: `--accent` / `--accent-2` / `--bg` in `src/styles/index.css`
- Animation hooks: `src/hooks/useAnimations.js` (reveal + count-up)
- Title/meta: `index.html`

## Folder structure
```
seo-animated/
├─ index.html
├─ package.json
├─ vite.config.js
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ data/content.js          # ← EDIT YOUR CONTENT HERE
   ├─ hooks/useAnimations.js   # reveal + count-up hooks
   ├─ styles/index.css         # tokens + animation utilities
   └─ components/
      ├─ ScrollProgress.jsx
      ├─ Navbar.jsx / .css
      ├─ Hero.jsx / .css
      ├─ Work.jsx / .css
      ├─ Services.jsx / .css
      ├─ Process.jsx / .css
      ├─ Contact.jsx / .css
      └─ Footer.jsx / .css
```

## Deploy
`npm run build`, then upload `dist/` to Netlify, Vercel, or GitHub Pages.
