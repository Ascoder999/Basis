export default function CTAFooter() {
  return (
    <footer id="access" className="bg-ink-raised">
      <div className="container-page py-24 md:py-32">
        <p className="eyebrow mb-4">Request access</p>
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <h2 className="max-w-xl font-display text-4xl italic leading-tight text-paper md:text-5xl">
            Bring your book onto one ledger.
          </h2>
          <form className="flex w-full max-w-sm flex-col gap-3 md:w-auto">
            <label htmlFor="work-email" className="sr-only">
              Work email
            </label>
            <input
              id="work-email"
              type="email"
              required
              placeholder="you@fund.com"
              className="border border-rule bg-transparent px-4 py-3 font-mono text-sm text-paper placeholder:text-slate focus:border-brass"
            />
            <button
              type="submit"
              className="bg-brass px-6 py-3 font-mono text-[12px] uppercase tracking-widest2 text-ink transition-opacity hover:opacity-90"
            >
              Request access
            </button>
          </form>
        </div>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 border-t border-rule pt-8 text-slate sm:flex-row sm:items-center">
          <span className="font-display text-lg italic text-paper">Basis</span>
          <span className="font-mono text-[11px] uppercase tracking-widest2">
            Built with Next.js &amp; Three.js — a portfolio demo, not a
            registered broker-dealer.
          </span>
        </div>
      </div>
    </footer>
  );
}
