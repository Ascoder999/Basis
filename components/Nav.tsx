export default function Nav() {
  return (
    <header className="absolute top-0 left-0 right-0 z-20">
      <div className="container-page flex items-center justify-between py-6">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl italic tracking-tight text-paper">
            Basis
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-widest2 text-slate sm:inline">
            / bps
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {["Platform", "Coverage", "Method", "Proof"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-mono text-[12px] uppercase tracking-widest2 text-slate transition-colors hover:text-paper"
            >
              {item}
            </a>
          ))}
        </nav>

        <a
          href="#access"
          className="border border-brass/60 px-4 py-2 font-mono text-[12px] uppercase tracking-widest2 text-brass transition-colors hover:border-brass hover:bg-brass hover:text-ink"
        >
          Request access
        </a>
      </div>
    </header>
  );
}
