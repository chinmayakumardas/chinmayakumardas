# Dither backgrounds

The root layout mounts ordered dither once, starting in the morning palette. Lenis updates before the renderer draws on the shared animation frame. Use `DitherTransition` for explicit choices. Supported effects are `ordered` and `pixel-reveal`.

## Default

```tsx
export default function Page() {
  return <main>Page content</main>;
}
```

## Entire page

```tsx
import { DitherTransition } from "@/components/dither/DitherTransition";

export default function Page() {
  return (
    <main>
      <DitherTransition scope="viewport" effect="pixel-reveal" />
      <h1>Page title</h1>
    </main>
  );
}
```

The viewport uses the root background host and restores ordered dither when the page leaves. Two canvases can briefly overlap during a crossfade.

## Specific section

```tsx
<section className="relative isolate">
  <DitherTransition scope="section" effect="pixel-reveal" />
  <h2>Section title</h2>
</section>
```

Give the section content or an explicit height. The background stays within that section. A section-level Pixel Reveal starts the first time it enters the viewport.

## Switch dynamically

In a Client Component, import `useState` from React and update the effect prop on the same instance.

```tsx
const [effect, setEffect] = useState<"ordered" | "pixel-reveal">("ordered");

return (
  <section className="relative isolate">
    <DitherTransition effect={effect} />
    <button type="button" onClick={() => setEffect(effect === "ordered" ? "pixel-reveal" : "ordered")}>
      Switch effect
    </button>
  </section>
);
```

The old canvas stays visible until the new one draws. Set `--dither-transition-ms` and `--reveal-duration-ms` in `src/app/globals.css`. Reduced motion skips the fade and shows Pixel Reveal fully open.

## Choose a palette for a section

```tsx
<footer data-dither-night className="min-h-svh">
  <p>Footer content</p>
</footer>
```

On the shared footer, the single viewport canvas reaches the night palette as the footer approaches. This keeps the cloud movement continuous. A static night background is used when WebGL or motion is unavailable. The viewport blends directly from morning to night. Noon, afternoon, and dusk remain in the global CSS as reserved palettes. Pass `scroll` to an explicit effect to blend toward night over the full page scroll.

## Disable interactions

```tsx
<DitherTransition scope="viewport" effect="ordered" cursor={false} scroll={false} />
```

`cursor={false}` disables pointer lighting. `scroll={false}` keeps both the selected palette and the cloud position independent of scrolling. This is the default for explicitly mounted effects. Reduced motion pauses the scroll-driven effect.

## WebGL and CSS effects

The WebGL background in `src/components/dither` draws one low-resolution triangle and uses an ordered Bayer grid to quantize the procedural artwork. CSS scales the canvas with crisp pixels. `DitherTransition` owns canvas creation and cleanup through the shared renderer. Place it inside a page or section and use the existing root scroll provider. Static morning and night snapshots of the ordered shader paint before WebGL initializes. Keep the files in `public/images/dither` in sync with the opening shader palette and composition when changing either. Explicit effect changes still crossfade between mounted canvases.

## Buttons and links

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

<Button asChild effect="dither" variant="outline" className="rounded-full">
  <Link href="/">Back to home</Link>
</Button>
```

Pass `effect="dither"` to a button or a button rendered as a link. On hover or keyboard focus, a dark Canvas 2D sweep crosses the button and reveals a light label behind its pixel edge. The sweep reverses on exit and settles immediately with reduced motion. Touch taps navigate immediately.

A plain `Button` renders a native button with `type="button"` by default. The sweep only changes its appearance. Use `onClick` in a Client Component for local actions, `type="submit"` for form submission, or `asChild` with `Link` for internal navigation. Omit `effect` to use the standard styling.

```tsx
<Button effect="dither" onClick={clearFilters}>Clear filters</Button>

<Button effect="dither" onClick={() => dialogRef.current?.showModal()}>
  Open details
</Button>
<dialog ref={dialogRef} aria-label="Details">
  <p>Details go here.</p>
  <form method="dialog">
    <Button type="submit">Close</Button>
  </form>
</dialog>

