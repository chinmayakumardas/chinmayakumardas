import Image from "next/image";
import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Button } from "@/components/ui/button";
import { expertise, homeAbout, services } from "@/content/home";
import { site } from "@/content/site";

export function HomeSections() {
  return (
    <>
      <section id="about" aria-labelledby="home-about-title" className="page-shell py-section">
        <div className="mx-auto grid max-w-4xl gap-content-gap">
          <h2 id="home-about-title" className="text-editorial-title text-sky-ink">About me</h2>
          <div className="grid items-start gap-content-gap rounded-panel border border-sky-ink/15 bg-background/85 p-panel-inset sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-64 self-start overflow-hidden bg-primary/10 sm:max-w-none">
              <Image
                src="/images/chinmaya-profile.webp"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 64rem) 21rem, (min-width: 40rem) 37vw, 16rem"
                className="object-contain object-bottom"
              />
            </div>
            <div className="grid min-w-0 gap-content-gap">
              <p className="text-editorial-body text-sky-ink">
                I’m {site.name}, a Design Engineer based in {site.location.name}, working at the intersection of design and frontend engineering.
              </p>
              <div>
                <h3 className="text-editorial-small text-sky-ink">Skills</h3>
                <ul className="mt-2 flex flex-wrap gap-2" role="list">
                  {homeAbout.skills.map((skill) => (
                    <li key={skill} className="rounded-full bg-primary/8 px-3 py-1 text-editorial-caption text-sky-ink">{skill}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-editorial-small text-sky-ink">Experience</h3>
                <dl className="mt-2 divide-y divide-sky-ink/15 border-y border-sky-ink/15">
                  {homeAbout.experience.map(({ area, work }) => (
                    <div key={area} className="grid gap-1 py-2.5 text-editorial-small sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] sm:gap-3">
                      <dt className="font-medium text-sky-ink">{area}</dt>
                      <dd className="text-sky-muted">{work}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="text-editorial-small text-sky-ink">Current focus</h3>
                <p className="mt-2 text-editorial-small text-sky-muted">
                  Accessible frontend systems and motion that helps people understand how an interface works.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild effect="dither" size="sm" className="rounded-full">
                  <Link href="/about">More about me <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
                </Button>
                <a href={`mailto:${site.email}?subject=R%C3%A9sum%C3%A9%20request`} className="rounded-sm px-2 py-2 text-editorial-small text-sky-ink underline underline-offset-4 hover:text-primary">
                  Request résumé
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" aria-labelledby="expertise-title" className="page-shell py-section">
        <h2 id="expertise-title" className="text-editorial-title text-sky-ink">Expertise</h2>
        <div className="mt-section-gap grid gap-content-gap md:grid-cols-3">
          {expertise.map(({ title, skills }) => (
            <div key={title} className="scroll-reveal border-t border-sky-ink/25 pt-5">
              <h3 className="text-editorial-heading text-sky-ink">{title}</h3>
              <ul className="mt-4 grid gap-1 text-editorial-body text-sky-muted" role="list">
                {skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="page-shell py-section">
        <div className="grid items-start gap-section-gap md:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)]">
          <h2 id="services-title" className="text-editorial-title text-sky-ink">Services</h2>
          <dl className="divide-y divide-sky-ink/25 border-y border-sky-ink/25">
            {services.map(({ title, description }) => (
              <div key={title} className="grid gap-2 py-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-content-gap">
                <dt className="text-editorial-subheading text-sky-ink">{title}</dt>
                <dd className="text-sky-muted">{description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" aria-labelledby="home-contact-title" className="page-shell grid min-h-[64svh] content-center py-section">
        <div className="grid justify-items-start gap-content-gap border-t border-sky-ink/25 pt-section-gap">
          <h2 id="home-contact-title" className="max-w-display-copy text-display text-balance text-sky-ink">Let&apos;s build something meaningful.</h2>
          <a href={`mailto:${site.email}`} className="wrap-anywhere rounded-sm text-editorial-lede text-sky-ink underline decoration-sky-ink/30 underline-offset-4 hover:text-primary">
            {site.email}
          </a>
          <div className="flex flex-wrap items-center gap-content-gap">
            <Button asChild effect="dither" variant="outline" className="rounded-full">
              <Link href="/contact">Get in touch <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
            </Button>
            <ul aria-label="Professional profiles" className="flex flex-wrap gap-x-5 gap-y-2 text-editorial-small" role="list">
              {site.socialLinks.filter(({ label }) => label === "LinkedIn" || label === "GitHub").map(({ label, href }) => (
                <li key={href}>
                  <ExternalLink href={href} aria-label={`${label} (opens in a new tab)`} className="rounded-sm text-sky-ink underline decoration-sky-ink/30 underline-offset-4 hover:text-primary">
                    {label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
