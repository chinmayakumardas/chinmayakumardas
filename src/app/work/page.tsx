import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SelectedWork } from "@/features/home/SelectedWork";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <SelectedWork heading="h1" />
      </main>
    </>
  );
}
