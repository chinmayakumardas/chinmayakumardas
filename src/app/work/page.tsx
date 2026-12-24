import type { Metadata } from "next";
import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { workIndex } from "@/content/work";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-shell py-section">
        <h1 className="text-editorial-title text-sky-ink">Selected work</h1>
        <ul className="mt-section-gap border-b border-dashed border-sky-ink/30">
          {workIndex.map(({ slug, title, category, year }) => (
            <li key={slug} className="border-t border-dashed border-sky-ink/30">
              <Link href={`/work/${slug}`} prefetch={false} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-sm py-5 sm:py-7">
                <div>
                  <h2 className="text-editorial-heading text-sky-ink group-hover:text-primary motion-safe:transition-colors">{title}</h2>
                  <p className="mt-1 text-editorial-small text-sky-muted">{category} · {year}</p>
                </div>
                <span className="grid size-control place-items-center rounded-full border border-sky-ink/25 text-sky-ink group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground motion-safe:transition-colors">
                  <RiArrowRightUpLine aria-hidden="true" className="action-icon" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
