# Responsive system for the whole website
Stack: Next.js App Router, TypeScript, Tailwind CSS, shadcn/ui.
Keep the current design and large-screen look. Reuse existing code.
No new libraries without asking.

## Rules
- Mobile first. md = tablet, lg = laptop, xl = desktop.
- One shared Container (max width + side padding) and Section (vertical space).
- Headings use clamp() with rem + vw. Body text is at least 1rem.
- No fixed page or card widths. Heights follow content.
- Full-screen height only from lg, and only for the hero.
- Images use next/image with an aspect ratio and correct sizes.
- Embeds fit their parent and can scroll. Wide tables scroll inside a wrapper.
- Touch targets are about 44px. Nothing works by hover alone.
- No horizontal page scroll from 360px to 1920px.

## Phases
1. Audit every route and list responsive problems. Change nothing.
2. Foundation: tokens, Container, Section.
3. Header, mobile menu, footer.
4. Shared blocks: hero, card grid, media, embed, forms, tables, dialogs.
5. Pages, one at a time, including empty, loading, error and 404 states.
6. Check keyboard use, 200% zoom, reduced motion, lint, types and build.

After each phase: list changed files and what you could not verify, then stop.