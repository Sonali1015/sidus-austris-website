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

Sidus Austris is a responsive marketing and product showcase website for an Australian-inspired timepiece brand. The application presents the brand story, watch collections, product details, and customer support information.

## Technology

- **Framework:** Next.js 16.5 App Router with `cacheComponents` and `partialPrefetching`
- **UI:** React 19.3
- **Language:** TypeScript 5 with strict checking and the `@/*` path alias
- **Styling:** Tailwind CSS 4; shared theme tokens are defined in `src/app/globals.css`
- **Typography:** Cormorant Garamond and Poppins via `next/font/google`
- **Icons:** Lucide React
- **Quality tools:** ESLint 10 and TypeScript

## Project Structure

```text
public/
├── icons/                  # Brand marks and interface imagery
└── images/                 # Page, collection, and product photography
src/
├── app/                    # App Router routes, root layout, and global styles
├── components/
│   ├── contact/            # Contact form
│   ├── home/               # Homepage editorial and product sections
│   ├── layout/             # Shared navigation and footer
│   ├── products/           # Product showcase and details
│   ├── shop/               # Shop catalog
│   └── ui/                 # Shared primitives
└── data/                   # Typed page, product, FAQ, and policy content
```

### Routes

| Route | Purpose |
| --- | --- |
| `/` | Brand homepage |
| `/about` | Brand story and craftsmanship |
| `/shop` | Watch catalog |
| `/products/[slug]` | Individual watch details |
| `/contact` | Contact information and enquiry form |
| `/faq` | Frequently asked questions |
| `/privacy` | Privacy policy |

## Development Commands

```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

The development server is available at `http://localhost:3000` by default. Run focused lint checks for changed files during iteration, then run `npm run lint` and `npx tsc --noEmit` before completing code changes. If a repository-wide lint failure is unrelated to the change, report it rather than broadening the task.

## Implementation Guidance

1. **Use current Next.js guidance.** Before changing Next.js routing, layouts, metadata, or configuration, consult the relevant guide in `node_modules/next/dist/docs/`. Preserve the existing root layout typing and Next.js configuration options unless the task specifically requires otherwise.
2. **Prefer Server Components.** Add `"use client"` only for browser state, event handlers, effects, or other client-only behavior. Keep client boundaries as small as practical.
3. **Keep content structured.** Reuse typed content modules in `src/data/` for repeated navigation, product, FAQ, and policy data rather than duplicating arrays in JSX.
4. **Follow the design system.** Use [STYLE.md](./STYLE.md) for responsive layout, visual tokens, typography, and interaction patterns. Prefer existing theme utilities over one-off values when a matching token exists.
5. **Preserve page scope.** Make focused changes to the requested route or component. Shared components can affect multiple routes; check their consumers before editing them.
6. **Maintain accessibility.** Use semantic landmarks and heading order, meaningful labels, keyboard-operable controls, visible focus states, and descriptive image alternatives. Mark decorative media appropriately.
7. **Use optimized media.** Use `next/image` with explicit dimensions or `fill` in a positioned container, and provide appropriate `sizes`. Confirm referenced assets exist under `public/`.
8. **Validate changes.** Run the smallest relevant checks first, then lint and type-check the project. Build when the change affects routing, configuration, or production compilation.

## Code Conventions

- Use named exports for reusable components and default exports for route modules.
- Use PascalCase for component files and types, camelCase for functions and modules, and `SCREAMING_SNAKE_CASE` for shared data constants.
- Preserve strict typing; prefer explicit interfaces and guards over unsafe casts.
- Follow the repository's existing formatting and readable Tailwind class conventions.
- Keep comments limited to non-obvious intent.

## Generated Guidance

The Next.js agent rules and upgrade reminder blocks at the top of this file are generated by the installed Next.js tooling. Do not remove or edit those blocks.
