import { approach } from "@/content/home";

export function ApproachSection() {
  return (
    <section aria-labelledby="approach-title" className="page-shell pb-section">
      <div className="grid gap-7 sm:gap-10">
        <h2 id="approach-title" className="text-h1 text-sky-ink">Approach</h2>
        <ol className="surface-sky grid divide-y divide-sky-ink/10 rounded-panel p-panel-inset md:grid-cols-3 md:divide-x md:divide-y-0" role="list">
          {approach.map(({ number, label, title, description }) => (
            <li key={number} className="scroll-reveal grid content-start py-5 first:pt-0 last:pb-0 md:px-5 md:py-2 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-h2 tabular-nums text-sky-ink/20">{number}</span>
                <span className="text-small font-semibold uppercase tracking-[.14em] text-sky-muted">{label}</span>
              </div>
              <h3 className="mt-3 text-h3 text-sky-ink">{title}</h3>
              <p className="mt-2 text-body text-sky-muted">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
