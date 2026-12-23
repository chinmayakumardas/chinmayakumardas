"use client";

import { ArrowUpRight, MapPin } from "lucide-react";
import dynamic from "next/dynamic";
import { ExternalLink } from "@/components/ui/ExternalLink";
import Image from "next/image";
import { site } from "@/content/site";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const Globe = dynamic(() => import("@/components/ui/globe").then((module) => module.Globe), { ssr: false });

class GlobeBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFailure();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function FooterGlobe() {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const showPreview = useCallback(() => setReady(false), []);
  const showGlobe = useCallback(() => setReady(true), []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "160px" });
    observer.observe(element);
    element.addEventListener("webglcontextlost", showPreview, true);
    element.addEventListener("webglcontextrestored", showGlobe, true);
    return () => {
      observer.disconnect();
      element.removeEventListener("webglcontextlost", showPreview, true);
      element.removeEventListener("webglcontextrestored", showGlobe, true);
    };
  }, [showGlobe, showPreview]);

  return (
    <div className="mx-auto min-w-0 w-full max-w-[30rem]">
      <div ref={container} className="relative isolate aspect-square w-full" data-globe-ready={ready}>
        {!ready && <Image src="/images/globe-preview.svg" alt="" fill className="pointer-events-none" />}
        <div className="absolute inset-0">
          <GlobeBoundary onFailure={showPreview}>
            <Globe active={visible} onReady={showGlobe} />
          </GlobeBoundary>
        </div>

      </div>
      <ExternalLink
        href={`https://www.google.com/maps/search/?api=1&query=${site.location.lat}%2C${site.location.lng}`}
        aria-label={`Open ${site.location.name} on Google Maps (opens in a new tab)`}
        className="group mx-auto block w-fit rounded-sm"
      >
        <span className="flex flex-wrap items-center justify-center gap-2 text-center action-type text-night-muted group-hover:text-night-ink">
          <MapPin aria-hidden="true" className="action-icon" />
          {site.location.name}
          <Image src="/images/india-flag.svg" alt="" width={24} height={16} className="shrink-0 rounded-xs" />
          <ArrowUpRight aria-hidden="true" className="action-icon" />
        </span>
      </ExternalLink>
    </div>
  );
}
