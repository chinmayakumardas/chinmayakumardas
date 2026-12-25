"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function FooterMessageCard() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section aria-labelledby="footer-message-title" className="surface-night grid w-full max-w-[32rem] gap-4 p-5 sm:gap-5 sm:p-6">
      <div className="grid gap-1">
        <h3 id="footer-message-title" className="text-h3 text-night-ink">Drop a message</h3>
        <p className="text-small text-night-muted">Always happy to chat about frontend &amp; design.</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <a href={`mailto:${site.email}`} className="text-small text-night-ink transition-colors hover:text-night-action focus-visible:rounded-sm">
          {site.email}
        </a>
        <Button
          onClick={copyEmail}
          aria-label={copied ? "Email address copied" : "Copy email address"}
          variant="outline"
          size="sm"
          className="min-h-control rounded-md border border-night-ink/20 bg-night-ink px-3 text-small font-medium text-foreground hover:bg-night-ink/90 hover:text-foreground"
        >
          {copied ? "Copied" : "Copy"}
        </Button>
        <span className="sr-only" aria-live="polite">{copied ? "Email address copied to clipboard." : ""}</span>
      </div>
    </section>
  );
}
