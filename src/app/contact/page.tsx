import type { Metadata } from "next";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-section-gap py-section">
        <section aria-labelledby="contact-title" className="surface-sky w-full max-w-2xl rounded-panel p-panel-inset">
          <h1 id="contact-title" className="text-editorial-title">Get in touch</h1>
          <p className="mt-4 max-w-prose text-editorial-body text-muted-foreground">
            Email me about frontend roles or freelance website projects.
          </p>
          <Button asChild effect="dither" variant="outline" className="mt-6 h-auto min-h-control max-w-full rounded-full py-2 whitespace-normal">
            <ExternalLink href={`mailto:${site.email}`}>
              <span className="wrap-anywhere">{site.email}</span>
              <ArrowUpRight aria-hidden="true" className="action-icon" />
            </ExternalLink>
          </Button>
        </section>
      </main>
    </>
  );
}
