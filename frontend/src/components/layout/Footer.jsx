function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-8">
        <p className="text-xs text-text-muted">
          © {new Date().getFullYear()} FundedSpark. All rights reserved.
        </p>

        <p className="text-xs text-text-subtle">
          Trade with discipline. Grow with confidence.
        </p>
      </div>
    </footer>
  );
}

export default Footer;