"use client";

import { useEffect } from "react";
import { RiArrowRightUpLine } from "react-icons/ri";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "@/components/ui/ExternalLink";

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
    <div role="region" aria-label="Book a 15-minute call" className="size-full min-w-0">
      <div className="grid min-h-52 place-content-center justify-items-center gap-4 px-panel-inset py-8 text-center sm:hidden">
        <p className="max-w-[30ch] text-body text-sky-muted">Choose a time that works for you.</p>
        <Button asChild effect="dither" variant="outline" className="rounded-full">
          <ExternalLink href="https://cal.com/itschinmay/15min">
            Open calendar <RiArrowRightUpLine aria-hidden="true" className="action-icon" />
          </ExternalLink>
        </Button>
      </div>
      <div className="hidden size-full min-w-0 sm:block">
        <Cal
          namespace={namespace}
          calLink="itschinmay/15min"
          style={{ width: "100%", height: "100%" }}
          config={{ layout: "month_view", useSlotsViewOnSmallScreen: "true" }}
        />
      </div>
    </div>
  );
}
