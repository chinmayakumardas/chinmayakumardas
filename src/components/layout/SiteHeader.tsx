"use client";

import { RiArrowRightUpLine } from "react-icons/ri";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function SiteHeader() {
  const router = useRouter();

  return (
    <header className="page-shell flex min-h-(--site-header-height) items-center justify-between gap-2 py-3 sm:gap-4">
     
<button
  type="button"
  onClick={() => router.push("/")}
  aria-label={`${site.name} — Home`}
  className="group flex cursor-pointer flex-col items-start text-left"
>
  <span className="text-2xl font-bold leading-none tracking-[-0.07em] sm:text-3xl">
    chinmaya
    <span className="text-primary">.</span>
  </span>

  <span className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
    Design Engineer
  </span>
</button>
      <div className="flex shrink-0 items-center gap-4">
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 md:flex"
        >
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
          className="min-h-control rounded-full"
        >
          <Link href="/contact">
            Contact <RiArrowRightUpLine aria-hidden="true" className="action-icon" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
