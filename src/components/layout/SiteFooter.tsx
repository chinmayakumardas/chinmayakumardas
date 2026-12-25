import { RiArrowRightUpLine, RiGithubFill, RiInstagramFill, RiLinkedinBoxFill, RiTwitterXFill, RiWhatsappFill } from "react-icons/ri";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/content/site";
import { FooterGlobe } from "./FooterGlobe";

const socialIcons = {
  LinkedIn: RiLinkedinBoxFill,
  Instagram: RiInstagramFill,
  X: RiTwitterXFill,
  GitHub: RiGithubFill,
  WhatsApp: RiWhatsappFill,
};

const socialColors = {
  LinkedIn: "#0A66C2",
  Instagram: "#E4405F",
  X: "#F2F3F8",
  GitHub: "#F2F3F8",
  WhatsApp: "#25D366",
};

export function SiteFooter() {
  return (
    <footer data-dither-night className="relative isolate grid min-h-[58svh] items-center py-section text-night-ink lg:min-h-[66svh]">
      <div aria-hidden="true" className="footer-sky-fallback" />
      <div className="page-shell grid items-center gap-section-gap md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="scroll-reveal grid min-w-0 justify-items-start gap-content-gap">
          <h2 className="text-footer-title text-balance">Have a project <span className="text-night-muted">in mind?</span></h2>
          <p className="max-w-[42ch] text-pretty text-editorial-lede text-night-muted">
            Tell me what you’re building. I design and develop frontend experiences for SaaS products and small teams.
          </p>
          <Button asChild effect="dither" variant="night" className="rounded-full">
            <Link href="/contact">Get in touch <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
          </Button>
          <TooltipProvider delayDuration={350}>
            <ul aria-label="Social profiles" className="flex flex-wrap gap-2">
              {site.socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label];
                return (
                  <li key={href}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button asChild variant="iconLink" size="icon" className="motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">
                          <ExternalLink href={href} aria-label={`${label} (opens in a new tab)`}>
                            <Icon aria-hidden="true" className="size-6" style={{ color: socialColors[label] }} />
                          </ExternalLink>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{label}</TooltipContent>
                    </Tooltip>
                  </li>
                );
              })}
            </ul>
          </TooltipProvider>
        </div>
        <FooterGlobe />
        <p className="text-editorial-small font-medium text-night-muted md:col-span-2">
          @{site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
