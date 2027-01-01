function AuthLayout({ children }) {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-14">
      <aside
        className="relative hidden min-h-[440px] overflow-hidden rounded-card border border-border bg-surface lg:flex lg:flex-col lg:justify-between lg:p-9"
        aria-label="About FundedSpark"
      >
        <div className="relative z-10">
          <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            <span
              className="h-1.5 w-1.5 rounded-full bg-brand"
              aria-hidden="true"
            />
            FUNDEDSPARK
          </p>
          <h2 className="max-w-sm text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-text-primary">
            Trade with discipline. Get evaluated on performance.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-text-muted">
            Take on simulated Forex, Indices and Crypto trading challenges.
            Prove your trading discipline and qualify for funded trading
            opportunities.
          </p>
        </div>
        <svg
          className="mt-8 w-full text-brand"
          viewBox="0 0 400 145"
          fill="none"
          aria-hidden="true"
        >
          {Array.from({ length: 9 }, (_, index) => (
            <path
              key={index}
              d={`M ${index * 15} 145 L ${145 + index * 15} 0 L ${290 + index * 15} 145`}
              stroke="currentColor"
              strokeOpacity={0.12 + index * 0.045}
              strokeWidth="1"
            />
          ))}
          <path d="M0 144H400" stroke="currentColor" strokeOpacity=".3" />
        </svg>
      </aside>
      <section className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-center">
        {children}
      </section>
    </main>
  );
}

export default AuthLayout;
