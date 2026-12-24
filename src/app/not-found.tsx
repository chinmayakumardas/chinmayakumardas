import { RiArrowLeftLine } from "react-icons/ri";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main data-not-found className="page-shell grid min-h-svh place-items-center py-section text-center">
      <div className="grid justify-items-center gap-3">
        <h1 className="grid gap-1">
          <span className="text-editorial-numeral tabular-nums">404</span>
          <span className="text-editorial-subheading">Page not found.</span>
        </h1>
        <Button asChild effect="dither" size="sm" variant="outline" className="rounded-full">
          <Link href="/"><RiArrowLeftLine aria-hidden="true" className="action-icon" /> Back to home</Link>
        </Button>
      </div>
    </main>
  );
}
