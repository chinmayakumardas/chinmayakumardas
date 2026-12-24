export function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="grid min-h-[calc(100svh-var(--site-header-height))] place-items-center px-page-gutter py-section text-center"
    >
      <div className="grid justify-items-center gap-4 sm:gap-5">
        <h1 id="intro" className="max-w-display-copy text-display text-balance text-sky-ink">
          <span className="block font-medium">Chinmaya Kumar</span>{" "}
          <span className="block">Frontend developer</span>
        </h1>
        <p className="text-display-support text-sky-muted">Billing UI &amp; motion</p>
      </div>
    </section>
  );
}
