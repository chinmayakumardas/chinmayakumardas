import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="page-shell flex min-h-(--site-header-height) items-center justify-between gap-2 py-3 sm:gap-4">
      <Link href="/" className="min-w-0 rounded-sm text-editorial-small font-semibold sm:text-editorial-subheading">
        {site.name}
      </Link>
      <div className="flex shrink-0 items-center gap-4">
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {site.navigation.map(({ label, href }) => (
            <Link key={href} href={href} className="inline-flex min-h-control items-center rounded-sm px-3 action-type hover:text-primary">
              {label}
            </Link>
          ))}
        </nav>
        <Button asChild effect="dither" size="sm" variant="outline" className="min-h-control rounded-full">
          <Link href="/contact">
            Contact <ArrowUpRight aria-hidden="true" className="action-icon" />
          </Link>
        </Button>
      </div>
    </header>
  );
}
