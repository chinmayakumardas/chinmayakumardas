import { PageSurface } from "@/components/layout/PageSurface";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <PageSurface>
        <article className="max-w-prose prose-flow">
          <h1 className="text-editorial-title text-balance">About me</h1>
          <p className="max-w-prose text-editorial-lede text-muted-foreground">
            I’m Chinmaya Kumar, a frontend developer based in Bhubaneswar. I’m interested in how typography,
            motion, and responsive layouts can make an interface easier to use.
          </p>
          <Button asChild effect="dither" variant="outline" className="mt-6 rounded-full">
            <Link href="/"><ArrowLeft aria-hidden="true" className="action-icon" /> Back to home</Link>
          </Button>
        </article>
      </PageSurface>
    </>
  );
}
