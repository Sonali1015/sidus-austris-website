# Sidus Austris — Design System & Code Style Guide

This document defines the visual design tokens, typography, layout patterns, and frontend code conventions used in `sidus-austris-website`.

---

## 1. Design Principles

- **Dark Luxury Editorial:** Deep obsidian and pure black canvases paired with warm brushed gold accents and crisp white typography.
- **High-Contrast Restraint:** Use muted warm gray (`#7E7C76`) and controlled white opacity steps for secondary narrative copy rather than introducing extra accent hues.
- **Architectural Precision:** Generous vertical breathing room (`py-24` to `py-32`), wide `1440px` editorial containers, sharp image cards, and deliberate circular or pill interactive controls.

---

## 2. Color Palette & Tokens

Tokens are declared in `src/app/globals.css` under `@theme inline` and applied across components.

### Surfaces & Backgrounds

| Token / Usage | Hex / Class | Where Used |
| --- | --- | --- |
| Primary Canvas | `#000000` (`bg-black`) | `body`, page wrapper, main editorial sections |
| Hero Fallback | `#080A0D` (`bg-[#080A0D]`) | `HeroSection` container behind full-bleed photo |
| Showcase Card Fallback | `#0B0C0E` (`bg-[#0B0C0E]`) | `NewCollectionSection` square cards |
| Ocean Feature Fallback | `#061322` (`bg-[#061322]`) | `SixExpressionsSection` backdrop fallback |
| `--color-surface-card` | `#111111` (`bg-[#111111]`) | `TestimonialsSection` article cards |
| `--color-surface-newsletter` | `#2A2720` (`bg-[#2A2720]`) | `NewsletterSection` full-width band |
| `--color-surface-footer` | `#0C0D0E` (`bg-[#0C0D0E]`) | `Footer`, `Navbar` dropdown panels (`bg-[#0C0D0E]/95`) |
| Light Form Surface | `#FFFFFF` (`bg-white`) | Newsletter email pill input |

### Brand Gold & Accent Colors

| Token / Usage | Hex / Class | Where Used |
| --- | --- | --- |
| `--color-brand-gold` | `#B59B76` | `ArrowCircleButton`, newsletter submit button, text selection (`selection:bg-[#B59B76]`), focus outlines |
| `--color-brand-gold-hover` | `#C6AD89` | Hover state for gold circular buttons |
| Header Trapezoid Gold | `#b89f7a` | `Navbar` right asymmetrical trapezoid and header focus outlines |
| Night Mode Indicator | `#C2A682` | `NightGlowSection` toggle dot when `isNight` is active |
| Status Feedback | `#DFD1BA` | Newsletter subscription confirmation message |

### Text & Opacity Hierarchy

- **Primary Ink:** `#FFFFFF` (`text-white`)
- **Editorial Muted Clause (`--color-brand-muted`):** `#7E7C76` (`text-[#7E7C76]`) — used in split-tone serif statements (`BrandPurposeSection`, `ClosingStatementSection`)
- **White Opacity Scale (on dark surfaces):**
  - `text-white/85`: dropdown menu items, `SixExpressionsSection` body copy
  - `text-white/80`: hero subtitle, expression counter, footer links
  - `text-white/75`: primary body paragraphs, testimonial quotes, section quote mark
  - `text-white/60`: footer tagline, testimonial subheading, card quote mark
  - `text-white/55`: footer copyright bar
  - `text-white/50`: testimonial timeframe caption
  - `text-white/45`: footer column labels (`EXPLORE`, `SUPPORT`)
- **Ink on Gold / White Surfaces:** `#111111` (`text-[#111111]`) for icon buttons; `text-neutral-900` and `placeholder:text-neutral-500` inside the newsletter input.

### Borders & Hairlines

