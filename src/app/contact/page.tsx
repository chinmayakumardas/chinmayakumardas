import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactForm } from "@/features/contact/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="page-shell py-section">
        <section aria-labelledby="contact-title" className="grid w-full items-start gap-section-gap md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="grid content-start justify-items-start gap-content-gap md:py-panel-inset">
            <h1 id="contact-title" className="text-editorial-title text-balance">Let’s talk about your project.</h1>
            <p className="max-w-[34ch] text-pretty text-editorial-lede text-sky-muted">
              Tell me what you’re building or the role you’re hiring for. I’ll reply by email.
            </p>
          </div>
          <ContactForm />
        </section>
      </main>
    </>
  );
}
