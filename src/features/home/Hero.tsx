export function Hero() {
  return (
    <section
      aria-labelledby="intro"
      className="grid min-h-[calc(100svh-var(--site-header-height))] place-items-center px-page-gutter py-14 text-center sm:py-20"
    >
      <h1 id="intro" className="max-w-display-copy text-display text-balance text-sky-ink">
        I’m Chinmaya Kumar, a frontend developer.{" "}
        <span className="text-sky-muted">I build billing interfaces and experiment with web motion.</span>
      </h1>
    </section>
  );
}
