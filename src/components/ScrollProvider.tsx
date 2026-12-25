"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import type Lenis from "lenis";

type FrameListener = (delta: number) => void;
type Subscribe = (listener: FrameListener) => () => void;

const FrameContext = createContext<Subscribe | null>(null);

export function useScrollFrames() {
  const subscribe = useContext(FrameContext);
  if (!subscribe) throw new Error("Scroll effects require ScrollProvider.");
  return subscribe;
}

export function ScrollProvider({ children }: { children: ReactNode }) {
  const listeners = useRef(new Set<FrameListener>());
  const subscribe = useCallback<Subscribe>((listener) => {
    listeners.current.add(listener);
    return () => { listeners.current.delete(listener); };
  }, []);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const pointer = matchMedia("(hover: hover) and (pointer: fine)");
    const lerp = Number(getComputedStyle(document.documentElement).getPropertyValue("--wheel-lerp"));
    let lenis: Lenis | undefined;
    let request = 0;
    let previous = 0;
    let revision = 0;

    function schedule() {
      if (!request && motion.matches && !document.hidden) request = requestAnimationFrame(frame);
    }

    function frame(now: number) {
      request = 0;
      const delta = previous ? Math.min(40, now - previous) : 16;
      previous = now;
      lenis?.raf(now);
      listeners.current.forEach((listener) => listener(delta));
      schedule();
    }

    function syncFrame() {
      cancelAnimationFrame(request);
      request = 0;
      previous = 0;
      schedule();
    }

    async function syncWheel() {
      const current = ++revision;
      lenis?.destroy();
      lenis = undefined;
      syncFrame();
      if (!motion.matches || !pointer.matches) return;

      try {
        const { default: SmoothScroll } = await import("lenis");
        if (current !== revision) return;
        lenis = new SmoothScroll({ autoRaf: false, smoothWheel: true, syncTouch: false, lerp });
      } catch {
        // Native scrolling remains available.
      }
    }

    motion.addEventListener("change", syncWheel);
    pointer.addEventListener("change", syncWheel);
    document.addEventListener("visibilitychange", syncFrame);
    void syncWheel();

    return () => {
      revision++;
      cancelAnimationFrame(request);
      lenis?.destroy();
      motion.removeEventListener("change", syncWheel);
      pointer.removeEventListener("change", syncWheel);
      document.removeEventListener("visibilitychange", syncFrame);
    };
  }, []);

  return <FrameContext.Provider value={subscribe}>{children}</FrameContext.Provider>;
}
