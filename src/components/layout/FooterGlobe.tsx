"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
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
  const [hasEntered, setHasEntered] = useState(false);
  const [ready, setReady] = useState(false);
  const showPreview = useCallback(() => setReady(false), []);
  const showGlobe = useCallback(() => setReady(true), []);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setHasEntered(true);
    }, { rootMargin: "160px" });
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
    <div className="mx-auto min-w-0 w-full max-w-[34rem]">
      <div ref={container} className="relative isolate aspect-square w-full" data-globe-ready={ready}>
        {!ready && <Image src="/images/globe-preview.svg" alt="" fill loading="eager" className="pointer-events-none [mask-image:linear-gradient(to_bottom,black_64%,transparent_96%)]" />}
        {hasEntered && (
          <div className="absolute inset-0">
            <GlobeBoundary onFailure={showPreview}>
              <Globe active={visible} onReady={showGlobe} />
            </GlobeBoundary>
          </div>
        )}
      </div>
      <div className="relative mx-auto -mt-5 flex w-fit max-w-full items-center gap-3 rounded-xl border border-white/15 bg-night-panel/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-mt-7 sm:px-4">
        <Image src="/images/india-flag.svg" alt="" width={24} height={16} className="shrink-0 rounded-[2px] shadow-sm" />
        <span className="text-editorial-small text-night-muted">Bhubaneswar, India</span>
      </div>
    </div>
  );
}
