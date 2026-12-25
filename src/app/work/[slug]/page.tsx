import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RiArrowLeftLine } from "react-icons/ri";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { work } from "@/content/work";

type WorkDetailProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: WorkDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = work.find(({ id }) => id === slug);
  return { title: project?.title ?? "Project" };
}

export default async function WorkDetailPage({ params }: WorkDetailProps) {
  const { slug } = await params;
  const project = work.find(({ id }) => id === slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-content-gap py-section">
        <Link href="/work" className="inline-flex min-h-9 w-fit items-center gap-2 text-editorial-small text-sky-muted transition-colors hover:text-sky-ink focus-visible:rounded-sm">
          <RiArrowLeftLine aria-hidden="true" className="action-icon" /> All work
        </Link>
        <header className="grid max-w-prose gap-3">
          <p className="text-editorial-label text-sky-muted">Case study</p>
          <h1 className="text-editorial-title text-sky-ink">{project.title}</h1>
          <p className="text-editorial-lede text-sky-muted">{project.description}</p>
        </header>
        <div className="surface-sky relative aspect-[4/3] overflow-hidden rounded-panel p-2 sm:aspect-[16/9] sm:p-3">
          <Image src={project.image} alt="" fill priority sizes="(min-width: 78rem) 82rem, 100vw" className="rounded-[calc(var(--radius-panel)-.25rem)] object-cover" />
        </div>
      </main>
    </>
  );
}
