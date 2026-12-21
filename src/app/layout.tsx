import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GlobalDither } from "@/components/dither/DitherTransition";
import { RouteEntrance } from "@/components/effects/RouteEntrance";
import { ScrollProvider } from "@/components/ScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Chinmaya Kumar,Frontend Developer,Design Engg", template: "%s · Chinmaya Kumar" },
  description: "The portfolio of Chinmaya Kumar, a frontend developer based in Bhubaneswar, India.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={GeistSans.variable}>
        <ScrollProvider>
          <RouteEntrance>
            <GlobalDither />
            {children}
          </RouteEntrance>
        </ScrollProvider>
      </body>
    </html>
  );
}
