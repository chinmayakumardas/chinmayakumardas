"use client";

import { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const namespace = "15min";
const calLink = "itschinmay/15min";
const calConfig = { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "light" } as const;

export function CalBookingEmbed() {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let active = true;
    // Never leave the placeholder up for good if Cal sends no event.
    const fallback = window.setTimeout(() => setStatus((current) => (current === "loading" ? "failed" : current)), 12000);

    void (async () => {
      const cal = await getCalApi({ namespace });
      if (!active) return;

      window.Cal.config = { ...window.Cal.config, forwardQueryParams: true };

      cal("on", { action: "linkReady", callback: () => setStatus("ready") });
      cal("on", { action: "linkFailed", callback: () => setStatus("failed") });

      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        // Match the card tint and site blue, with no inner border.
        cssVarsPerTheme: {
          light: { "cal-bg": "#e8edfb", "cal-brand": "#2e54d1", "cal-border-booker": "transparent", "cal-border-booker-width": "0px" },
          dark: {},
        },
      });
    })();

    return () => {
      active = false;
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    // Space is reserved only while loading. After that Cal sets its own height.
    <div
      role="region"
      aria-label="Book a 15-minute call"
      aria-busy={status === "loading"}
      className={`relative w-full min-w-0 [&_iframe]:!w-full ${status === "ready" ? "" : "min-h-[30rem]"}`}
    >
      <Cal namespace={namespace} calLink={calLink} style={{ width: "100%" }} config={calConfig} />
      {status === "loading" && (
        <div role="status" className="absolute inset-0 grid content-start gap-8 bg-contact p-panel-inset md:grid-cols-[1fr_2fr]">
          <span className="sr-only">Loading calendar</span>
          <div aria-hidden="true" className="grid content-start gap-3 motion-safe:animate-pulse">
            <div className="size-12 rounded-full bg-sky-ink/10" />
            <div className="h-6 w-40 rounded-md bg-sky-ink/10" />
            <div className="h-4 w-24 rounded-md bg-sky-ink/10" />
          </div>
          <div aria-hidden="true" className="grid grid-cols-7 content-start gap-2 motion-safe:animate-pulse">
            {Array.from({ length: 35 }, (_, index) => (
              <div key={index} className="aspect-square max-h-14 rounded-md bg-sky-ink/5" />
            ))}
          </div>
        </div>
      )}
      {status === "failed" && (
        <p className="absolute inset-0 grid place-content-center bg-contact p-panel-inset text-center text-body text-sky-muted">
          <a href={`https://cal.com/${calLink}`} target="_blank" rel="noreferrer" className="underline underline-offset-4">
            The calendar did not load. Open it on Cal.com
          </a>
        </p>
      )}
    </div>
  );
}
