# lucasvu.work

[![CI](https://github.com/VuMadeIt/insaneportfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/VuMadeIt/insaneportfolio/actions/workflows/ci.yml)

My portfolio. The home page is a working Newton's cradle: four steel balls for people, ideas, experiments and products. Pull one and the rest answer.

**[Visit lucasvu.work](https://lucasvu.work)**

![Four steel balls hanging on fine strings, one pulled aside](public/og/cover.jpg)

## The problem

I wanted a portfolio that shows how I work before anyone reads a case study. A pre-made animation would only look right. A real simulation has to be right, so you can grab it, throw it and break the rhythm.

## Highlights

- **Real physics.** A fixed-step XPBD solver with strings that pull but never push. Energy loss was calibrated against recordings of real cradles.
- **Real sound.** Each clack is a recorded sample, chosen by the solver's impacts.
- **Case studies** for Passion Nails, Hack Canada, Maple Leaf Foods, Ripple, Reboot and Shufflr, with drawn diagrams and redlines.
- **Tested.** Vitest covers the physics, and Playwright covers the site in a browser.

## Built with

Next.js 16, React 19, TypeScript, React Three Fiber, GSAP, Lenis, Zustand, Tailwind CSS 4

## Run it

Needs Node 22.

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run typecheck
npm run lint
npm test             # physics and content tests
npm run e2e          # Playwright, after npm run build
```

`npm run typecheck` needs Next's generated types, so run `npx next typegen` or a build first.

## Find your way around

| Path | What |
| --- | --- |
| `src/physics` | The solver, kept free of React and Three.js |
| `src/scene` | The 3D cradle: strings, materials, lighting |
| `src/content` | Projects, roles and case studies |
| `DECISIONS.md` | Why things are the way they are |
| `CREDITS.md` | Every outside asset and its licence |

## License

The code is [MIT](LICENSE). My writing, photos and case study images, the company logos, and the typefaces are not covered. See [CREDITS.md](CREDITS.md).
