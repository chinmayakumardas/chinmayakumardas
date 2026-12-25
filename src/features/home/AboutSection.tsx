import Image from "next/image";
import Link from "next/link";
import { RiArrowRightUpLine, RiCodeSSlashLine, RiDownloadLine } from "react-icons/ri";
import { SiClaude, SiFigma, SiGithub, SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { homeAbout } from "@/content/home";
import { site } from "@/content/site";

const toolIcons: Record<(typeof homeAbout.tools)[number], IconType> = {
  Figma: SiFigma,
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  Tailwind: SiTailwindcss,
  Claude: SiClaude,
  Codex: RiCodeSSlashLine,
  GitHub: SiGithub,
};

const toolColors: Record<(typeof homeAbout.tools)[number], string> = {
  Figma: "var(--tool-figma)",
  React: "var(--tool-react)",
  "Next.js": "var(--tool-nextjs)",
  TypeScript: "var(--tool-typescript)",
  Tailwind: "var(--tool-tailwind)",
  Claude: "var(--tool-claude)",
  Codex: "var(--tool-codex)",
  GitHub: "var(--tool-github)",
};

export function AboutSection() {
  return (
      <section id="about" aria-labelledby="home-about-title" className="page-shell pt-[clamp(1.5rem,4vw,3rem)] pb-section">
        <div className="grid w-full gap-7 sm:gap-10">
          <h2 id="home-about-title" className="text-h1 text-sky-ink">About me</h2>
          <div className="surface-sky grid items-start gap-6 rounded-panel p-panel-inset md:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-layout-gap">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs self-start overflow-hidden rounded-lg bg-primary/10 md:mx-0 md:max-w-none lg:row-span-2">
              <Image
                src="/images/chinmaya-profile.webp"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 36vw, 20rem"
                className="object-cover object-center"
              />
            </div>
            <div className="grid min-w-0 content-start gap-6">
              <p className="text-body text-sky-ink leading-7">{homeAbout.intro}</p>
              <div className="grid gap-3">
                <h3 className="text-body text-sky-muted">Skills</h3>
                <ul className="flex flex-wrap gap-2" role="list">
                  {homeAbout.skills.map((skill) => (
                    <li key={skill} className="rounded-full border border-sky-ink/10 bg-card/55 px-3.5 py-2 text-body text-sky-ink">{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid min-w-0 content-start gap-6 md:col-span-2 lg:col-span-1 lg:col-start-2">
              <div className="grid gap-3">
                <h3 className="text-body text-sky-muted">Experience</h3>
                <dl className="divide-y divide-sky-ink/10 border-y border-sky-ink/10">
                  {homeAbout.experience.map(({ area, work, period }) => (
                    <div key={area} className="grid gap-1.5 py-4 text-body md:grid-cols-[minmax(0,1.2fr)_minmax(0,.9fr)_auto] md:items-center md:gap-3 lg:grid-cols-1 lg:gap-1.5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,.9fr)_auto] xl:items-center xl:gap-3">
                      <dt className="font-medium text-sky-ink">{area}</dt>
                      <dd className="text-sky-muted">{work}</dd>
                      <dd className="tabular-nums text-sky-muted md:text-right lg:text-left xl:text-right">{period}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="grid gap-3">
                <h3 className="text-body text-sky-muted">Daily tool stack</h3>
                <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4" role="list">
                  {homeAbout.tools.map((tool) => {
                    const Icon = toolIcons[tool];
                    return (
                      <li key={tool} className="inline-flex min-w-0 items-center gap-2.5 text-body text-sky-ink">
                        <Icon aria-hidden="true" className="size-6 shrink-0" style={{ color: toolColors[tool] }} />
                        <span className="truncate">{tool}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button asChild effect="dither" className="rounded-full">
                  <Link href="/about">Know More <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
                </Button>
                <Button asChild effect="dither" variant="outline" size="sm" className="min-h-control rounded-full">
                  <ExternalLink href={site.resumeUrl}>Resume <RiDownloadLine aria-hidden="true" className="action-icon" /></ExternalLink>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
