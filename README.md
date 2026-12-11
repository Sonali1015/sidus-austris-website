# Sidus Austris

A responsive brand and product showcase website for Sidus Austris, an Australian-inspired timepiece brand. The site presents the brand story, watch collections, product details, and customer support information.

## Overview

- Editorial homepage with responsive product and brand sections
- Brand story and craftsmanship page
- Watch catalog and individual product detail pages
- Contact form, frequently asked questions, and privacy policy
- Shared responsive navigation and footer

## Technology

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- ESLint

## Getting Started

Install the project dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint across the project |
| `npx tsc --noEmit` | Check TypeScript without emitting files |

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage |
| `/about` | Brand story and craftsmanship |
| `/shop` | Watch catalog |
| `/products/[slug]` | Product detail page |
| `/contact` | Contact information and enquiry form |
| `/faq` | Frequently asked questions |
| `/privacy` | Privacy policy |

## Repository Layout

```text
public/
├── icons/                  # Brand marks and icon assets
└── images/                 # Editorial, collection, and product photography
src/
├── app/                    # Routes, root layout, and global styles
├── components/
│   ├── contact/            # Contact form
│   ├── home/               # Homepage sections
│   ├── layout/             # Shared navigation and footer
│   ├── products/           # Product showcase and details
│   ├── shop/               # Shop catalog
│   └── ui/                 # Shared interface primitives
└── data/                   # Typed content for pages and products
```

## Project Guidance

- [AGENTS.md](./AGENTS.md) contains repository-specific engineering and contribution guidance.
- [STYLE.md](./STYLE.md) documents the visual system, responsive layout, accessibility, and component conventions.

When contributing, keep changes focused, preserve existing page behavior, use the shared design tokens and components, and validate changes with ESLint and TypeScript.
