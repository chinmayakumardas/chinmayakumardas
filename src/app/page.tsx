import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/features/home/Hero";
import { HomeSections } from "@/features/home/HomeSections";
import { SelectedWork } from "@/features/home/SelectedWork";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SelectedWork />
        <HomeSections />
      </main>
    </>
  );
}
