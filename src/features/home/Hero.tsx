import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";

const stack = ["React", "Next.js", "TypeScript", "Tailwind", "Motion"] as const;

export function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="grid min-h-[calc(100svh-var(--site-header-height))] place-items-center px-page-gutter py-[clamp(1.75rem,5vw,4rem)] text-center"
    >
      <div className="mx-auto grid w-full justify-items-center gap-5 sm:gap-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-sky-ink/10 bg-white/60 px-3.5 py-2 text-editorial-caption text-sky-ink shadow-sm backdrop-blur-sm">
          <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,.12)]" />
          Available for freelance &amp; SaaS builds
        </p>
        <h1 id="intro" className="max-w-display-copy text-display text-balance text-sky-ink">
          <span className="block font-medium">Chinmaya Kumar</span>
          <span className="block">Frontend Developer</span>
        </h1>
        <p className="max-w-[36ch] text-display-support text-pretty text-sky-muted">
          Design engineer helping SaaS founders turn ideas into high-craft web products.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button asChild effect="dither" className="rounded-full">
            <Link href="#work">View selected work</Link>
          </Button>
          <Button asChild effect="dither" variant="outline" size="sm" className="min-h-control rounded-full">
            <Link href="/contact">Book a call <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
          </Button>
        </div>
        <ul aria-label="Tools and technologies" className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-editorial-caption text-sky-muted">
          {stack.map((item, index) => (
            <li key={item} className="inline-flex items-center gap-3">
              {item}
              {index < stack.length - 1 && <span aria-hidden="true" className="text-sky-muted/70">·</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
