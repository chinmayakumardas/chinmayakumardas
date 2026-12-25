import type { Metadata } from "next";
import Image from "next/image";
import { RiArrowRightUpLine } from "react-icons/ri";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/button";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { work } from "@/content/work";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-section py-section">
        <section aria-labelledby="about-title" className="grid items-start gap-layout-gap md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-layout-gap">
          <header className="grid content-start gap-3">
            <p className="text-small font-semibold uppercase tracking-[.14em] text-sky-muted">About</p>
            <h1 id="about-title" className="max-w-[10ch] text-h1 text-sky-ink">About me</h1>
          </header>
          <div className="max-w-prose prose-flow text-sky-muted">
            <p className="text-body text-sky-ink">I’m {site.name}, a frontend developer based in {site.location.name}.</p>
            <p>{about.focus}</p>
          </div>
        </section>

        <section aria-labelledby="gallery-title" className="grid gap-layout-gap">
          <header className="grid gap-2">
            <p className="text-small font-semibold uppercase tracking-[.14em] text-sky-muted">Selected projects</p>
            <h2 id="gallery-title" className="text-h1 text-sky-ink">Project gallery</h2>
          </header>
          <div className="grid gap-layout-gap sm:grid-cols-2 lg:grid-cols-3">
            {work.slice(0, 3).map(({ id, image, title }) => (
              <figure key={id} className="scroll-reveal grid min-w-0 gap-2">
                <div className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-background">
                  <Image src={image} alt="" fill sizes="(min-width: 78rem) 24rem, (min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]" />
                </div>
                <figcaption className="text-small text-sky-muted">{title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="project-details-title" className="grid items-start gap-layout-gap md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-layout-gap">
          <div className="grid justify-items-start gap-4">
            <p className="text-small font-semibold uppercase tracking-[.14em] text-sky-muted">Project inquiries</p>
            <h2 id="project-details-title" className="text-h1 text-sky-ink">What to share about your project</h2>
            <Button asChild effect="dither" variant="outline" className="rounded-full">
              <Link href="/contact">Get in touch <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
            </Button>
          </div>
          <dl className="divide-y divide-dashed divide-sky-ink/25 border-y border-dashed border-sky-ink/25">
            {about.projectDetails.map(({ label, description }) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="text-h3 text-sky-ink">{label}</dt>
                <dd className="text-body text-sky-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
    </>
  );
}
