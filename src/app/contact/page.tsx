import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto grid min-h-[calc(100svh-var(--site-header-height))] w-full max-w-portfolio items-center px-page-gutter py-12">
        <section aria-labelledby="contact-title" className="surface-sky w-full max-w-2xl rounded-panel p-panel-inset">
          <h1 id="contact-title" className="text-editorial-title">Get in touch</h1>
          <p className="mt-4 max-w-prose text-editorial-body text-muted-foreground">
            Email me about frontend roles or freelance website projects.
          </p>
          <Button asChild effect="dither" variant="outline" className="mt-6 h-auto max-w-full rounded-full py-2 whitespace-normal">
            <a href={`mailto:${site.email}`}>
              <span className="wrap-anywhere">{site.email}</span>
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </Button>
        </section>
      </main>
    </>
  );
}
