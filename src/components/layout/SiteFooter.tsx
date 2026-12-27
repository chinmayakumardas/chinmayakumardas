import { RiFileTextLine, RiGithubFill, RiInstagramLine, RiLinkedinBoxFill } from "react-icons/ri";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { site } from "@/content/site";
import { DitherBackground } from "@/components/dither/Background";
import { FooterGlobe } from "./FooterGlobe";
import { FooterMessageCard } from "./FooterMessageCard";

const footerSocials = [
  { label: "LinkedIn", icon: RiLinkedinBoxFill },
  { label: "GitHub", icon: RiGithubFill },
  { label: "Instagram", icon: RiInstagramLine },
] as const;

export function SiteFooter() {
  return (
    <footer data-dither-night className="relative isolate grid min-h-[78svh] items-center overflow-hidden py-section text-night-ink">
      <DitherBackground palette="night" cursor={false} static />
      <div aria-hidden="true" className="footer-sky-fallback" />
      <div className="page-shell">
        <div className="grid items-center gap-layout-gap md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] md:gap-12">
          <div className="scroll-reveal z-10 grid min-w-0 justify-items-start gap-5 sm:gap-6">
            <h2 className="text-h1 text-balance">
              <span className="block">Crafting thoughtful</span>
              <span className="block">interfaces &amp; frontend</span>
              <span className="block">systems.</span>
            </h2>
            <div className="grid gap-2.5">
              <p className="text-small text-night-muted">Explore my work or socials</p>
              <nav aria-label="Social profiles and resume" className="flex flex-wrap gap-x-5 gap-y-1">
                <TooltipProvider delayDuration={350}>
                  {footerSocials.map(({ label, icon: Icon }) => {
                    const profile = site.socialLinks.find((item) => item.label === label);
                    if (!profile) return null;
                    return (
                      <Tooltip key={label}>
                        <TooltipTrigger asChild>
                          <ExternalLink href={profile.href} className="inline-flex min-h-control items-center gap-2 text-small text-night-ink/90 transition-colors hover:text-night-action focus-visible:rounded-sm">
                            <Icon aria-hidden="true" className="size-[1.05rem] shrink-0 text-night-muted" />
                            {label}
                          </ExternalLink>
                        </TooltipTrigger>
                        <TooltipContent>Open</TooltipContent>
                      </Tooltip>
                    );
                  })}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <ExternalLink href={site.resumeUrl} className="inline-flex min-h-control items-center gap-2 text-small text-night-ink/90 transition-colors hover:text-night-action focus-visible:rounded-sm">
                        <RiFileTextLine aria-hidden="true" className="size-[1.05rem] shrink-0 text-night-muted" />
                        Resume
                      </ExternalLink>
                    </TooltipTrigger>
                    <TooltipContent>Open</TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </nav>
            </div>
            <FooterMessageCard />
          </div>
          <div className="mx-auto w-full max-w-[21rem] sm:max-w-[25rem] md:max-w-[29rem] lg:max-w-[32rem]">
            <FooterGlobe />
          </div>
        </div>
        <p className="mt-6 text-small text-night-muted">© {site.copyrightYear} Chinmaya Kumar</p>
      </div>
    </footer>
  );
}
