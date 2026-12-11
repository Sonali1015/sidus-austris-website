# Sidus Austris Design System

This guide documents the visual language and interface conventions used across the Sidus Austris website. Apply it consistently to new work while keeping page-specific layouts and responsive behavior intentional.

## Design Direction

- **Editorial luxury:** Use a dark, restrained canvas with premium product imagery and generous negative space.
- **Warm precision:** Reserve brushed-gold accents for emphasis, navigation, and interactive states.
- **Clear hierarchy:** Pair expressive serif headlines with readable sans-serif interface and body text.
- **Responsive by default:** Compose for narrow screens first, then enhance spacing and layout at wider breakpoints.

## Color Tokens

Theme variables are defined in `src/app/globals.css` under `@theme inline`.

| Token | Value | Intended use |
| --- | --- | --- |
| `brand-gold` | `#B59B76` | Primary accent, indicators, and action surfaces |
| `brand-gold-hover` | `#C6AD89` | Hover state for gold actions |
| `brand-muted` | `#7E7C76` | Secondary editorial text |
| `surface-card` | `#111111` | Dark card surfaces |
| `surface-newsletter` | `#2A2720` | Newsletter surface when used |
| `surface-footer` | `#0C0D0E` | Footer and dropdown surface when used |

Additional established surfaces include `bg-black` for the main canvas, `#080A0D` for dark image fallbacks, and white with opacity modifiers for text hierarchy. Prefer an existing token when it fits; use a one-off color only when the design specifically calls for it.

## Typography

Fonts are loaded in `src/app/layout.tsx` and exposed as `font-serif` and `font-sans`:

- **Cormorant Garamond:** display headlines, editorial statements, and selected product titles.
- **Poppins:** body copy, navigation, labels, and controls.

Use uppercase and modest letter spacing for editorial headings where appropriate. Body text should prioritize comfortable reading with regular or light weights and relaxed line-height. Scale long headings fluidly on small screens; avoid fixed sizes that cause wrapping or clipping.

## Layout and Responsive Behavior

### Shared container

Use the `Container` component (`src/components/ui/Container.tsx`) for consistent alignment. Its current gutters are 16px by default, 24px at `sm`, and 64px at `lg`, with a maximum width of 1440px.

### Breakpoints

- Start with a single-column mobile layout and comfortable vertical rhythm.
- Use `sm`, `md`, and `lg` utilities for deliberate layout changes, not just smaller typography.
- Keep mobile controls and text within the viewport; avoid fixed widths unless they are capped by a responsive maximum.
- Use grid tracks such as `minmax(0, 1fr)` to allow columns to shrink without causing horizontal overflow.
- Preserve desktop composition when adding mobile-specific adjustments.

### Spacing

Use generous spacing for editorial sections on large screens and reduce it at mobile sizes. Keep spacing relationships consistent within a page; avoid arbitrary margins that compensate for an incorrect layout structure.

Horizontal product or testimonial tracks may intentionally scroll. Use the existing `.no-scrollbar` utility when hiding the scrollbar, while retaining scrollability and clear affordances.

## Components and Interaction

- Reuse shared components from `src/components/ui/` and `src/components/layout/` before creating another variant.
- Keep repeated navigation, product, and content lists in typed modules under `src/data/`.
- Use sharp rectangular image cards and restrained circular or pill controls, following adjacent components.
- Make interactive elements keyboard accessible and provide visible `focus-visible` styles.
- Provide clear hover, pressed, expanded, selected, and status states where applicable.
- Ensure touch controls are comfortably targetable and do not rely on hover for essential information.
- Use Lucide React icons with the established light stroke treatment. Hide decorative icons from assistive technology.

## Images and Media

- Use `next/image` with explicit dimensions or `fill` inside a positioned container.
- Provide an accurate `sizes` value for responsive images.
- Use descriptive `alt` text for informative product and editorial images; use `alt=""` for decorative media.
- Check that image paths resolve to assets within `public/`.
- Use object positioning deliberately when cropping product or hero photography.

## Accessibility

- Preserve semantic page landmarks and a logical heading hierarchy.
- Give controls accessible names; use `aria-expanded`, `aria-pressed`, or `aria-selected` when they communicate state.
- Support keyboard interaction and visible focus, including for menus and disclosure controls.
- Maintain readable contrast for secondary copy and ensure content remains usable at narrow viewport widths.

## Code Style

- Keep reusable UI in named-export components; route files use Next.js route conventions.
- Use TypeScript interfaces for shared data and component props.
- Follow existing formatting and readable Tailwind utility ordering.
- Keep comments concise and limited to non-obvious behavior.
