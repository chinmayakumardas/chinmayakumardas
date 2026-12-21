import { PageSurface } from "@/components/layout/PageSurface";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { RouteLink } from "@/components/effects/RouteEntrance";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageSurface className="grid content-center px-6 py-16 sm:px-10">
      <article className="mx-auto grid w-full max-w-2xl justify-items-start gap-5">
        <p className="text-editorial-label text-muted-foreground uppercase">Sample content</p>
        <h1 className="text-editorial-title text-balance">About me</h1>
        <p className="max-w-prose text-editorial-lede text-muted-foreground">
          I’m Chinmaya Kumar, a frontend developer based in Bhubaneswar. I’m interested in how typography,
          motion, and responsive layouts can make an interface easier to use.
        </p>
        <Button asChild effect="dither" variant="outline" className="rounded-full">
          <RouteLink href="/"><ArrowLeft aria-hidden="true" className="size-3.5" /> Back to home</RouteLink>
        </Button>
      </article>
    </PageSurface>
  );
}
