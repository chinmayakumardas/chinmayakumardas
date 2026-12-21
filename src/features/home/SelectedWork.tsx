import Image from "next/image";
import { work } from "@/content/work";

export function SelectedWork({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto w-full max-w-portfolio scroll-mt-6 px-page-gutter pt-8 pb-16 sm:pt-12 sm:pb-24">
      <Heading id="work-title" className="mb-7 text-editorial-title text-sky-ink sm:mb-10">Selected work</Heading>
      <div className="surface-sky rounded-panel p-panel-inset">
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {work.map((project) => (
            <article key={project.id} className="group min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-background">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width: 78rem) 34rem, (min-width: 48rem) 50vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                />
              </div>
              <h3 className="mt-4 text-editorial-subheading">{project.title}</h3>
              <p className="mt-1 text-editorial-small text-muted-foreground">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