- Card border: `border-white/[0.08]`
- Footer divider: `border-white/10`
- Dropdown menu border: `border-white/15`
- Interactive pill border: `border-white/25` (`hover:border-white/50`)
- Selected thumbnail tab: `border-white/45 bg-white/10 backdrop-blur-sm`
- Hairline dividers: `bg-white/40` (showcase counter rule), `bg-white/45` (header vertical separator)

---

## 3. Typography

Fonts are configured in `src/app/layout.tsx` using `next/font/google` and mapped in `src/app/globals.css`:

- **Display / Editorial Serif (`font-serif`):** `Cormorant Garamond` — weights `400`, `500`, `600` (`--font-cormorant-garamond`, fallback `Georgia, serif`)
- **UI / Body Sans (`font-sans`):** `Poppins` — weights `300`, `400`, `500`, `600` (`--font-poppins`, fallback `ui-sans-serif, system-ui, sans-serif`)

### Type Scale

| Role | Classes |
| --- | --- |
| Hero `h1` | `font-serif text-[56px] font-medium uppercase leading-[64px] tracking-[0.04em]` |
| Editorial Statement | `font-serif text-[32px] lg:text-[40px] font-semibold uppercase leading-[1.12] tracking-[0.01em]` (or `text-[30px] lg:text-[38px] leading-[1.2]`) |
| Section Heading (`h2`) | `font-serif text-[32px] lg:text-[36px] font-semibold uppercase tracking-[0.02em]` |
| Feature Heading (`Six Expressions`) | `font-serif text-[34px] lg:text-[40px] font-semibold uppercase leading-[1.08] tracking-[0.01em]` |
| Newsletter Heading (`h2`) | `font-serif text-[28px] lg:text-[32px] font-semibold uppercase tracking-[0.02em]` |
| Card / Watch Title | `font-serif text-[22px] font-medium tracking-[0.01em]` |
| Footer Wordmark | `font-serif text-[34px] font-medium uppercase tracking-[0.22em]` + `font-sans text-[10px] uppercase tracking-[0.28em]` |
| Navbar Link / Control | `font-sans text-[16px] font-semibold uppercase tracking-[0.04em]` |
| Section Eyebrow | `text-[13px] font-semibold uppercase tracking-[0.08em]` |
| Hero Subtitle | `font-sans text-[16px] font-normal leading-[28px]` |
| Body Copy | `text-[12px]` to `text-[12.5px] font-light leading-[1.65]` to `leading-[1.75]` |
| Footer Column Label | `text-[10px] font-medium uppercase tracking-[0.14em]` |
| Micro Copy / Input | `text-[10px]` to `text-[11.5px]` |

> **Convention:** Headings and editorial display copy use `uppercase` with tight-to-medium letter spacing (`tracking-[0.01em]` to `tracking-[0.04em]`). Body copy uses `font-light` (`300`) or `font-normal` (`400`) in `Poppins`.

---

## 4. Layout, Grid & Spacing

### Container

Use `Container` (`src/components/ui/Container.tsx`) for standard content alignment:

```tsx
<div className="mx-auto w-full max-w-[1440px] px-10 lg:px-16">
```

### Horizontal Bleed Tracks

For horizontal scroll rails (`NewCollectionSection`, `TestimonialsSection`) that align their left edge with `Container` and bleed to the right viewport edge on `lg+` screens:

- Apply `.no-scrollbar` (defined in `src/app/globals.css`) alongside `overflow-x-auto`.
- Use `pl-10 pr-10 lg:pl-[max(4rem,calc((100vw-1440px)/2+4rem))]` so cards start flush with the container grid.

### Section Vertical Padding

- **Standard Editorial Sections:** `py-28 lg:py-32` (`BrandPurposeSection`, `NightGlowSection`, `TestimonialsSection`)
- **Closing Statement:** `py-24 lg:py-28`
- **Showcase Track Section:** `py-20 lg:py-24` (`NewCollectionSection`)
- **Feature / Band Sections:** `py-16 lg:py-20` (`SixExpressionsSection`, `NewsletterSection`)
- **Footer:** `pt-16 pb-7`

