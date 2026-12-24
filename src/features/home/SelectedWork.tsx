import Image from "next/image";
import { work } from "@/content/work";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="page-shell scroll-mt-6 py-section">
      <h2 id="work-title" className="mb-7 text-editorial-title text-sky-ink sm:mb-10">Selected work</h2>
      <div className="surface-sky rounded-panel p-panel-inset">
        <div className="grid gap-section-gap md:grid-cols-2">
          {work.map((project, index) => (
            <article key={project.id} className="scroll-reveal group min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-background">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(min-width: 78rem) 34rem, (min-width: 48rem) 50vw, 100vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                />
              </div>
              <h3 className="mt-4 text-editorial-subheading">{project.title}</h3>
              <p className="mt-1 text-editorial-small text-muted-foreground text-pretty">{project.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
