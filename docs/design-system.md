# Design system and responsive pages

This project uses Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4. Shared design values are in `src/app/design-system.css`; global base styles and the dither fallback are in `src/app/globals.css`.

## Breakpoints

Use Tailwind's mobile-first breakpoints. Start with a single column and add columns only when the content has enough room.

| Prefix | Width | Use |
| --- | ---: | --- |
| none | under 640px | One-column content, compact navigation, full-width controls |
| `sm:` | 640px | Larger spacing and small two-column groups when their items remain readable |
| `md:` | 768px | Tablet layouts; two columns for content that fits at the lower edge of this range |
| `lg:` | 1024px | Laptop splits, the home portrait layout, and the two-column contact panel |
| `xl:` | 1280px | Wider layouts such as the three-column Approach section |

Do not add a column just because a breakpoint has been reached. Check the width left after page gutters, card padding, and gaps. Keep text and controls readable first.

## Layout tokens and utilities

- `page-shell` provides a centered container, the `82rem` maximum width, and the shared page gutter.
- `py-section` applies the shared fluid section spacing.
- `gap-layout-gap` applies the shared fluid layout gap.
- `p-panel-inset` applies the shared panel padding.
- `rounded-panel` uses the shared panel radius.
- `shadow-panel` uses the shared panel shadow.
- `surface-sky`, `surface-panel`, and `surface-night` are reusable surface treatments.

Use these utilities for page and panel layout instead of adding one-off page widths or repeated spacing values. Images should use a fluid container, an aspect ratio, and a `sizes` value that reflects their rendered width.

## Typography

Use the shared type scale:

| Utility | Use |
| --- | --- |
| `text-display` | Homepage hero headline |
| `text-h1` | Page titles and major section titles |
| `text-h2` | Section headings |
| `text-h3` | Card and supporting headings |
| `text-body` | Paragraphs and default content; minimum 1rem |
| `text-small` | Controls, metadata, and secondary copy |

The heading tokens use `clamp()` with rem and viewport values. Apply a type utility to the semantic heading element rather than using the utility to choose the element's meaning.

## Colors and motion

Use semantic Tailwind colors such as `text-sky-ink`, `text-sky-muted`, `bg-card`, `bg-primary`, and `border-border`. Theme values live in `:root` in `design-system.css`. Tool brand colors, availability status, WhatsApp accent, and globe colors are also stored there and referenced by components.

Use the existing `--motion-fast`, `--motion-ease`, route transition, and dither timing tokens. Add `motion-safe:` for decorative transitions and retain the reduced-motion rules in `globals.css`. Keep focus indicators visible; controls use the shared ring token.

## Shared components

- `SiteHeader` — desktop Work/About links, Contact action, and a native keyboard-operable mobile disclosure menu with Work, About, and Contact.
- `SiteFooter` — social links, resume link, email card, and responsive globe.
- `Button` — shared button and link styling. Small and default controls use the shared 44px height; disabled and focus-visible states are built in.
- `Input`, `Select`, and `Textarea` — share the `form-control` treatment, full available width, and invalid/focus states.
- `Alert` and `Tooltip` — shared feedback and supporting interaction primitives.
- `DitherBackground` and `ScrollProvider` — shared decorative background and wheel lifecycle. Keep them out of normal layout sizing and respect reduced motion.

Reuse these components before creating a new variant. Add a new visual variant to the existing component or tokens when it serves a repeated need.

## Responsive page patterns

### Hero

Keep the hero content-driven on mobile. Apply viewport height only at laptop widths and above:

```tsx
<section className="grid place-items-center px-page-gutter py-section text-center lg:min-h-[calc(100svh-var(--site-header-height))]">
  {/* hero content */}
</section>
```

### Card grid

Use one column by default and a two-column grid at `md` only when card text remains comfortable at 768px:

```tsx
<div className="grid gap-layout-gap md:grid-cols-2">
  {/* cards with min-w-0 and fluid images */}
</div>
```

If card copy becomes cramped at tablet widths, delay the two-column layout to `lg`.

### Portrait and content

Keep stacked imagery constrained and centered on small screens. At tablet widths, choose a ratio that gives the copy enough space. For the home About panel, the portrait stays left and uses the narrower column to preserve the existing large-screen composition.

```tsx
<div className="grid gap-layout-gap rounded-panel p-panel-inset md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
  <div className="relative mx-auto aspect-[4/5] w-full max-w-xs md:mx-0 md:max-w-none">
    {/* fill image with an accurate sizes attribute */}
  </div>
  <div className="min-w-0">{/* content */}</div>
</div>
```

### Embedded UI

Give embeds a fluid-width, `min-w-0` parent. Let the embed or its own frame scroll rather than clipping it with an outer `overflow-hidden`. Use a height that gives the embedded interface room to work, and enable its small-screen mode when the provider supports one.

## Adding a page

1. Add the route under `src/app/` and keep route-specific UI in `src/features/` when it has enough behavior or markup to merit a component.
2. Use `SiteHeader`, `page-shell`, and `py-section` so the page follows the shared frame.
3. Start with a single column. Add `sm:`, `md:`, `lg:`, or `xl:` only when the content works at the breakpoint's narrow edge.
4. Use the typography and surface utilities above. Keep content in `src/content/` when it is structured or reused.
5. Use `next/image` with an aspect ratio and an accurate `sizes` value for local or remote images.
6. Check keyboard focus, touch targets, reduced motion, and widths from 360px through 1920px. Run lint, `npx tsc --noEmit`, and `npm run build` before release.
