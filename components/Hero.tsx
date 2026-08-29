import Hero3D from "./Hero3D";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden border-b border-rule">
      <Hero3D />

      {/* Gradient scrim so copy stays legible over the mesh */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />

      <div className="container-page relative z-10 pb-20 pt-40">
        <p className="eyebrow mb-6">Institutional research &amp; execution data</p>

        <h1 className="max-w-2xl font-display text-[13vw] leading-[0.95] tracking-tight text-paper sm:text-6xl md:text-7xl">
          Every basis point,
          <br />
          <span className="italic text-brass">accounted for.</span>
        </h1>

        <p className="mt-6 max-w-md font-body text-[15px] leading-relaxed text-slate">
          Basis reconciles positions, risk, and execution into one live
          ledger — so the desk stops reconciling spreadsheets and starts
          reading the curve.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#access"
            className="bg-brass px-6 py-3 font-mono text-[12px] uppercase tracking-widest2 text-ink transition-opacity hover:opacity-90"
          >
            Request access
          </a>
          <a
            href="#platform"
            className="font-mono text-[12px] uppercase tracking-widest2 text-paper underline decoration-rule underline-offset-8 transition-colors hover:decoration-brass"
          >
            See the platform
          </a>
        </div>
      </div>
    </section>
  );
}
