import { ArrowLeft } from "lucide-react";
import { RouteLink } from "@/components/effects/RouteEntrance";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center px-6 py-12 text-center">
      <div className="grid justify-items-center gap-3">
        <h1 className="grid gap-1 font-medium">
          <span className="text-5xl leading-none tracking-tight sm:text-6xl">404</span>
          <span className="text-lg tracking-tight">Page not found.</span>
        </h1>
        <Button asChild effect="dither" size="sm" variant="outline" className="rounded-full">
          <RouteLink href="/"><ArrowLeft aria-hidden="true" className="size-3.5" /> Back to home</RouteLink>
        </Button>
      </div>
    </main>
  );
}
