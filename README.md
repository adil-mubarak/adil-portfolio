# Adil Mubarak: Portfolio

Editorial single-page portfolio. React 19 + Vite, plain CSS, no UI libraries.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/ (not committed)
npm run preview   # serve the production build
```

## Structure

- `src/components/`: one file per section; `Work.jsx` holds the case-study copy
- `src/components/scenes/`: one animated scene per project (Insight, Ask, Watch, Vanforce, TSEEP, Panel Reader)
- `src/components/Stage.jsx`: the "screen" that plays a scene on a scrubbable timeline with named phases
- `src/hooks/useTimeline.js`: the clock. Plays only while on screen; reduced-motion users get the finished frame
- `src/anim/helpers.js`: timing helpers (`seg`, easings, `typed`, `along`)
- `src/styles.css`: design tokens (light and dark) and all styles
- `public/`: CV, favicon, `og-image.png`, robots, sitemap

## Adding or changing an animation

A scene is a function of time: `Scene({ t })` returns SVG, and `Stage` supplies `t` in milliseconds.
Define `phases = [{ label, at, note }]` (the rail and caption come from these) and a `duration`.
Wrap each phase's drawing in `<Layer a b>` and drive motion with `seg(t, start, end)`.
Use made-up data only. Add `?t=6500` to any URL to freeze every scene at 6.5 seconds when reviewing.
