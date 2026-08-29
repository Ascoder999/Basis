const METRICS = [
  { label: "AUM COVERED", value: "$41.2B" },
  { label: "POSITIONS RECONCILED / DAY", value: "2.3M" },
  { label: "LATENCY, FEED TO LEDGER", value: "180ms" },
  { label: "DESKS LIVE", value: "64" },
  { label: "RISK RECALC", value: "REAL-TIME" },
  { label: "UPTIME, TRAILING 12MO", value: "99.98%" },
];

function TickerRow() {
  return (
    <div className="flex shrink-0 items-center">
      {METRICS.map((m) => (
        <div key={m.label} className="flex items-center gap-3 px-8">
          <span className="font-mono text-[11px] uppercase tracking-widest2 text-slate">
            {m.label}
          </span>
          <span className="font-mono text-[13px] text-teal">{m.value}</span>
          <span className="text-rule">·</span>
        </div>
      ))}
    </div>
  );
}

export default function MetricsTicker() {
  return (
    <div className="overflow-hidden border-b border-rule bg-ink-raised py-4">
      <div className="flex w-max animate-ticker">
        <TickerRow />
        <TickerRow />
      </div>
    </div>
  );
}
