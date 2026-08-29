const ENTRIES = [
  {
    mark: "§ Positions",
    title: "One ledger, every custodian.",
    body: "Positions stream in from every prime broker and custodian and settle into a single reconciled book — no more end-of-day exports to make them agree.",
  },
  {
    mark: "§ Risk",
    title: "Exposure, recomputed on every tick.",
    body: "Factor exposure, VaR, and concentration recalculate as fills land, not on a batch job. Breach a limit and the desk knows before the trader on the other line does.",
  },
  {
    mark: "§ Execution",
    title: "Slippage attributed, not estimated.",
    body: "Every fill is measured against arrival price and a chosen benchmark automatically, so execution quality is a number you can defend, not a guess.",
  },
  {
    mark: "§ Reporting",
    title: "LP letters that write most of themselves.",
    body: "Attribution, exposure, and performance roll straight into your reporting templates — the numbers your LPs see match the numbers your PMs are trading on.",
  },
];

export default function Features() {
  return (
    <section id="platform" className="border-b border-rule">
      <div className="container-page py-24 md:py-32">
        <p className="eyebrow mb-4">Platform</p>
        <h2 className="max-w-xl font-display text-4xl italic leading-tight text-paper md:text-5xl">
          Built like a general ledger, not a dashboard.
        </h2>

        <div className="mt-16 divide-y divide-rule border-t border-rule">
          {ENTRIES.map((entry) => (
            <div
              key={entry.mark}
              className="grid grid-cols-1 gap-4 py-10 md:grid-cols-[200px_1fr_1fr] md:gap-10"
            >
              <span className="font-mono text-[12px] uppercase tracking-widest2 text-brass">
                {entry.mark}
              </span>
              <h3 className="font-display text-xl text-paper md:text-2xl">
                {entry.title}
              </h3>
              <p className="max-w-md font-body text-[15px] leading-relaxed text-slate">
                {entry.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
