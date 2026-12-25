"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

const namespace = "15min";

export function CalBookingEmbed() {
  useEffect(() => {
    let active = true;

    void (async () => {
      const cal = await getCalApi({ namespace });
      if (!active) return;

      window.Cal.config = { ...window.Cal.config, forwardQueryParams: true };

      cal("ui", {
        hideEventTypeDetails: true,
      });
    })();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div role="region" aria-label="Book a 15-minute call" className="size-full min-w-0 overflow-hidden">
      <Cal
        namespace={namespace}
        calLink="itschinmay/15min"
        style={{ width: "100%", height: "100%", overflow: "hidden" }}
        config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
      />
    </div>
  );
}
