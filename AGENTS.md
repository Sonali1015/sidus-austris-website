<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

## Project Overview

**Sidus Austris Website** (`sidus-austris-website`) is the marketing and showcase frontend for Sidus Austris ("Set By The Southern Sky"), an Australian timepiece brand.

### Tech Stack

- **Framework:** Next.js `16.5.0` (App Router, `cacheComponents: true`, `partialPrefetching: true`, Turbopack CSS loader via `@tailwindcss/turbopack`)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `^5` (`strict: true`, path alias `@/*` -> `./src/*`)
- **Styling:** Tailwind CSS v4 (`4.3.3`) with `@theme inline` tokens in `src/app/globals.css`
- **Fonts:** `Cormorant_Garamond` and `Poppins` via `next/font/google`
- **Icons:** `lucide-react`
- **Linting:** ESLint `^10` (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript`)

---

## Common Commands

```bash
npm run dev      # Start Next.js dev server on http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint across the project
npx tsc --noEmit # Type-check TypeScript without emitting files
```

Before concluding any code change, run `npm run lint` and `npx tsc --noEmit` (or `npm run build`) to verify there are no lint, type, or build errors.

---

## Architecture & Directory Map

```text
public/
├── icons/                  # Brand marks and hero star icon
└── images/                 # Static imagery (hero, nav, collection, night-glow, six-expressions)
src/
├── app/
│   ├── globals.css         # Tailwind v4 import, @theme inline tokens, base styles, .no-scrollbar
│   ├── layout.tsx          # RootLayout (LayoutProps<"/">), Google fonts, metadata
│   └── page.tsx            # Homepage composition
├── components/
│   ├── home/               # Page sections rendered in src/app/page.tsx
│   │   ├── HeroSection.tsx
│   │   ├── BrandPurposeSection.tsx
│   │   ├── NewCollectionSection.tsx
│   │   ├── NightGlowSection.tsx
│   │   ├── SixExpressionsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── ClosingStatementSection.tsx
│   │   └── NewsletterSection.tsx
│   ├── layout/             # Global chrome
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ui/                 # Reusable primitives
│       ├── ArrowCircleButton.tsx
│       ├── BrandLogo.tsx
│       ├── CollectionWatchCard.tsx
│       └── Container.tsx
└── data/
    └── home.ts             # Typed content arrays, nav/footer links, currencies, watches, testimonials
```

---

## Engineering Conventions

1. **Follow Next.js 16 Patterns**
   - Consult `node_modules/next/dist/docs/` before modifying Next.js configuration, routing, layouts, or metadata.
   - Keep `RootLayout` typed with `LayoutProps<"/">`, and preserve `cacheComponents` / `partialPrefetching` compatibility in `next.config.ts`.

2. **Server Components by Default**
   - Author components as React Server Components unless browser state, DOM refs, effects, or event handlers are required.
   - Currently, `"use client"` is used only in `Navbar.tsx`, `NightGlowSection.tsx`, `SixExpressionsSection.tsx`, and `NewsletterSection.tsx`.

3. **Data & Content Separation**
   - Keep structured copy, navigation links, collection items, watch expressions, and testimonials in `src/data/home.ts` using exported TypeScript interfaces (`CollectionWatch`, `ExpressionWatch`, `TestimonialItem`, `FooterLink`, `NavExploreItem`) and `SCREAMING_SNAKE_CASE` constants.
   - Avoid hardcoding repeated item lists directly inside JSX.

4. **Visual & Code Styling**
   - Follow [STYLE.md](./STYLE.md) for all color tokens, typography scales, container widths, section spacing, interactive states, and component naming/export conventions.
   - Prefer `@theme inline` Tailwind utilities (`bg-brand-gold`, `hover:bg-brand-gold-hover`, `text-brand-muted`, `bg-surface-card`, `bg-surface-newsletter`, `bg-surface-footer`, `outline-brand-gold`) over hardcoded hex values or ad-hoc CSS files.

5. **Accessibility & Media**
   - Preserve semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and heading hierarchy (`h1` in `HeroSection`, `h2` per major section).
   - Provide `aria-label` / `aria-labelledby`, `aria-expanded`, `aria-pressed`, and `aria-selected` on interactive menus, toggles, and tabs.
   - Ensure keyboard focus rings (`focus-visible:outline-2 ...`) are present on every interactive control, and support `Escape` + outside-click dismissal on dropdown menus.
   - Use `next/image` with explicit `width`/`height` or `fill` + `sizes` inside a `relative` container. Mark purely decorative images/icons with `alt=""` and `aria-hidden="true"`.
   - When adding or editing image paths in `src/data/home.ts`, ensure matching assets exist in `public/images/`.

6. **Preserve Auto-Generated Blocks**
   - Never remove or edit the `<!-- BEGIN:nextjs-agent-rules -->` or `<!-- BEGIN:nextjs-agent-upgrade -->` sections at the top of this file.
