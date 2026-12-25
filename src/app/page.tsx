import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroSection } from "@/features/home/HeroSection";
import { SelectedWorkSection } from "@/features/home/SelectedWorkSection";
import { AboutSection } from "@/features/home/AboutSection";
import { ApproachSection } from "@/features/home/ApproachSection";
import { ContactSection } from "@/features/home/ContactSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <SelectedWorkSection />
        <AboutSection />
        <ApproachSection />
        <ContactSection />
      </main>
    </>
  );
}
