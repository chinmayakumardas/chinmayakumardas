# Responsive implementation notes

Shared breakpoints, tokens, page patterns, and component guidance are documented in [design-system.md](./design-system.md). Keep this file focused on verification for this project.

## Pages and special layouts

- Home hero: content-driven below `lg`; viewport-height minimum from `lg`.
- Home portrait: centered and capped while stacked; photo-left/content-right from `md`.
- Selected work: one column below `md`, two columns from `md`.
- Approach: stacked through `lg`; three columns from `xl`.
- Home contact booking: full-width Cal embed with provider small-screen slot mode and a scrollable frame.
- Contact page: copy and form stack through tablet; two columns from `lg`.
- Footer: stacked through tablet; two columns from `lg`.

## Verification checklist

- Check 360px, 390px, 640px, 768px, 900px, 1024px, 1280px, and 1920px.
- Confirm there is no horizontal page scrolling and long text wraps without clipping.
- Check the mobile menu with keyboard and touch input.
- Check the Selected Work grid and About portrait around the `md` breakpoint.
- Check Cal at narrow mobile, wide mobile, and tablet widths, including its slot list and booking form.
- Check footer columns and globe sizing around `lg`.
- Verify visible focus, 44px controls, 200% zoom, and reduced-motion behavior.
