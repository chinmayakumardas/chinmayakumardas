import { RiArrowRightUpLine } from "react-icons/ri";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="page-shell grid min-h-(--site-header-height) grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3 md:grid-cols-[1fr_auto_auto]">
      <Link href="/" aria-label={`${site.name} — Home`} className="group flex shrink-0 flex-col items-start text-left">
        <span className="text-2xl font-bold leading-none tracking-[-0.07em] sm:text-3xl">
          chinmaya<span className="text-primary">.</span>
        </span>
        <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Design Engineer
        </span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex md:col-start-2 md:row-start-1">
        {site.navigation.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            className="inline-flex min-h-control cursor-pointer items-center rounded-sm px-3 action-type hover:text-primary motion-safe:transition-colors motion-safe:duration-(--motion-fast)"
          >
            {label}
          </Link>
        ))}
      </nav>
      <Button
        asChild
        effect="dither"
        size="sm"
        variant="outline"
        className="min-h-control rounded-full md:col-start-3 md:inline-flex"
      >
        <Link href="/contact">
          Contact <RiArrowRightUpLine aria-hidden="true" className="action-icon" />
        </Link>
      </Button>
    </header>
  );
}
