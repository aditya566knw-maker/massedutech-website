# MassEduTech

Modern EdTech company website. React 19 + Vite + TypeScript.

## Stack

- **React 19** + TypeScript + Vite
- **Framer Motion** for component and page animations
- **Lenis** for smooth scroll
- **React Router 7** with lazy-loaded routes
- **SCSS Modules** with CSS variable tokens
- **React Helmet Async** for SEO
- **Swiper** for testimonials carousel
- **React CountUp** for animated stats
- **Lucide React** icons

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push to GitHub.
2. Import the repo in Vercel.
3. Framework preset: **Vite**.
4. Deploy. `vercel.json` rewrites all routes to `/` for SPA routing.

## Project structure

```
src/
├── assets/              # Static assets
├── components/
│   ├── layout/          # Navbar, Footer, RootLayout, Logo
│   ├── sections/        # Page sections (Hero, Features, etc.)
│   └── ui/              # Reusable primitives (Button, SEO, etc.)
├── constants/           # Routes, nav items, company info
├── context/             # ThemeContext (light/dark)
├── data/                # Static content (copy, features, testimonials)
├── hooks/               # Custom hooks (useLenis, useScrolled)
├── pages/               # Route components
├── styles/              # Global styles and design tokens
├── types/               # Shared TypeScript types
├── utils/               # Framer Motion variants and helpers
├── App.tsx              # Router
└── main.tsx             # Entry
```

## Design system

All color, spacing, radius, and shadow values are CSS variables defined in `src/styles/_tokens.scss`. Light and dark themes toggle via `data-theme` on `<html>`.
