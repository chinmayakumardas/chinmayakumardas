"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { useScrollFrames } from "@/components/ScrollProvider";
import type { DitherEffect } from "./shader";
import { createRenderer } from "./renderer";
import styles from "./dither.module.css";

const paletteNames = ["morning", "noon", "afternoon", "dusk", "night"] as const;
export type DitherPalette = (typeof paletteNames)[number];
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const blend = (from: number, to: number, amount: number) => from + (to - from) * amount;

function paletteValues(styles: CSSStyleDeclaration) {
  return paletteNames.map((name) => styles.getPropertyValue(`--sky-${name}`).trim().split(/\s+/).flatMap((color) => {
    const hex = color.slice(1);
    const rgb = Number.parseInt(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex, 16);
    return [rgb >> 16, (rgb >> 8) & 255, rgb & 255].map((channel) => channel / 255);
  }));
}

export type DitherOptions = {
  palette?: DitherPalette;
  cursor?: boolean;
  scroll?: boolean | "daylight" | "footer-night";
  onReady?: () => void;
  revealOnView?: boolean;
};

export function DitherBackground({ effect = "ordered", palette: startingPalette = "morning", cursor = true, scroll = false, onReady, revealOnView = false }: DitherOptions & {
  effect?: DitherEffect;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const subscribe = useScrollFrames();
  const notifyReady = useEffectEvent(() => onReady?.());

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const styles = getComputedStyle(canvas);
    const values = (property: string) => styles.getPropertyValue(property).trim().split(/\s+/).map(Number);
    const read = (property: string) => Number(styles.getPropertyValue(property));
    const palettes = paletteValues(styles);
    const gradients = values("--sky-gradient-strengths");
    const stops = values("--sky-stops");
    const start = stops[paletteNames.indexOf(startingPalette)];
    const day = Math.max(start, stops[1]);
    const night = stops[stops.length - 1];
    const footer = scroll === "footer-night" ? document.querySelector("[data-dither-night]") : null;
    const palette = new Float32Array(12);
    const cellSize = read("--dither-cell");
    const pointerResponse = read("--pointer-response-ms");
    const scrollResponse = read("--scroll-response-ms");
    const revealDuration = read("--reveal-duration-ms");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    let renderer = createRenderer(canvas, effect);
    let time = 0;
    let revealTime = 0;
    let revealStarted = !revealOnView || effect !== "pixel-reveal";
    let width = 1;
    let height = 1;
    let targetProgress = start;
    let progress = start;
    let targetTravel = 0;
    let travel = 0;
    let targetLight = 0;
    let light = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    function readScroll() {
      const root = document.documentElement;
      const distance = root.scrollHeight - root.clientHeight;
      const pageProgress = scroll && distance > 0 ? clamp(root.scrollTop / distance) : 0;
      targetProgress = blend(start, scroll === true ? night : day, pageProgress);
      if (footer) {
        const screen = root.clientHeight;
        const footerTop = footer.getBoundingClientRect().top;
        const dusk = clamp((1.25 * screen - footerTop) / (0.5 * screen));
        targetProgress = blend(targetProgress, night, dusk * dusk * (3 - 2 * dusk));
      }
      targetTravel = scroll ? Math.max(0, root.scrollTop) / height : 0;
    }

    function paint() {
      if (!renderer || !canvas) return;
      const still = reduce.matches;
      const paletteProgress = still ? start : progress;
      let index = 0;
      while (index < stops.length - 2 && paletteProgress > stops[index + 1]) index++;
      const ratio = clamp((paletteProgress - stops[index]) / (stops[index + 1] - stops[index]));
      const eased = ratio * ratio * (3 - 2 * ratio);
      for (let i = 0; i < palette.length; i++) palette[i] = blend(palettes[index][i], palettes[index + 1][i], eased);
      renderer.draw(
        x, y, still ? 0 : light, still ? 0 : travel, blend(gradients[index], gradients[index + 1], eased),
        still ? 0 : time / 1000, still ? 1 : clamp(revealTime / revealDuration), palette,
      );
      if (!canvas.hasAttribute("data-ready")) {
        canvas.dataset.ready = "";
        notifyReady();
      }
    }

    const unsubscribe = subscribe((delta) => {
      if (!renderer || reduce.matches) return;
      const cursorEase = 1 - Math.exp(-delta / pointerResponse);
      const scrollEase = 1 - Math.exp(-delta / scrollResponse);
      progress = blend(progress, targetProgress, scrollEase);
      travel = blend(travel, targetTravel, scrollEase);
      x = blend(x, targetX, cursorEase);
      y = blend(y, targetY, cursorEase);
      light = blend(light, targetLight, cursorEase);
      time += delta;
      if (revealStarted) revealTime += delta;
      paint();
    });

    function resize() {
      if (!canvas) return;
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      renderer?.resize(Math.ceil(width / cellSize), Math.ceil(height / cellSize));
      readScroll();
      paint();
    }

    function move(event: PointerEvent) {
      if (!canvas || reduce.matches || event.pointerType === "touch") return;
      const { left, top, right, bottom } = canvas.getBoundingClientRect();
      if (event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom) {
        targetLight = 0;
        return;
      }
      targetX = (event.clientX - left - width / 2) / height;
      targetY = 0.5 - (event.clientY - top) / height;
      targetLight = 1;
    }

    function leave() { targetLight = 0; }

    function preferences() {
      light = 0;
      targetLight = 0;
      resize();
    }

    function lost(event: Event) {
      event.preventDefault();
      renderer = null;
      if (canvas) delete canvas.dataset.ready;
    }

    function restored() {
      if (!canvas) return;
      renderer = createRenderer(canvas, effect);
      resize();
    }

    const visibility = revealStarted ? null : new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      revealStarted = true;
      visibility?.disconnect();
    });
    visibility?.observe(canvas);

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    if (scroll) window.addEventListener("scroll", readScroll, { passive: true });
    if (cursor) window.addEventListener("pointermove", move, { passive: true });
    if (cursor) document.documentElement.addEventListener("pointerleave", leave);
    reduce.addEventListener("change", preferences);
    resize();
    progress = targetProgress;
    travel = targetTravel;
    paint();

    return () => {
      unsubscribe();
      observer.disconnect();
      visibility?.disconnect();
      renderer?.dispose();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      reduce.removeEventListener("change", preferences);
    };
  }, [cursor, effect, revealOnView, scroll, startingPalette, subscribe]);

  return <canvas ref={ref} className={styles.canvas} data-effect={effect} data-palette={startingPalette} data-dither-journey={scroll === "footer-night" ? "" : undefined} aria-hidden="true" />;
}
