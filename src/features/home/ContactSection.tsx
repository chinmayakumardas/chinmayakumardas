
import Link from "next/link";
import { RiArrowRightUpLine, RiCalendarCheckLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { CalBookingEmbed } from "@/features/home/CalBookingEmbed";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="home-contact-title" className="page-shell pb-section text-foreground">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-7 sm:gap-10">
        <h2 id="home-contact-title" className="text-h1 text-sky-ink">Contact me</h2>
        <div className="overflow-hidden rounded-panel border border-sky-ink/10 bg-contact shadow-panel">
          <div className="flex flex-col gap-4 border-b border-sky-ink/10 p-panel-inset md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="grid size-control shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <RiCalendarCheckLine aria-hidden="true" className="size-5" />
              </span>
              <div>
                <h3 className="text-h3 text-sky-ink">Book a 1:1 with me</h3>
                <p className="text-small text-sky-muted">Pick a date and time below, or contact me if you prefer to write.</p>
              </div>
            </div>
            <Button asChild effect="dither" className="w-full rounded-full md:w-auto">
              <Link href="/contact">Contact me <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
            </Button>
          </div>
          <CalBookingEmbed />
        </div>
      </div>
    </section>
  );
}