### Header Geometry

- Fixed height `h-[74px]`, full width (`w-full`).
- Right utility block is `w-[416px] shrink-0` with an isolated background layer clipped via `clipPath: "polygon(0 0, 100% 0, 100% 100%, 44px 100%)"` so dropdown menus inside are never clipped.

---

## 5. Interactive Controls, Surfaces & Motion

- **Shape Language:**
  - Circular CTAs and pill forms: `rounded-full` (`ArrowCircleButton` supports `size="default"` at `62×62` and `size="lg"` at `90×90` with a `49×49` icon; newsletter submit is `h-9 w-9`).
  - Testimonial cards & expression tab thumbnails: `rounded-xl` (`108×108` on desktop for Six Expressions).
  - Collection showcase cards (`CollectionWatchCard` at `491×551` on desktop, `32px` `font-serif` `font-medium` title, 2-image hover crossfade) & mega-menu panels: sharp rectangular corners (`0px` radius).
- **Icons (`lucide-react`):**
  - Standard stroke width: `stroke-[1.75]` (`Search`, `User`, `ShoppingBag`, `ArrowUpRight`, `ArrowRight`).
  - Caret stroke width: `stroke-[2.25]` (`ChevronDown`).
  - Always pass `aria-hidden="true"` on decorative icons inside labeled buttons/links.
- **Transitions:**
  - Color/opacity/border transitions: `transition-colors`, `transition-opacity`, `duration-200` or `duration-300`.
  - Image hover zoom (`NewCollectionSection`): `transition-transform duration-500 ease-out group-hover:scale-[1.03]`.
  - `ArrowCircleButton` hover: `hover:scale-105 hover:bg-[#C6AD89]` with `group-hover:translate-x-0.5 group-hover:-translate-y-0.5` on the arrow icon.
- **Focus & Cursor States:**
  - Interactive `<button>` elements include `cursor-pointer`.
  - Every focusable element defines an explicit `focus-visible` ring:
    - On dark surfaces: `focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B59B76]` (or `#b89f7a` in the header).
    - On gold header surface: `focus-visible:outline-white`.
    - On white/gold newsletter controls: `focus-visible:outline-[#111111]`.

---

## 6. TypeScript & Component Conventions

- **Exports:** Use named exports for all UI, layout, and section components (`export function HeroSection()`). Reserve `export default` for Next.js route files (`layout.tsx`, `page.tsx`).
- **Naming:**
  - Component files: `PascalCase.tsx` (`BrandPurposeSection.tsx`, `ArrowCircleButton.tsx`).
  - Data modules: `camelCase.ts` (`src/data/home.ts`).
  - Data constants: `SCREAMING_SNAKE_CASE` (`NEW_COLLECTION_ITEMS`, `SIX_EXPRESSIONS`, `TESTIMONIALS`).
  - Prop & data interfaces: `PascalCase` (`CollectionWatch`, `ContainerProps`).
- **JSX & Tailwind Class Ordering:** Keep utility classes readable in a consistent flow:
  1. Layout & positioning (`relative`, `flex`, `grid`, `inset-0`, `z-10`)
  2. Sizing (`h-*`, `w-*`, `max-w-*`, `shrink-0`)
  3. Spacing (`m-*`, `p-*`, `gap-*`)
  4. Typography (`font-serif`, `text-[*]`, `font-*`, `uppercase`, `leading-*`, `tracking-*`)
  5. Colors & surfaces (`bg-*`, `text-*`, `border-*`, `rounded-*`, `shadow-*`)
  6. Motion & interaction (`transition-*`, `hover:*`, `focus-visible:*`, `cursor-pointer`)
- **Formatting:** Double quotes, semicolons, 2-space indentation, trailing commas in multiline objects/arrays/imports.
