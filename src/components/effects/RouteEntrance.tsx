"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import "./route-transition.css";

export function RouteEntrance({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} name="route-content" default="none" share="route-change">
      <div className="min-h-svh">{children}</div>
    </ViewTransition>
  );
}
