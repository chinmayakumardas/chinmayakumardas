import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RiArrowLeftLine } from "react-icons/ri";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { work, workIndex } from "@/content/work";

type WorkDetailProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [
    ...work.map(({ id }) => ({ slug: id })),
    ...workIndex.map(({ slug }) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = work.find(({ id }) => id === slug);
  const indexedProject = workIndex.find((item) => item.slug === slug);
  return { title: project?.title ?? indexedProject?.title ?? "Project" };
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const project = work.find(({ id }) => id === slug);
  const indexedProject = workIndex.find((item) => item.slug === slug);
  if (!project && !indexedProject) notFound();
  const title = project?.title ?? indexedProject?.title ?? notFound();
  const description = project?.description
    ?? (indexedProject ? `${indexedProject.category} · ${indexedProject.year}` : undefined)
    ?? notFound();

  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-layout-gap py-section">
        <Link href="/work" className="inline-flex min-h-9 w-fit items-center gap-2 text-small text-sky-muted transition-colors hover:text-sky-ink focus-visible:rounded-sm">
          <RiArrowLeftLine aria-hidden="true" className="action-icon" /> All work
        </Link>
        <header className="grid max-w-prose gap-3">
          <p className="text-small font-semibold uppercase tracking-[.14em] text-sky-muted">Case study</p>
          <h1 className="text-h1 text-sky-ink">{title}</h1>
          <p className="text-body text-sky-muted">{description}</p>
        </header>
        {project && (
          <div className="surface-sky relative aspect-[4/3] overflow-hidden rounded-panel p-2 sm:aspect-[16/9] sm:p-3">
            <Image src={project.image} alt={`${project.title} project preview`} fill priority sizes="(min-width: 82rem) 78rem, calc(100vw - 2rem)" className="rounded-[calc(var(--radius-panel)-.25rem)] object-cover" />
          </div>
        )}
      </main>
    </>
  );
}
