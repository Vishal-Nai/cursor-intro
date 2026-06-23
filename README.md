# Cursor Intro

A beginner-friendly, single-page guide to [Cursor](https://cursor.com) — the AI-powered code editor. Built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Page Sections](#page-sections)
- [Customization](#customization)
- [Deployment](#deployment)
- [Accessibility](#accessibility)
- [Disclaimer](#disclaimer)
- [License](#license)

## Overview

**Cursor Intro** helps newcomers understand what Cursor is, how its AI features work, and how to get started in a few minutes. The site is a static, client-side Next.js app with no backend, database, or environment variables — deploy it anywhere static sites are supported.

All page copy lives in a single content file (`lib/content.ts`), so you can fork the project and adapt it for workshops, onboarding, or internal docs without touching layout code.

## Features

- **Single-page layout** with sticky header and smooth anchor navigation
- **Six guided sections** — What is Cursor, Features, Getting Started, Workflow, FAQ, and footer links
- **Scroll-triggered animations** via CSS and Intersection Observer (`useInView`)
- **Interactive visuals** — AI layer diagram, autonomy spectrum, step timeline, and IDE mockup
- **Click-to-load YouTube embed** for the official Cursor product video (privacy-friendly lazy loading)
- **Voice narration** on each section using the browser Web Speech API
- **Light / dark theme** with system preference detection (`next-themes`)
- **Mobile-friendly** responsive layout with a slide-out navigation sheet
- **Zero backend** — no API routes, no secrets, no database

## Tech Stack

| Layer | Tools |
|-------|-------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI | [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/) |
| Components | [shadcn/ui](https://ui.shadcn.com/) (Base UI + Radix-style primitives) |
| Icons | [Lucide React](https://lucide.dev/) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Language | [TypeScript 5](https://www.typescriptlang.org/) |
| Linting | ESLint + `eslint-config-next` |

## Prerequisites

- **Node.js** 20.x or later (LTS recommended)
- **npm** 10+ (or compatible package manager)

No `.env` file or API keys are required.

## Getting Started

Clone the repository and install dependencies:

```bash
git clone https://github.com/Vishal-Nai/cursor-intro.git
cd cursor-intro
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To verify a production build locally:

```bash
npm run build
npm run start
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Next.js development server (webpack) |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```
cursor-intro/
├── app/
│   ├── favicon.ico          # Site favicon
│   ├── global-error.tsx     # Root error boundary
│   ├── globals.css          # Global styles and Tailwind theme tokens
│   ├── layout.tsx           # Root layout, fonts, metadata, theme provider
│   └── page.tsx             # Home page — composes all sections
├── components/
│   ├── layout/              # Site header and footer
│   ├── sections/            # Page sections (hero, features, FAQ, etc.)
│   ├── ui/                  # shadcn/ui primitives (button, card, accordion, …)
│   ├── visuals/             # SVG diagrams and interactive illustrations
│   ├── animated-section.tsx # Scroll-reveal wrapper
│   ├── theme-provider.tsx   # next-themes provider
│   ├── theme-toggle.tsx     # Light / dark mode toggle
│   ├── video-embed.tsx      # Lazy-loaded YouTube player
│   └── voice-narrator.tsx   # Web Speech API narration control
├── hooks/
│   ├── use-client-mount.ts  # Client-only mount guard
│   ├── use-in-view.ts       # Intersection Observer for scroll animations
│   └── use-media-query.ts   # Responsive / prefers-reduced-motion queries
├── lib/
│   ├── content.ts           # All page copy and site configuration
│   └── utils.ts             # Tailwind class merge helper (`cn`)
├── components.json          # shadcn/ui configuration
├── next.config.ts           # Next.js config (workspace root pinning)
├── postcss.config.mjs       # PostCSS / Tailwind setup
├── tsconfig.json            # TypeScript paths and compiler options
└── package.json
```

## Page Sections

| Section | ID | Description |
|---------|----|-------------|
| Hero | — | Headline, download CTA, intro narration, and product video |
| What is Cursor? | `#what-is` | Overview with AI layer diagram |
| Key Features | `#features` | Six feature cards with icons |
| Getting Started | `#getting-started` | Four-step timeline |
| How to Use Cursor | `#workflow` | Tab vs Inline Edit vs Agent autonomy spectrum |
| Learn More | `#learn-more` | FAQ accordion and external resource links |

Navigation links are defined in `lib/content.ts` under `navLinks`.

## Customization

**All text content** — headlines, feature descriptions, FAQ answers, narration scripts, and footer links — lives in [`lib/content.ts`](lib/content.ts). Edit that file to update the page without changing React components.

Common edits:

```ts
// Site metadata and external URLs
export const siteConfig = { ... }

// Navigation anchor links
export const navLinks = [ ... ]

// Section content (hero, features, steps, FAQ, etc.)
export const heroContent = { ... }
export const featuresContent = { ... }
```

To change styling, update design tokens in `app/globals.css` or Tailwind classes in the section components under `components/sections/`.

To swap the embedded video, update `videoContent.youtubeId` in `lib/content.ts`.

## Deployment

### Vercel (recommended)

1. Push this repository to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no build settings or environment variables needed.
4. Deploy.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Vishal-Nai/cursor-intro)

### Other platforms

Because the app has no server-side data fetching or secrets, it can also be deployed to Netlify, Cloudflare Pages, or any host that supports Next.js `output: standalone` / Node builds. Run `npm run build` and follow your platform's Next.js deployment guide.

## Accessibility

- Semantic HTML landmarks (`header`, `main`, `footer`, section headings)
- Keyboard-navigable UI components from shadcn/ui
- Voice narration respects `prefers-reduced-motion` (hidden when reduced motion is enabled)
- Screen-reader labels on interactive controls (theme toggle, narration buttons)
- Lazy-loaded video with a clickable thumbnail (avoids autoplaying media)

## Disclaimer

This project is an **unofficial, community-built onboarding page** about Cursor. It is not affiliated with, endorsed by, or maintained by [Cursor](https://cursor.com) or Anysphere. For official documentation, visit [cursor.com/docs](https://cursor.com/docs).

## License

MIT — feel free to use, modify, and distribute this project.
