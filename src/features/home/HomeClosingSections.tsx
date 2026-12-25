import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { RiArrowRightUpLine, RiCheckLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { CalBookingEmbed } from "@/features/home/CalBookingEmbed";
import { site } from "@/content/site";

const whatsapp = site.socialLinks.find(({ label }) => label === "WhatsApp");

const approach = [
  {
    number: "01",
    label: "Clarity",
    title: "Map the task",
    description: "I follow the main path through a product to find friction, missing states, and the information people need.",
  },
  {
    number: "02",
    label: "Interface",
    title: "Design the decisions",
    description: "I shape hierarchy and behavior together, so layouts, forms, and feedback stay easy to understand.",
  },
  {
    number: "03",
    label: "Frontend",
    title: "Make it hold up",
    description: "I build reusable React and Next.js UI, then check keyboard use, mobile layouts, and performance.",
  },
] as const;

export function HomeClosingSections() {
  return (
    <>
      <section aria-labelledby="approach-title" className="page-shell py-section">
        <div className="grid gap-7 sm:gap-10">
          <h2 id="approach-title" className="text-h1 text-sky-ink">Approach</h2>
          <ol className="surface-sky grid divide-y divide-sky-ink/10 rounded-panel p-panel-inset xl:grid-cols-3 xl:divide-x xl:divide-y-0" role="list">
            {approach.map(({ number, label, title, description }) => (
              <li key={number} className="scroll-reveal grid content-start py-5 first:pt-0 last:pb-0 xl:px-5 xl:py-2 xl:first:pl-0 xl:last:pr-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-h2 tabular-nums text-sky-ink/20">{number}</span>
                  <span className="text-small font-semibold uppercase tracking-[.14em] text-sky-muted">{label}</span>
                </div>
                <h3 className="mt-3 text-h3 text-sky-ink">{title}</h3>
                <p className="mt-2 text-body text-sky-muted">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" aria-labelledby="home-contact-title" className="page-shell pt-0 pb-section text-sky-ink">
        <div className="grid gap-5 sm:gap-7">
          <h2 id="home-contact-title" className="text-h1 text-sky-ink">Contact me</h2>
          <div className="surface-sky rounded-panel">
            <div className="grid xl:grid-cols-2">
              <div className="grid content-between gap-8 p-panel-inset sm:p-8 xl:min-h-[38rem] xl:p-10">
                <div className="grid justify-items-start gap-4 sm:gap-5">
                  <h3 className="max-w-[16ch] text-h2 text-balance text-sky-ink">Got a SaaS product or website to ship?</h3>
                  <p className="max-w-[38ch] text-body text-sky-muted">
                    Tell me what you&apos;re building and where you need a hand. Start with a project note or pick a time.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Button asChild effect="dither" className="rounded-full">
                      <Link href="/contact">Start a project <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
                    </Button>
                    {whatsapp && (
                      <TooltipProvider delayDuration={350}>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button asChild effect="dither" variant="outline" size="sm" className="min-h-control rounded-full border-sky-ink/15 bg-card/60 text-sky-ink hover:bg-card hover:text-sky-ink">
                              <ExternalLink href={whatsapp.href}><FaWhatsapp aria-hidden="true" className="action-icon text-action-whatsapp" /> WhatsApp</ExternalLink>
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Chat with me on WhatsApp</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                </div>
                <div className="grid gap-3 border-t border-sky-ink/10 pt-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="text-small font-medium text-sky-ink">15-minute intro call</p>
                    <span className="rounded-full border border-sky-ink/10 bg-card/55 px-2.5 py-1 text-small text-sky-muted">Online</span>
                  </div>
                  <ul className="grid gap-2 text-small text-sky-muted" role="list">
                    <li className="flex items-start gap-2"><RiCheckLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-ink/60" />Scope, timeline, and technical feasibility</li>
                    <li className="flex items-start gap-2"><RiCheckLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-ink/60" />UI/UX and frontend direction</li>
                    <li className="flex items-start gap-2"><RiCheckLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-ink/60" />Clear next steps for the work</li>
                  </ul>
                </div>
              </div>
              <div className="min-w-0 border-t border-sky-ink/10 bg-card/45 sm:min-h-[40rem] xl:min-h-[42rem] xl:border-l xl:border-t-0">
                <div className="sm:h-[40rem] sm:min-h-[40rem] xl:h-[42rem] xl:min-h-[42rem]">
                  <CalBookingEmbed />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
