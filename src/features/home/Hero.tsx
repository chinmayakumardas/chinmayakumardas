export function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="grid min-h-[calc(100svh-var(--site-header-height))] place-items-center px-page-gutter py-section text-center"
    >
      <h1 id="intro" className="max-w-display-copy text-display text-balance text-sky-ink">
        <span className="block">Chinmaya Kumar</span>{" "}
        <span className="block">Frontend developer</span>{" "}
        <span className="block text-sky-muted">Billing UI &amp; motion</span>
      </h1>
    </section>
  );
}
