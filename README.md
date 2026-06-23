# Cursor Intro

A beginner-friendly, single-page onboarding site for [Cursor](https://cursor.com) — the AI-powered code editor forked from VS Code. Walks newcomers through what Cursor is, its six core AI features, a four-step getting-started path, and when to use Tab vs Inline Edit vs the Agent.

Built as a deploy-ready [Next.js](https://nextjs.org/) 16 app with [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS](https://tailwindcss.com/) 4, and [shadcn/ui](https://ui.shadcn.com/). No backend, database, or API keys — fork it, edit one content file, and ship.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Page Sections](#page-sections)
- [Content Model](#content-model)
- [How It Works](#how-it-works)
- [Visual Components](#visual-components)
- [Styling & Theming](#styling--theming)
- [Customization](#customization)
- [Adding New Sections](#adding-new-sections)
- [Deployment](#deployment)
- [Accessibility](#accessibility)
- [Browser Support](#browser-support)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Disclaimer](#disclaimer)
- [License](#license)

## Overview

**Cursor Intro** is an unofficial, community-built landing page that teaches developers and non-developers alike how to get value from Cursor in about five minutes. It is not a product demo from Anysphere — it is a self-contained educational site you can host, customize, and share.

The page answers the questions most beginners have when they first hear about Cursor:

- **What is it?** A VS Code–based editor with AI built in — not a separate chat window you paste code into.
- **What can it do?** Tab autocomplete, Agent chat, inline edits, codebase indexing, project rules, and MCP tool connections.
- **How do I start?** Download, open a folder, sign in, then try Tab followed by a small Agent task.
- **Which tool when?** A clear autonomy spectrum — Tab for everyday typing, Ctrl+K for focused edits, Agent for multi-file work.
- **Where do I learn more?** FAQ, official docs link, and embedded official Cursor videos.

### At a glance

| | |
|---|---|
| **Type** | Static single-page site (SPA-style anchor navigation) |
| **Audience** | Developers new to Cursor, workshop attendees, team onboarding |
| **Runtime** | Client-side Next.js — no server, no database, no `.env` |
| **Content** | 100% driven by [`lib/content.ts`](lib/content.ts) — one file to edit all copy |
| **Deploy target** | [Vercel](https://vercel.com) (one-click), or any Next.js-compatible host |
| **Bundle focus** | Lightweight — CSS animations, native Web Speech API, lazy YouTube embed |

### What visitors experience

Scrolling through the page takes users on a structured learning path:

1. **Hero** — headline, download button, click-to-play product video, and optional voice narration
2. **What is Cursor?** — plain-language explanation, AI layer diagram, and an animated IDE mockup
3. **Key Features** — six cards covering Tab, Agent, Inline Edit, codebase search, Rules, and MCP
4. **Getting Started** — four-step animated timeline from download to first Agent task
5. **How to Use Cursor** — autonomy spectrum visual plus Tab / Inline Edit / Agent comparison cards
6. **Learn More** — five-question FAQ accordion, link to official docs, and long-form YouTube tutorial

Every section includes a speaker button that reads the narration script aloud via the browser — useful for accessibility and live presentations.

### Who this repo is for

| Use case | Why this project fits |
|----------|----------------------|
| **Personal learning** | Read the hosted page or run it locally while trying Cursor for the first time |
| **Team onboarding** | Fork, tweak `lib/content.ts` with your team's conventions, deploy an internal guide |
| **Workshops & meetups** | Voice narration and visuals make it presenter-friendly on a projector |
| **Template / starter** | Clean Next.js 16 + shadcn/ui structure to build other single-page guides |
| **Open-source contribution** | Content corrections and new sections welcome via pull request |

### Technical summary

The codebase is intentionally small and readable:

- **~25 React components** organized into layout, sections, visuals, and UI primitives
- **Server components by default** — client JavaScript only where needed (theme, speech, scroll observers, video)
- **Typed content layer** — `as const` exports in `lib/content.ts` give autocomplete and prevent typos
- **CSS-driven animations** — Intersection Observer triggers fade-in; keyframe demos live in `globals.css`
- **Accessible by design** — semantic landmarks, keyboard nav, `prefers-reduced-motion` overrides throughout

All page copy lives in a single content file (`lib/content.ts`), so you can fork the project and adapt it for workshops, onboarding, or internal docs without touching layout code.

### Design goals

| Goal | How it's achieved |
|------|-------------------|
| **Content-first** | All copy, links, and narration scripts live in one typed file |
| **Server-light** | No API routes, no database, no secrets — static rendering where possible |
| **Accessible** | Semantic HTML, keyboard navigation, reduced-motion support |
| **Performant** | Lazy video loading, scroll-triggered animations, no heavy client libraries |
| **Fork-friendly** | Clear separation between content (`lib/`) and presentation (`components/`) |

## Features

- **Single-page layout** with sticky header, backdrop blur, and smooth anchor navigation
- **Six guided sections** — What is Cursor, Features, Getting Started, Workflow, FAQ, and footer links
- **Scroll-triggered animations** via CSS transitions and a custom Intersection Observer hook
- **Interactive SVG visuals** — AI layer diagram, autonomy spectrum slider, step timeline, and animated IDE mockup
- **Click-to-load YouTube embed** using `youtube-nocookie.com` (no iframe until the user clicks)
- **Voice narration** on every section via the browser Web Speech API
- **Light / dark theme** with system preference detection and a header toggle
- **Mobile-friendly** responsive layout with a slide-out navigation sheet (shadcn `Sheet`)
- **SEO-ready** Open Graph metadata derived from `siteConfig`
- **Zero backend** — no API routes, no secrets, no database

## Tech Stack

Everything below is pulled from `package.json` and actual imports across the codebase — no database, CMS, auth, or state-management library is used.

### Core framework

| Technology | Version | Role in this app |
|------------|---------|------------------|
| [Next.js](https://nextjs.org/) | 16.2.9 | App Router, file-based routing, production builds, `next/font`, metadata API |
| [React](https://react.dev/) | 19.2.4 | UI components, Server Components + selective Client Components |
| [React DOM](https://react.dev/) | 19.2.4 | Client hydration for interactive widgets |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Strict typing, `as const` content model, `@/*` path aliases |

### UI & styling

| Technology | Version | Role in this app |
|------------|---------|------------------|
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first styling, responsive layout, `dark:` variants |
| [@tailwindcss/postcss](https://tailwindcss.com/) | 4.x | PostCSS plugin — processes Tailwind in `postcss.config.mjs` |
| [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) | 1.4.0 | Pre-built animation utilities imported in `globals.css` |
| [shadcn/ui](https://ui.shadcn.com/) | 4.11.0 | Component generator; `base-nova` style, neutral palette, CSS variables |
| [@base-ui/react](https://base-ui.com/) | 1.5.0 | Headless primitives under shadcn/ui (`Dialog`, `Separator`, `Accordion`, etc.) |
| [class-variance-authority](https://cva.style/) | 0.7.1 | Variant-based component APIs (`buttonVariants`, `badgeVariants`) |
| [clsx](https://github.com/lukeed/clsx) | 2.1.1 | Conditional class names in `cn()` helper |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | 3.6.0 | Deduplicates conflicting Tailwind classes in `cn()` |
| [Lucide React](https://lucide.dev/) | 1.21.0 | Icons — features, nav, theme toggle, video play, narration controls |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.6 | Light / dark / system theme via `class` on `<html>` |

### shadcn/ui components used

Installed under `components/ui/` and composed throughout the app:

| Component | Used in |
|-----------|---------|
| `Button` | Header, hero CTA, theme toggle, voice narrator, video link |
| `Card` | Feature grid, workflow autonomy cards |
| `Badge` | Hero badge, workflow level labels |
| `Accordion` | Learn More FAQ |
| `Sheet` | Mobile navigation drawer |
| `Separator` | Footer divider |

### Fonts (via `next/font/google`)

| Font | CSS variable | Usage |
|------|--------------|-------|
| **Inter** | `--font-inter` | Body text, headings (`font-sans`) |
| **JetBrains Mono** | `--font-jetbrains-mono` | Keyboard shortcuts, mono labels (`font-mono`) |

### Browser APIs (no npm package)

| API | Where used |
|-----|------------|
| **Intersection Observer** | `hooks/use-in-view.ts` — scroll-triggered fade-in animations |
| **Web Speech API** (`speechSynthesis`) | `components/voice-narrator.tsx` — section narration |
| **`matchMedia`** | `hooks/use-media-query.ts` — `prefers-reduced-motion` detection |
| **`useSyncExternalStore`** | `hooks/use-client-mount.ts`, `use-media-query.ts` — hydration-safe client checks |

### External services

| Service | Usage |
|---------|-------|
| **YouTube** (`youtube-nocookie.com`) | Lazy-loaded product video embed in hero |
| **Google Fonts** | Inter and JetBrains Mono served via Next.js font optimization |
| **cursor.com** | Download, docs, and footer links (external anchors only) |

### Dev tooling

| Technology | Version | Role in this app |
|------------|---------|------------------|
| [ESLint](https://eslint.org/) | 9.x | Linting — flat config in `eslint.config.mjs` |
| [eslint-config-next](https://nextjs.org/docs/app/api-reference/config/eslint) | 16.2.9 | Next.js core-web-vitals + TypeScript rules |
| [@types/node](https://www.npmjs.com/package/@types/node) | 20.x | Node.js type definitions |
| [@types/react](https://www.npmjs.com/package/@types/react) | 19.x | React type definitions |
| [@types/react-dom](https://www.npmjs.com/package/@types/react-dom) | 19.x | React DOM type definitions |

### What we intentionally did **not** use

| Category | Notes |
|----------|-------|
| Database | No Prisma, Supabase, MongoDB, etc. |
| Auth | No NextAuth, Clerk, or session handling |
| State management | No Redux, Zustand, or React Context beyond theme |
| Data fetching | No SWR, React Query, or `fetch` to APIs |
| CMS | All copy is hardcoded in `lib/content.ts` |
| Animation libraries | No Framer Motion — CSS keyframes + Intersection Observer only |
| Testing framework | No Jest / Vitest / Playwright (not configured) |

### Stack diagram

```
┌─────────────────────────────────────────────────────────┐
│  Next.js 16 (App Router) + React 19 + TypeScript 5      │
├─────────────────────────────────────────────────────────┤
│  Tailwind CSS 4  │  shadcn/ui (base-nova)  │  Lucide    │
│  tw-animate-css  │  @base-ui/react        │  CVA       │
├─────────────────────────────────────────────────────────┤
│  next-themes  │  next/font (Inter, JetBrains Mono)      │
├─────────────────────────────────────────────────────────┤
│  Browser APIs: Intersection Observer, Web Speech,       │
│  matchMedia, useSyncExternalStore                       │
├─────────────────────────────────────────────────────────┤
│  External: YouTube embed, cursor.com links              │
└─────────────────────────────────────────────────────────┘
```

## Architecture

The app follows a simple **content → section → page** composition pattern. Server components render static markup; client components (`"use client"`) are used only where browser APIs are required (theme, speech, scroll observers, video click-to-play).

```mermaid
flowchart TB
  subgraph content ["Content layer"]
    CT["lib/content.ts"]
  end

  subgraph page ["Page layer"]
    PG["app/page.tsx"]
    LY["app/layout.tsx"]
  end

  subgraph sections ["Section components"]
    H["HeroSection"]
    W["WhatIsSection"]
    F["FeaturesSection"]
    G["GettingStartedSection"]
    WF["WorkflowSection"]
    LM["LearnMoreSection"]
  end

  subgraph client ["Client-only widgets"]
    VT["ThemeToggle"]
    VN["VoiceNarrator"]
    VE["VideoEmbed"]
    AS["AnimatedSection"]
  end

  CT --> sections
  PG --> sections
  LY --> PG
  sections --> client
```

### Rendering model

| Component type | Examples | Why |
|----------------|----------|-----|
| **Server** | `WhatIsSection`, `FeaturesSection`, `SiteFooter` | Static HTML, no hydration cost for body content |
| **Client** | `SiteHeader`, `ThemeToggle`, `VoiceNarrator`, `VideoEmbed`, `AnimatedSection` | Needs `useState`, DOM APIs, or observers |

`app/layout.tsx` wraps the tree in `ThemeProvider` and sets page metadata from `siteConfig`. `app/page.tsx` is a thin composition root — it imports section components in scroll order and adds `SiteHeader` / `SiteFooter`.

## Prerequisites

- **Node.js** 20.x or later (LTS recommended)
- **npm** 10+ (or a compatible package manager: pnpm, yarn, bun)

No `.env` file, API keys, or external services are required.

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

Open [http://localhost:3000](http://localhost:3000) in your browser. The dev script uses webpack (`next dev --webpack`) for consistent local builds.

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
| `npm run start` | Serve the production build on port 3000 |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```
cursor-intro/
├── app/
│   ├── favicon.ico          # Site favicon
│   ├── global-error.tsx     # Root error boundary with retry button
│   ├── globals.css          # Tailwind theme, animations, reduced-motion overrides
│   ├── layout.tsx           # Root layout, fonts, metadata, ThemeProvider
│   └── page.tsx             # Home page — composes all sections in order
├── components/
│   ├── layout/
│   │   ├── site-header.tsx  # Sticky nav, theme toggle, mobile sheet menu
│   │   └── site-footer.tsx  # Tagline, external links, disclaimer
│   ├── sections/
│   │   ├── hero-section.tsx
│   │   ├── what-is-section.tsx
│   │   ├── features-section.tsx
│   │   ├── getting-started-section.tsx
│   │   ├── workflow-section.tsx
│   │   └── learn-more-section.tsx
│   ├── ui/                  # shadcn/ui primitives
│   │   ├── accordion.tsx    # FAQ
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── separator.tsx
│   │   └── sheet.tsx        # Mobile navigation drawer
│   ├── visuals/
│   │   ├── ai-layer-diagram.tsx      # VS Code + AI layer illustration
│   │   ├── autonomy-spectrum.tsx     # Tab → Inline → Agent slider
│   │   ├── cursor-ide-mockup.tsx     # Animated IDE demo (12s loop)
│   │   └── step-timeline.tsx         # Getting-started steps
│   ├── animated-section.tsx # Scroll-reveal wrapper (section + item)
│   ├── theme-provider.tsx   # next-themes provider
│   ├── theme-toggle.tsx     # Light / dark mode button
│   ├── video-embed.tsx      # Lazy YouTube player + long-form link
│   └── voice-narrator.tsx   # Web Speech API play/stop control
├── hooks/
│   ├── use-client-mount.ts  # Hydration-safe mount detection
│   ├── use-in-view.ts       # Intersection Observer hook
│   └── use-media-query.ts   # Responsive / prefers-reduced-motion
├── lib/
│   ├── content.ts           # ★ All page copy and site configuration
│   └── utils.ts             # `cn()` — clsx + tailwind-merge helper
├── components.json          # shadcn/ui configuration (base-nova style)
├── eslint.config.mjs        # ESLint flat config
├── next.config.ts           # Workspace root pinning for Turbopack
├── postcss.config.mjs       # PostCSS / Tailwind v4
├── tsconfig.json            # `@/*` path alias → project root
└── package.json
```

### Path aliases

TypeScript maps `@/*` to the project root (see `tsconfig.json`). Import examples:

```ts
import { siteConfig } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { useInView } from "@/hooks/use-in-view";
```

## Page Sections

| Order | Section | Anchor | Component | Key visuals |
|-------|---------|--------|-----------|-------------|
| 1 | Hero | — | `HeroSection` | Download CTA, `VideoEmbed`, intro narration |
| 2 | What is Cursor? | `#what-is` | `WhatIsSection` | `AiLayerDiagram`, `CursorIdeMockup` |
| 3 | Key Features | `#features` | `FeaturesSection` | 6 feature cards with Lucide icons |
| 4 | Getting Started | `#getting-started` | `GettingStartedSection` | `StepTimeline` (4 steps) |
| 5 | How to Use Cursor | `#workflow` | `WorkflowSection` | `AutonomySpectrum`, level cards, tips |
| 6 | Learn More | `#learn-more` | `LearnMoreSection` | FAQ accordion, docs + YouTube links |

Navigation links are defined in `lib/content.ts` under `navLinks`. Each section (except Hero) includes a `VoiceNarrator` button beside its heading.

## Content Model

All user-facing text is exported from [`lib/content.ts`](lib/content.ts) as `const` objects with `as const` for type safety.

| Export | Purpose | Key fields |
|--------|---------|------------|
| `siteConfig` | Site name, page title, meta description, external URLs | `name`, `title`, `description`, `downloadUrl`, `docsUrl` |
| `navLinks` | Header / mobile nav anchors | `href`, `label` |
| `heroContent` | Hero headline, CTA, intro narration | `headline`, `subheadline`, `ctaLabel`, `narration` |
| `videoContent` | YouTube embed config | `youtubeId`, `title`, `thumbnailUrl`, `longFormUrl` |
| `whatIsContent` | Overview copy | `paragraphs[]`, `analogy`, `narration` |
| `featuresContent` | Feature grid | `items[]` with `icon`, `title`, `description` |
| `gettingStartedContent` | Onboarding steps | `steps[]` with `step`, `title`, `description` |
| `workflowContent` | AI autonomy levels + tips | `levels[]`, `tips[]` |
| `learnMoreContent` | FAQ | `faq[]` with `question`, `answer` |
| `footerContent` | Footer tagline and links | `tagline`, `links[]` |

### Feature icon mapping

Feature icons are typed as `FeatureIcon` and mapped to Lucide components in `features-section.tsx`:

```ts
type FeatureIcon = "keyboard" | "bot" | "pencil" | "search" | "book-open" | "terminal";
```

To add a new icon: extend the `FeatureIcon` union in `content.ts`, add a Lucide import, and register it in the section's `iconMap`.

## How It Works

### Scroll animations

`AnimatedSection` and `AnimatedItem` wrap content and use the `useInView` hook:

1. An `IntersectionObserver` watches the element with a configurable `threshold` (default 12%).
2. When the element enters the viewport, `isInView` becomes `true` (once by default).
3. CSS classes toggle `opacity` and `translate-y` for a fade-up effect.
4. `AnimatedItem` staggers children with `index * 100ms` delay.

Reduced motion: `motion-reduce:` Tailwind variants and a `@media (prefers-reduced-motion: reduce)` block in `globals.css` disable transitions and force final visual states.

### Video embed (privacy-friendly)

`VideoEmbed` renders a clickable thumbnail first. Only after the user clicks does it load an iframe from `youtube-nocookie.com` with `autoplay=1`. This avoids:

- Unnecessary third-party requests on initial page load
- Autoplaying media without user consent
- Layout shift from a heavy embed

`VideoLink` (used in Learn More) links to the longer Cursor 101 tutorial on YouTube.

### Voice narration

`VoiceNarrator` uses the [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API):

- Creates a `SpeechSynthesisUtterance` from the section's `narration` string in `content.ts`
- Play / stop toggle with accessible `aria-label`s
- Hidden entirely when speech is unsupported or before client hydration
- Speech rate adjusts slightly when `prefers-reduced-motion` is enabled
- Cleans up on unmount (`speechSynthesis.cancel()`)

### Theme switching

`ThemeProvider` (from `next-themes`) applies the `dark` class to `<html>`. `ThemeToggle` reads `resolvedTheme` and toggles between light and dark. The default is `system`, so first-time visitors see their OS preference.

Color tokens are defined as CSS custom properties in `globals.css` using OKLCH values for both `:root` and `.dark`.

### Mobile navigation

On viewports below `md` (768px), the desktop nav hides and a hamburger menu opens a `Sheet` drawer from the right. Tapping a nav link closes the sheet and scrolls to the anchor.

## Visual Components

| Component | File | Behavior |
|-----------|------|----------|
| **AI Layer Diagram** | `ai-layer-diagram.tsx` | Shows VS Code base + AI layer stacking; floating/pulse CSS animations |
| **Cursor IDE Mockup** | `cursor-ide-mockup.tsx` | 12-second loop demoing Tab, Inline Edit, and Agent chat; pauses until in-view |
| **Autonomy Spectrum** | `autonomy-spectrum.tsx` | Animated slider from Tab → Inline Edit → Agent |
| **Step Timeline** | `step-timeline.tsx` | Vertical/horizontal timeline with draw-in animations for 4 steps |

All visual animations respect `prefers-reduced-motion`: keyframe animations are disabled and elements snap to their final state.

## Styling & Theming

### Tailwind v4 setup

`app/globals.css` imports Tailwind, tw-animate-css, and shadcn's Tailwind preset:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
```

Design tokens are exposed via `@theme inline` and CSS variables (`--background`, `--primary`, etc.).

### Fonts

`layout.tsx` loads **Inter** (sans) and **JetBrains Mono** (mono) through `next/font/google` with `display: swap` for fast text rendering.

### shadcn/ui

Configured in `components.json` with style `base-nova`, neutral base color, and CSS variables. Add new primitives with:

```bash
npx shadcn@latest add <component>
```

Aliases point `@/components`, `@/lib/utils`, and `@/hooks`.

### Custom animations

`globals.css` defines section-specific keyframes:

- `float-y`, `pulse-soft` — AI layer diagram
- `blink`, `demo-tab-ghost`, `demo-highlight-*` — IDE mockup cycle
- `autonomy-fill`, `autonomy-knob` — workflow spectrum
- `timeline-draw`, `step-item-in` — getting started timeline
- `icon-glow` — feature card icon pulse

## Customization

### Edit copy without touching components

Open [`lib/content.ts`](lib/content.ts) and modify the relevant export. Example — change the hero headline:

```ts
export const heroContent = {
  badge: "Beginner friendly",
  headline: "Your custom headline here",
  subheadline: "Your custom subheadline.",
  // ...
} as const;
```

Example — add a FAQ item:

```ts
export const learnMoreContent = {
  // ...
  faq: [
    // existing items...
    {
      question: "Can I self-host this page?",
      answer: "Yes. Run npm run build and deploy the output to any Next.js-compatible host.",
    },
  ],
} as const;
```

Example — swap the embedded video:

```ts
export const videoContent = {
  youtubeId: "YOUR_VIDEO_ID",
  title: "Your video title",
  thumbnailUrl: "https://img.youtube.com/vi/YOUR_VIDEO_ID/maxresdefault.jpg",
  // ...
} as const;
```

### Change site metadata

Update `siteConfig` — `layout.tsx` reads `title` and `description` for both the document `<title>` and Open Graph tags:

```ts
export const siteConfig = {
  name: "Cursor Intro",
  title: "Learn Cursor in 5 Minutes",
  description: "A beginner-friendly guide to Cursor…",
  // ...
} as const;
```

### Rebrand colors

Edit CSS variables in `app/globals.css` under `:root` and `.dark`. The emerald accent used in hero gradients and feature icons is applied via Tailwind utility classes (`emerald-500/10`, etc.) in section components.

### Change navigation

Add or reorder entries in `navLinks`. Each `href` must match a section `id` in `content.ts` (e.g. `"#features"` → `featuresContent.id`).

## Adding New Sections

1. **Add content** — create a new export in `lib/content.ts` with `id`, `title`, `narration`, and body fields.
2. **Create a section component** — add `components/sections/your-section.tsx`, wrap in `AnimatedSection`, pass `id={yourContent.id}`.
3. **Register navigation** — add `{ href: "#your-id", label: "Your Label" }` to `navLinks`.
4. **Compose the page** — import and render your section in `app/page.tsx` at the desired scroll position.

Minimal section template:

```tsx
import { AnimatedSection } from "@/components/animated-section";
import { VoiceNarrator } from "@/components/voice-narrator";
import { yourContent } from "@/lib/content";

export function YourSection() {
  return (
    <AnimatedSection id={yourContent.id} className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex items-center justify-center gap-2">
        <h2 className="text-3xl font-bold">{yourContent.title}</h2>
        <VoiceNarrator text={yourContent.narration} label="your section" />
      </div>
      {/* section body */}
    </AnimatedSection>
  );
}
```

## Deployment

### Vercel (recommended)

1. Push this repository to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js — no build settings or environment variables needed.
4. Deploy.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Vishal-Nai/cursor-intro)

**Build settings (auto-detected):**

| Setting | Value |
|---------|-------|
| Framework | Next.js |
| Build command | `npm run build` |
| Output directory | `.next` (default) |
| Install command | `npm install` |
| Environment variables | None required |

### Other platforms

The app has no server-side data fetching or secrets. It can be deployed to Netlify, Cloudflare Pages, Railway, or any host that supports Next.js Node builds:

```bash
npm run build
npm run start   # or use the platform's Next.js adapter
```

For static export, you would need to add `output: "export"` to `next.config.ts` — not configured by default because some client components rely on standard Next.js hydration.

## Accessibility

| Area | Implementation |
|------|----------------|
| **Landmarks** | `<header>`, `<main>`, `<footer>`, `<section>` with heading hierarchy |
| **Navigation** | `aria-label` on desktop and mobile nav; sheet trigger labeled "Open menu" |
| **Theme toggle** | Dynamic `aria-label`: "Switch to light/dark mode" |
| **Video** | Click-to-play button with `aria-label`; decorative thumbnail `alt=""` |
| **Narration** | "Listen to {section}" / "Stop narration" labels; hidden when unsupported |
| **Motion** | `prefers-reduced-motion` disables scroll smoothness, CSS animations, and visual demo loops |
| **Focus** | Visible focus rings on interactive elements (`focus-visible:ring-*`) |
| **Color** | Sufficient contrast via shadcn neutral palette in both light and dark modes |

## Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Core page | ✅ | ✅ | ✅ | ✅ |
| Dark mode toggle | ✅ | ✅ | ✅ | ✅ |
| Scroll animations | ✅ | ✅ | ✅ | ✅ |
| Voice narration | ✅ | ✅ | ✅ (iOS 7+) | ✅ |
| YouTube embed | ✅ | ✅ | ✅ | ✅ |

Voice narration requires `speechSynthesis` support. Unsupported browsers simply hide the speaker button.

## Troubleshooting

### Dev server shows a stale or broken page

Clear the Next.js cache and restart:

```bash
rm -rf .next
npm run dev
```

### `npm run build` fails with module resolution errors

Ensure you are in the project root (where `package.json` lives) and dependencies are installed:

```bash
npm install
npm run build
```

`next.config.ts` pins the workspace root to prevent Turbopack from picking up parent-directory lockfiles when the repo lives inside a monorepo folder.

### Voice narration does nothing

- Confirm your browser supports the Web Speech API
- Check that system volume is up and no other tab is using speech synthesis
- On macOS, ensure accessibility permissions allow the browser to speak

### Theme flash on first load

A brief flash can occur before hydration. `suppressHydrationWarning` is set on `<html>` in `layout.tsx` to accommodate `next-themes`. This is expected behavior for class-based theme switching.

### Animations not playing

If `prefers-reduced-motion: reduce` is enabled in your OS settings, all decorative animations are intentionally disabled. Disable reduced motion in system accessibility settings to see the full experience.

## Contributing

1. Fork the repository
2. Create a branch: `git checkout -b cursor/your-feature-1522`
3. Make your changes (prefer editing `lib/content.ts` for copy-only updates)
4. Run `npm run lint` and `npm run build` to verify
5. Open a pull request against `main`

For content corrections about Cursor itself, verify against [cursor.com/docs](https://cursor.com/docs) before submitting.

## Disclaimer

This project is an **unofficial, community-built onboarding page** about Cursor. It is not affiliated with, endorsed by, or maintained by [Cursor](https://cursor.com) or Anysphere. For official documentation, visit [cursor.com/docs](https://cursor.com/docs).

## Author

Built and maintained by [Vishal Nai](https://github.com/Vishal-Nai).

## License

MIT — feel free to use, modify, and distribute this project.
