# Cursor Intro

A beginner-friendly one-page guide to [Cursor](https://cursor.com) — the AI-powered code editor. Built with Next.js, TypeScript, shadcn/ui, and Tailwind CSS.

## Features

- Single-page layout with anchor navigation
- Scroll-triggered animations (CSS + Intersection Observer)
- Click-to-load YouTube embed (official Cursor video)
- Browser voice narration via Web Speech API
- Light / dark theme with system preference
- Fully responsive and mobile-friendly
- Zero backend — deploy anywhere

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Deploy to Vercel

1. Push this repo to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — no environment variables required
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/cursor-intro)

## Project Structure

```
app/                  # Next.js App Router (layout, page, globals)
components/
  layout/             # Header, footer
  sections/           # Page sections
  ui/                 # shadcn/ui components
hooks/                # useInView for scroll animations
lib/content.ts        # All page copy (edit here)
```

## Customization

Edit [`lib/content.ts`](lib/content.ts) to update text, features, FAQ, and narration scripts. No CMS required.

## License

MIT
