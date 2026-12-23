import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { FooterGlobe } from "./FooterGlobe";

const socialIcons = {
  LinkedIn: { icon: FaLinkedinIn, color: "text-[#5cafff]" },
  Instagram: { icon: FaInstagram, color: "text-[#ed75b0]" },
  X: { icon: FaXTwitter, color: "text-white" },
  GitHub: { icon: FaGithub, color: "text-[#c9b5f3]" },
  WhatsApp: { icon: FaWhatsapp, color: "text-[#25d366]" },
};

export function SiteFooter() {
  return (
    <footer data-dither-night className="relative isolate grid min-h-[58svh] items-center py-section text-night-ink lg:min-h-[66svh]">
      <div aria-hidden="true" className="footer-sky-fallback" />
      <div className="page-shell grid items-center gap-section-gap lg:gap-y-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="grid min-w-0 justify-items-start gap-content-gap">
          <h2 className="text-footer-title">Let’s <span className="text-night-muted">talk.</span></h2>
          <p className="max-w-sm text-editorial-lede text-night-muted">
            I build frontend interfaces for SaaS products and websites for small teams.
          </p>
          <Button asChild effect="dither" variant="night" className="rounded-full">
            <Link href="/contact">Contact us <ArrowUpRight aria-hidden="true" className="action-icon" /></Link>
          </Button>
          <ul aria-label="Social profiles" className="flex flex-wrap gap-2">
            {site.socialLinks.map(({ label, href }) => {
              const { icon: Icon, color } = socialIcons[label];
              return (
                <li key={href}>
                  <Button asChild variant="iconLink" size="icon" className="rounded-full bg-night-panel hover:bg-night">
                    <ExternalLink href={href} aria-label={`${label} (opens in a new tab)`} title={label}>
                      <Icon aria-hidden="true" className={`size-5 ${color}`} />
                    </ExternalLink>
                  </Button>
                </li>
              );
            })}
          </ul>
        </div>
        <FooterGlobe />
        <p className="text-editorial-caption text-night-muted md:col-span-2">
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