<Button effect="dither" popoverTarget="filters">Show filters</Button>
<div id="filters" popover="auto">Filter options</div>
```

For an existing dialog primitive, use its trigger with `asChild` and put the `Button` inside it. The shared button forwards the trigger's event handlers, ref, and accessibility attributes. Keep the label to text and icons so the decorative light copy stays inert.

### Tune the button sweep

Edit the global tokens in `src/app/globals.css`.

| Token | Current value | Controls |
| --- | --- | --- |
| `--action-sweep-in-ms` | `540` | How long the fill takes to enter |
| `--action-sweep-out-ms` | `400` | How long the fill takes to retreat |
| `--action-sweep-fill` | `#171e38` | Dark fill behind the label |
| `--action-sweep-glint` | `#737fa8` | Accent pixels in the fill |
| `--action-sweep-foreground` | `var(--primary-foreground)` | Label and icon color over the fill |

Use plain numbers for the timing tokens. Keep the foreground and fill legible together. For a one-off treatment, override the same tokens on the button with Tailwind custom properties, for example `className="rounded-full [--action-sweep-in-ms:680]"`.

### Preview the 404 button

Open an unused path such as `/404` on the running site. Next.js shows the fallback from `src/app/not-found.tsx` when a URL has no matching route. Hover **Back to home**, move the pointer away, then press Tab to check the keyboard sweep. Press Enter to check the return link. With reduced motion enabled, the colors switch instantly.

## Translucent panels

Use `className="surface-sky rounded-panel p-panel-inset"` on any section panel over the shared dither. The tint and gradient in `src/app/globals.css` let the moving pixels show through. Set the overall width and gutters with `mx-auto w-full max-w-portfolio px-page-gutter`.

## Global typography

Headings H1 through H6 inherit the shared type roles. Use page-shell for consistent gutters, py-section for section spacing, and prose-flow for reading layouts. Components may choose a different type role without changing the semantic heading level.

Geist Sans is loaded in the root layout. The Tailwind type presets in `src/app/globals.css` define size, leading, tracking, and weight for each role. Apply them to the semantic element your content needs.

| Utility | Use |
| --- | --- |
| `text-display` | Homepage headline |
| `text-editorial-title` | Page and major section titles |
| `text-editorial-heading` | Section headings |
| `text-editorial-subheading` | Card and article subheadings |
| `text-editorial-lede` | Introductory paragraphs |
| `text-editorial-body` | Default reading text |
| `text-editorial-small` | Controls and secondary text |
| `text-editorial-caption` | Figure captions and notes |
| `text-editorial-label` | Metadata and short labels |
| `text-editorial-numeral` | Large numbers, paired with `tabular-nums` where alignment matters |

The display roles scale with the viewport. The Hero pairs `text-display` with `max-w-display-copy` and `text-balance` to keep the centered headline readable. The Hero and Selected Work are in `src/features/home`, and project copy lives in `src/content/work.ts`. The cover photos are illustrative. [Typography reference](https://varunkhandelwal.in/)

The root layout wraps route content in a React ViewTransition. Use Next.js Link for internal navigation. Only pathname changes share the route transition. The footer and background sit outside the animated route content. A small Bayer pixel grid covers the outgoing page and reveals the incoming page across the full route area. Reduced motion skips the animation. The shared motion tokens stay in `src/app/globals.css`.

## Local development

Run `npm run dev` to start Next.js with Turbopack on port 3000. Tailwind uses the same PostCSS configuration in development and production.

On a fresh checkout, run `npx next typegen` before running TypeScript on its own. Next.js generates `next-env.d.ts` and the route declarations.

If a manifest rename fails on Windows, check for another development server using the same checkout. Review `.next/dev/logs/next-development.log` and, for a Turbopack panic, the `next-panic-*.log` file reported in the terminal. Keep `.next` in place while development is running. The same `EPERM` was observed in a standalone Node.js rename probe under `.next/dev/server`, so use the paths and timestamps in the logs when investigating file access.

The footer globe is an on-demand adaptation of the [Aceternity Globe](https://ui.aceternity.com/components/github-globe). It loads with the footer and animates near the viewport. Dragging pauses automatic rotation, and the gold marker identifies Bhubaneswar. The country outlines come from [World GeoJSON](https://github.com/johan/world.geo.json).

Footer social destinations and the copyright year live in src/content/site.ts.
