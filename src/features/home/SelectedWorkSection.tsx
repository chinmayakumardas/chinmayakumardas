import Image from "next/image";
import Link from "next/link";
import { RiArrowRightUpLine } from "react-icons/ri";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { work } from "@/content/work";

export function SelectedWorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="page-shell scroll-mt-6 pt-[clamp(1.5rem,4vw,3rem)] pb-0">
      <h2 id="work-title" className="mb-7 text-h1 text-sky-ink sm:mb-10">Selected work</h2>
      <div className="surface-sky rounded-panel p-panel-inset">
        <TooltipProvider delayDuration={350}>
          <div className="grid gap-layout-gap md:grid-cols-2">
            {work.map((project, index) => (
              <Tooltip key={project.id}>
                <TooltipTrigger asChild>
                  <Link
                    href={`/work/${project.id}`}
                    aria-label={`${project.title} case study`}
                    className="scroll-reveal group block min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <article>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-background">
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          loading={index === 0 ? "eager" : "lazy"}
                          sizes="(min-width: 82rem) 38rem, (min-width: 48rem) calc(50vw - 3rem), calc(100vw - 2rem)"
                          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                        />
                      </div>
                      <h3 className="mt-4 text-h3">{project.title}</h3>
                      <p className="mt-1 text-small text-muted-foreground text-pretty">{project.description}</p>
                    </article>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>{project.title}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
        <Button asChild effect="dither" variant="outline" size="sm" className="mt-5 min-h-control rounded-full">
          <Link href="/work">All Work <RiArrowRightUpLine aria-hidden="true" className="action-icon" /></Link>
        </Button>
      </div>
    </section>
  );
}
