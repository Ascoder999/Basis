const STEPS = [
  {
    n: "01",
    title: "Connect the feeds",
    body: "Point Basis at your custodians, prime brokers, and OMS. Read-only credentials, no code on your side.",
  },
  {
    n: "02",
    title: "Reconcile the book",
    body: "Basis matches positions across every source and flags breaks the same day they appear, with the source trail attached.",
  },
  {
    n: "03",
    title: "Watch the curve",
    body: "Risk, exposure, and execution quality update live. Set limits once; get paged when reality drifts from them.",
  },
];

export default function Process() {
  return (
    <section id="method" className="border-b border-rule bg-ink-raised">
      <div className="container-page py-24 md:py-32">
        <p className="eyebrow mb-4">Method</p>
        <h2 className="max-w-xl font-display text-4xl italic leading-tight text-paper md:text-5xl">
          Live in three steps, not a quarter.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {STEPS.map((step) => (
            <div key={step.n} className="border-t border-brass/40 pt-6">
              <span className="font-mono text-sm text-brass">{step.n}</span>
              <h3 className="mt-4 font-display text-xl text-paper">
                {step.title}
              </h3>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-slate">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
