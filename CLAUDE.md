# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal portfolio site built with Next.js 16 (App Router), React 19, and Tailwind CSS v4 (via `@tailwindcss/postcss`). It is dark-themed and has many animations. Package manager: pnpm.

## Commands

```bash
pnpm install
pnpm dev      # dev server at http://localhost:3000
pnpm build    # production build
pnpm start    # serve the production build
```

There is no lint script and there are no tests. `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so `pnpm build` does **not** catch type errors. To typecheck, run `pnpm exec tsc --noEmit`. Note that `tsconfig.json` includes `**/*.tsx`, so this also checks the reference folders described below.

## Architecture

Nearly all of the live site is in two files:

- `components/portfolio-world.tsx`: one large client component. Its default export, `PortfolioWorld`, renders every section in order: hero (`#home`), about, ventures (`#lab`, holding `#airitt` and `#synveq`), achievements (`#milestones`), experience (`#experience`), projects, and contact. The project and Synveq modals are part of it too. Each section is a local function component in this file, such as `AirittDashboard`, `SynveqConsole`, `AchievementSection`, `ExperienceSection` and `ProjectsSection`. Section data is kept inline as constants.
- `app/globals.css` (~1500 lines): nearly all styling. Components use semantic class names (`.hero`, `.dashboard`, `.achievements-section`, `.experience-section`, and so on) styled here, not Tailwind utility classes. The file was built by appending one section's CSS after another, so:
  - Breakpoints are repeated across many separate `@media` blocks, often written on one long line. Rules later in the file override earlier ones. Before you change a responsive value, search for every rule that targets that selector at that breakpoint.
  - The experience section's classes and keyframes use the `exp-` prefix.
  - Airitt and Synveq share one `.venture-page`. Synveq deliberately has its own look (`synveq-` classes at the end of the file) and a mirrored layout, not Airitt's dashboard styles.
  - Theme colors are CSS variables in `:root` (`--background: #05070d`, `--primary`, `--violet`, `--ice`, etc.).

`app/layout.tsx` sets the metadata and viewport. `app/page.tsx` only renders `<PortfolioWorld />`. `components/ui/` and `lib/utils.ts` are shadcn scaffolding (style `base-nova`, using `@base-ui/react`). The `@/*` path alias maps to the repo root. Images live in `public/` (hero backgrounds, `achievement-*.png`, `projects/*.png`, `airitt.png`). Image optimization is disabled (`images.unoptimized`).

## Reference / design-source folders

These folders are **not** part of the build: `project/`, `project (1)/`, `project (2)/`, `project (3)/`, `banner/`, `hero-animation/`, `experience-section-design(1)/`, and `experience/index.html`. Each is a standalone Next.js export (or static HTML) of a single section's design. To add a feature, port the relevant JSX and CSS from one of them into `components/portfolio-world.tsx` and `app/globals.css`. Do not import from them. Commit history reflects this, for example "typing animation … from hero-animation folder" and sizes matched "to banner reference". When the user names one of these folders, treat it as the source of truth for that section's look.
