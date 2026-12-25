import { site } from "@/content/site";

export function FooterMessageCard() {
  return (
    <section aria-labelledby="footer-message-title" className="surface-night grid w-full max-w-[32rem] gap-4 p-5 sm:gap-5 sm:p-6">
      <div className="grid gap-1">
        <h3 id="footer-message-title" className="text-h3 text-night-ink">Drop a message</h3>
        <p className="text-small text-night-muted">Always happy to chat about frontend &amp; design.</p>
      </div>
      <a href={`mailto:${site.email}`} className="justify-self-start text-small text-night-ink transition-colors hover:text-night-action focus-visible:rounded-sm">
        {site.email}
      </a>
    </section>
  );
}
