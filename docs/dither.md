# Dither backgrounds

The root layout mounts ordered dither once with the fixed morning palette. Lenis updates before the renderer draws on the shared animation frame. Use `DitherTransition` for explicit choices. Supported effects are `ordered` and `pixel-reveal`.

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

Give the section content or an explicit height. The background stays within that section.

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
<footer className="relative isolate">
  <DitherTransition scope="section" effect="ordered" palette="dusk" />
  <p>Footer content</p>
</footer>
```

Available palettes are `morning`, `noon`, `afternoon`, `dusk`, and `night`. Palette changes on scroll are opt-in. Add `scroll` to move from the selected palette toward night as the page scrolls. The rest of the site keeps its own background settings.

## Disable interactions

```tsx
<DitherTransition scope="viewport" effect="ordered" cursor={false} scroll={false} />
```

`cursor={false}` disables pointer lighting. `scroll={false}` keeps the selected palette and is the default.

## WebGL and CSS effects

The WebGL background in `src/components/dither` draws one low-resolution triangle and uses an ordered Bayer grid to quantize the procedural artwork. CSS scales the canvas with crisp pixels. `DitherTransition` owns canvas creation and cleanup through the shared renderer. Place it inside a page or section and use the existing root scroll provider. A CSS background remains available when WebGL is unavailable.

The heading, media, and action components use lightweight CSS stipple patterns. They run independently of WebGL and respect reduced motion. The media component adds a resolving texture over your own artwork. It works with images, illustrations, and videos.

## Hero and About headings

On the reference homepage, the opening type sits over a live background. Section headings, the About introduction, and project titles resolve from a pixel pattern into solid text. Use the same principle with your own type, layout, and copy. [Home](https://varunkhandelwal.in/) · [About](https://varunkhandelwal.in/about-me) · [Work detail](https://varunkhandelwal.in/accenture)

```tsx
import { DitherHeading } from "@/components/effects/DitherHeading";

<DitherHeading as="h1">Frontend developer</DitherHeading>
```

Choose `as="h2"` for a section such as Selected Work. The heading remains semantic and its text is rendered once.

## Work imagery

The reference work previews use coarse pixels and resolve into sharper imagery. Wrap original project media in `DitherMedia` for a texture that fades away as the image settles.

```tsx
import Image from "next/image";
import { DitherMedia } from "@/components/effects/DitherMedia";

<DitherMedia className="rounded-lg">
  <Image src="/images/my-project.webp" alt="Invoice screen" width={1200} height={800} />
</DitherMedia>
```

Use a source file that exists in `public/images`. Keep the image alt text and link semantics in your own project card. The CSS texture is an overlay. Use `DitherTransition` for actual four-tone WebGL artwork.

## Buttons and links

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

<Button asChild effect="dither" variant="outline" className="rounded-full">
  <Link href="/">Back to home</Link>
</Button>
```

Pass `effect="dither"` to a button or a button rendered as a link. On hover or keyboard focus, a dark Canvas 2D sweep crosses the button and reveals a light label behind its pixel edge. The sweep reverses on exit and settles immediately with reduced motion. Touch taps navigate immediately.

A plain `Button` renders a native button with `type="button"` by default. The sweep only changes its appearance. Use `onClick` in a Client Component for local actions, `type="submit"` for form submission, or `asChild` with `RouteLink` for internal navigation. Omit `effect` to use the standard styling.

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

## Hero typography and placement

The homepage uses Geist Sans and the shared `text-display` scale. In `src/app/globals.css`, each type token defines its size and line height, with tracking and weight where needed. Tailwind exposes the tokens as text utilities. [Homepage reference](https://varunkhandelwal.in/) · [Editorial reference](https://varunkhandelwal.in/accenture)

```tsx
import { Hero } from "@/features/home/Hero";

<Hero>
  <h1 className="max-w-[15ch] text-balance text-display">
    Your headline
  </h1>
</Hero>
```

Use `text-editorial-label` for metadata, `text-editorial-title` for page titles, `text-editorial-heading` for section headings, `text-editorial-lede` for summaries, and `text-editorial-body` for longer paragraphs.

The root layout wraps route content in a React ViewTransition. Use Next.js Link or RouteLink for internal navigation. The outgoing page recedes and the incoming page rises while the layout and dither canvas stay mounted. Reduced motion skips the animation. Background and motion styles live in component CSS Modules. The shared color, font, and motion tokens stay in `src/app/globals.css`.
