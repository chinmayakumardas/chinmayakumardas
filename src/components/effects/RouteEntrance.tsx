"use client";

import Link from "next/link";
import { ViewTransition, type ComponentProps, type ReactNode } from "react";
import "./route-transition.css";

export function RouteEntrance({ children }: { children: ReactNode }) {
  return (
    <ViewTransition name="route-content" default="none" update="route-change">
      <div className="relative isolate min-h-svh w-full bg-background">{children}</div>
    </ViewTransition>
  );
}

export function RouteLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} />;
}
