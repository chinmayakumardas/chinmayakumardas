"use client";

import { useEffect, useRef } from "react";
import styles from "./button.module.css";

const threshold = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export function ButtonDither() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const button = canvas.parentElement!;
    const context = canvas.getContext("2d");
    if (!context) return;

    const tokens = getComputedStyle(button);
    const cell = Number(tokens.getPropertyValue("--dither-cell"));
    const enterDuration = Number(tokens.getPropertyValue("--action-sweep-in-ms"));
    const exitDuration = Number(tokens.getPropertyValue("--action-sweep-out-ms"));
    const ink = tokens.getPropertyValue("--action-sweep-fill").trim();
    const glint = tokens.getPropertyValue("--action-sweep-glint").trim();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let hovering = matchMedia("(hover: hover)").matches && button.matches(":hover");
    let progress = 0;
    let target = 0;
    let frame = 0;
    let previous = 0;

    function paint() {
      if (!context) return;
      const { width, height } = canvas;
      context.clearRect(0, 0, width, height);
      const edgeWidth = Math.max(4, Math.round(width * 0.2));
      const eased = progress * progress * (3 - 2 * progress);
      const edge = eased * (width + edgeWidth);
      const labelEdge = Math.max(0, Math.min(width, edge - edgeWidth / 2));
      button.style.setProperty("--action-sweep-edge", width ? `${(labelEdge / width) * 100}%` : "0%");
      if (progress === 0) return;

      context.fillStyle = ink;
      const filled = Math.max(0, Math.floor(edge - edgeWidth));
      context.fillRect(0, 0, filled, height);
      for (let row = 0; row < height; row++) {
        for (let col = filled; col < Math.min(width, Math.ceil(edge)); col++) {
          if (col + (threshold[(row % 4) * 4 + (col % 4)] / 16) * edgeWidth < edge) {
            context.fillRect(col, row, 1, 1);
          }
        }
      }

      context.fillStyle = glint;
      for (let row = 2; row < height - 1; row += 3) {
        for (let col = 3 + ((row * 11) % 13); col < filled - 1; col += 14) {
          context.fillRect(col, row, 1, 1);
        }
      }
    }

    function tick(now: number) {
      const step = (now - previous) / (target === 1 ? enterDuration : exitDuration);
      previous = now;
      progress = target === 1 ? Math.min(1, progress + step) : Math.max(0, progress - step);
      paint();
      frame = progress === target ? 0 : requestAnimationFrame(tick);
    }

    function sync() {
      const enabled = !button.matches(":disabled, [aria-disabled='true']");
      target = Number(enabled && (hovering || button.matches(":focus-visible")));
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        progress = target;
        paint();
      } else if (!frame && progress !== target) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    function enter(event: PointerEvent) {
      hovering = event.pointerType !== "touch";
      sync();
    }

    function leave() {
      hovering = false;
      sync();
    }

    const observer = new ResizeObserver(() => {
      canvas.width = Math.ceil(canvas.clientWidth / cell);
      canvas.height = Math.ceil(canvas.clientHeight / cell);
      paint();
    });
    observer.observe(canvas);
    button.addEventListener("pointerenter", enter);
    button.addEventListener("pointerleave", leave);
    button.addEventListener("focus", sync);
    button.addEventListener("blur", sync);
    reduced.addEventListener("change", sync);
    sync();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      button.removeEventListener("pointerenter", enter);
      button.removeEventListener("pointerleave", leave);
      button.removeEventListener("focus", sync);
      button.removeEventListener("blur", sync);
      reduced.removeEventListener("change", sync);
      button.style.removeProperty("--action-sweep-edge");
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={styles.canvas} />;
}
