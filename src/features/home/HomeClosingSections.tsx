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
          <h2 id="approach-title" className="text-editorial-title text-sky-ink">Approach</h2>
          <ol className="surface-sky grid divide-y divide-sky-ink/10 rounded-panel p-panel-inset md:grid-cols-3 md:divide-x md:divide-y-0" role="list">
            {approach.map(({ number, label, title, description }) => (
              <li key={number} className="scroll-reveal grid content-start py-5 first:pt-0 last:pb-0 md:px-5 md:py-2 md:first:pl-0 md:last:pr-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-editorial-numeral tabular-nums text-sky-ink/20">{number}</span>
                  <span className="text-editorial-label text-sky-muted">{label}</span>
                </div>
                <h3 className="mt-3 text-editorial-subheading text-sky-ink">{title}</h3>
                <p className="mt-2 text-editorial-body text-sky-muted">{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" aria-labelledby="home-contact-title" className="page-shell pt-0 pb-section text-sky-ink">
        <div className="grid gap-5 sm:gap-7">
          <h2 id="home-contact-title" className="text-editorial-title text-sky-ink">Contact me</h2>
          <div className="surface-sky overflow-hidden rounded-panel">
            <div className="grid lg:grid-cols-2">
              <div className="grid content-between gap-8 p-panel-inset sm:p-8 lg:min-h-[38rem] lg:p-10">
                <div className="grid justify-items-start gap-4 sm:gap-5">
                  <h3 className="max-w-[16ch] text-editorial-heading text-balance text-sky-ink">Got a SaaS product or website to ship?</h3>
                  <p className="max-w-[38ch] text-editorial-lede text-sky-muted">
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
                            <Button asChild effect="dither" variant="outline" size="sm" className="min-h-control rounded-full border-sky-ink/15 bg-white/60 text-sky-ink hover:bg-white hover:text-sky-ink">
                              <ExternalLink href={whatsapp.href}><FaWhatsapp aria-hidden="true" className="action-icon text-[#25D366]" /> WhatsApp</ExternalLink>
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
                    <p className="text-editorial-small font-medium text-sky-ink">15-minute intro call</p>
                    <span className="rounded-full border border-sky-ink/10 bg-white/55 px-2.5 py-1 text-editorial-caption text-sky-muted">Online</span>
                  </div>
                  <ul className="grid gap-2 text-editorial-small text-sky-muted" role="list">
                    <li className="flex items-start gap-2"><RiCheckLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-ink/60" />Scope, timeline, and technical feasibility</li>
                    <li className="flex items-start gap-2"><RiCheckLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-ink/60" />UI/UX and frontend direction</li>
                    <li className="flex items-start gap-2"><RiCheckLine aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sky-ink/60" />Clear next steps for the work</li>
                  </ul>
                </div>
              </div>
              <div className="min-h-[42rem] min-w-0 border-t border-sky-ink/10 bg-white/45 lg:border-l lg:border-t-0">
                <div className="h-[42rem] min-h-[42rem] overflow-hidden sm:h-[44rem] sm:min-h-[44rem] lg:h-[38rem] lg:min-h-[38rem]">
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
