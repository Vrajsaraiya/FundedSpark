import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();
  const isRegister = pathname === "/register";

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/login" className="flex items-center gap-2.5 rounded-sm" aria-label="FundedSpark home">
          <span className="flex h-9 w-9 items-center justify-center rounded-control bg-brand text-lg font-extrabold text-background" aria-hidden="true">F</span>
          <span className="text-lg font-semibold tracking-tight text-text-primary">FundedSpark</span>
        </Link>
        <nav aria-label="Account">
          <Link
            to={isRegister ? "/login" : "/register"}
            className="inline-flex min-h-10 items-center rounded-control border border-border px-3.5 text-sm font-medium text-text-primary hover:border-brand hover:text-brand"
          >
            {isRegister ? "Sign in" : "Create account"}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
