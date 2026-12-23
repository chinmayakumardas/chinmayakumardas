"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { DitherOptions } from "./Background";
import { OrderedDither } from "./OrderedDither";
import { PixelRevealDither } from "./PixelRevealDither";
import type { DitherEffect } from "./shader";
import styles from "./dither.module.css";

const backgrounds = {
  ordered: OrderedDither,
  "pixel-reveal": PixelRevealDither,
};

function Layer({ effect, incoming, complete, revealOnView, ...options }: Selection & {
  incoming: boolean;
  revealOnView: boolean;
  complete: () => void;
}) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!incoming || !ready) return;
    const styles = getComputedStyle(document.documentElement);
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0 : Number(styles.getPropertyValue("--dither-transition-ms"));
    const timeout = window.setTimeout(complete, duration + 40);
    return () => window.clearTimeout(timeout);
  }, [complete, incoming, ready]);

  const Effect = backgrounds[effect];

  return (
    <div
      className={[styles.layer, incoming && styles.incoming].filter(Boolean).join(" ")}
      data-visible={ready ? "" : undefined}
      onTransitionEnd={(event) => {
        if (incoming && event.target === event.currentTarget && event.propertyName === "opacity") complete();
      }}
    >
      <Effect {...options} revealOnView={revealOnView} onReady={() => setReady(true)} />
    </div>
  );
}

function DitherLayers({ effect, scope = "section", ...options }: Selection & {
  scope?: "section" | "viewport";
}) {
  const [current, setCurrent] = useState(effect);
  const complete = useCallback(() => setCurrent(effect), [effect]);
  const layers = current === effect ? [current] : [current, effect];

  return (
    <div className={[styles.stack, scope === "viewport" && styles.viewport].filter(Boolean).join(" ")} aria-hidden="true">
      {layers.map((layer) => (
        <Layer key={layer} effect={layer} incoming={layer !== current} revealOnView={scope === "section"} {...options} complete={complete} />
      ))}
    </div>
  );
}

type Selection = { effect: DitherEffect } & Omit<DitherOptions, "onReady" | "revealOnView">;

const ordered: Selection = { effect: "ordered", scroll: "footer-night" };
const requests = new Set<Selection>();
const listeners = new Set<() => void>();
let selection = ordered;

function publish() {
  selection = Array.from(requests).at(-1) ?? ordered;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function GlobalDither() {
  const viewport = useSyncExternalStore(subscribe, () => selection, () => ordered);
  return <DitherLayers {...viewport} scope="viewport" />;
}

function ViewportRequest({ effect, palette, cursor, scroll }: Selection) {
  useEffect(() => {
    const request = { effect, palette, cursor, scroll };
    requests.add(request);
    publish();
    return () => {
      requests.delete(request);
      publish();
    };
  }, [effect, palette, cursor, scroll]);

  return null;
}

export function DitherTransition({ scope = "section", ...props }: Selection & {
  scope?: "section" | "viewport";
}) {
  return scope === "viewport" ? <ViewportRequest {...props} /> : <DitherLayers {...props} />;
}