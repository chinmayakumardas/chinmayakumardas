import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/features/home/Hero";
import { SelectedWork } from "@/features/home/SelectedWork";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SelectedWork />
      </main>
    </>
  );
}
