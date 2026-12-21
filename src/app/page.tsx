import { ArrowUpRight } from "lucide-react";
import { RouteLink } from "@/components/effects/RouteEntrance";
import { Button } from "@/components/ui/button";
import { Hero } from "@/features/home/Hero";

export default function Home() {
  return (
    <main>
      <Hero>
        <h1 className="max-w-[15ch] text-display text-balance">
          I’m Chinmaya Kumar. <span className="text-muted-foreground">I build for the web.</span>
        </h1>
        <Button asChild effect="dither" variant="outline" className="mx-auto w-fit rounded-full">
          <RouteLink href="/about">About <ArrowUpRight aria-hidden="true" className="size-3.5" /></RouteLink>
        </Button>
      </Hero>
    </main>
  );
}
