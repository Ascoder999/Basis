const STATS = [
  { value: "41.2B", unit: "USD", label: "assets covered across live desks" },
  { value: "180", unit: "ms", label: "median feed-to-ledger latency" },
  { value: "6", unit: "bps", label: "average slippage reduction, 90 days" },
];

export default function Proof() {
  return (
    <section id="proof" className="border-b border-rule">
      <div className="container-page py-24 md:py-32">
        <p className="eyebrow mb-4">Proof</p>
        <h2 className="max-w-xl font-display text-4xl italic leading-tight text-paper md:text-5xl">
          The numbers a CFO asks for first.
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-rule pt-12 sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-5xl italic text-teal md:text-6xl">
                  {stat.value}
                </span>
                <span className="font-mono text-sm text-slate">{stat.unit}</span>
              </div>
              <p className="mt-3 max-w-[22ch] font-body text-[14px] leading-relaxed text-slate">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <blockquote className="mt-20 max-w-2xl border-l border-brass/50 pl-6">
          <p className="font-display text-2xl italic leading-snug text-paper md:text-3xl">
            &ldquo;We stopped closing the books on Friday and started
            reading them Monday morning instead.&rdquo;
          </p>
          <footer className="mt-4 font-mono text-[12px] uppercase tracking-widest2 text-slate">
            Head of Operations, Multi-Strategy Fund
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
