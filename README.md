# Adil Mubarak: Portfolio

Editorial single-page portfolio. React 19 + Vite, plain CSS, no UI libraries.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/ (not committed)
npm run preview   # serve the production build
```

## Structure

- `src/components/`: one file per section (`Work.jsx` holds the case-study copy)
- `src/components/stages/`: one animated walkthrough per project (Insight, Ask, Watch, Vanforce, TSEEP)
- `src/hooks/useStage.js`: step-based animation engine; plays only while on screen
- `src/styles.css`, `src/stages.css`: design tokens (light/dark) and styles
- `public/`: CV, favicon, `og-image.png`, robots, sitemap

## Adding a project animation

Write a component that renders from a `step` number inside `<Stage total={n}>`. Base CSS should
describe the finished frame and `[data-on="false"]` the starting frame, so reduced-motion users
get the finished state with no animation. Use made-up data only.
