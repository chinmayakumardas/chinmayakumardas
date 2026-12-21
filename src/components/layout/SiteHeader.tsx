import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="mx-auto flex min-h-(--site-header-height) w-full max-w-portfolio items-center justify-between gap-4 px-page-gutter py-3">
      <Link href="/" className="rounded-sm text-editorial-small font-semibold sm:text-editorial-subheading">
        {site.name}
      </Link>
      <div className="flex shrink-0 items-center gap-4">
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {site.navigation.map(({ label, href }) => (
            <Link key={href} href={href} className="inline-flex min-h-11 items-center rounded-sm px-3 text-editorial-small font-medium underline-offset-4 ">
              {label}
            </Link>
          ))}
        </nav>
        <Button asChild effect="dither" size="sm" variant="outline" className="rounded-full">
          <Link href="/contact">
            Contact <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
