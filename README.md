<div align="center">
  <img src="public/og-logo.png" alt="Cognitive Minds Logo" width="200" height="auto" />
  <h1>Cognitive Minds</h1>
  <p>
    <strong>Free, browser-based cognitive aptitude games inspired by real placement assessments.</strong>
  </p>

  <p>
    <a href="https://cognitivegamess.vercel.app/" target="_blank">View Live Demo</a>
  </p>

  <p>
    <a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" /></a>
    <a href="https://react.dev"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" /></a>
    <a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://www.framer.com/motion"><img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
  </p>
</div>

---

## Overview

**Cognitive Minds** is a high-performance web platform for practicing the cognitive ability
games used in campus placement assessments at companies like **Capgemini** and **Cognizant**.

No signup, no download — every game runs directly in the browser with instant scoring,
timed sessions, and full rule guides.

## Games

| Game | What it trains |
|---|---|
| **Switch Challenge** | Cognitive flexibility — match symbols through changing operators |
| **Digit Challenge** | Numerical reasoning — build answers from a set of digits |
| **Motion Challenge** | Pattern tracking — follow moving objects and recall positions |
| **Grid Challenge** | Spatial awareness — symmetry, memory, and blink sequences |
| **Inductive Challenge** | Abstract reasoning — spot the odd figure out in a sequence |
| **Deductive Challenge** | Logical reasoning — solve symbol-based logic grids |

Each game ships with:

- A **setup phase** (choose difficulty & question count)
- Timed, exam-style rounds
- Instant feedback and an end-of-run results card
- A dedicated **rules guide** page explaining how to play

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4 + shadcn/ui |
| Animation | Framer Motion 12 |
| Fonts | Instrument Serif, Inter (Google Fonts) + self-hosted game fonts |
| Package manager | npm |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required — the project has no database, auth, or external API
dependencies for gameplay.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── app/                  # Next.js App Router — routes & layouts
│   ├── (root)/           # Cinematic dashboard homepage
│   ├── games/            # SEO game listing pages
│   ├── play/             # Interactive game pages (one per game)
│   ├── rules/            # "How to play" guide pages
│   └── ...               # layout, robots, sitemap, metadata
├── components/
│   ├── common/           # Header, Footer, GamePage, QuestionSetup, etc.
│   ├── games/            # Game UI components (one per game type)
│   ├── ui/               # shadcn/ui primitives
│   └── seo/              # JSON-LD structured data
├── config/               # Site config, game metadata
├── data/                 # Static data (game cards, rules)
├── features/             # Domain logic & question generators per game
├── lib/                  # Shared utilities & hooks
└── types/                # Global TypeScript definitions
```

## Architecture Highlights

- **Static-first**: All pages are statically generated (SSG) for fast loads and great SEO.
- **Procedural question generation**: Question banks are generated algorithmically with
  validated unique solutions — no hardcoded question lists.
- **No backend**: Scoring is computed client-side; the app runs fully standalone.
- **PWA-ready**: Includes `manifest.json` and a service worker for install + offline caching.

## Roadmap

- [ ] Additional difficulty tiers for each game
- [ ] Session history / progress tracking (local storage)
- [ ] More guide content on each rules page

## License

This project is licensed under the MIT License.

---

<div align="center">
  <p>Built for sharper minds.</p>
</div>
