import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { studio } from "@/config/studio";
import { products } from "@/config/products";
import { ScribbleSymbol, Wordmark } from "./Brand";
import { withBase } from "@/lib/base-url";

const navLink =
  "text-[14px] text-text-secondary transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
        <Link to="/" aria-label={studio.name} className="shrink-0">
          <Wordmark size={22} />
        </Link>
        <nav className="flex items-center gap-5">
          <a href={withBase("/#apps")} className={navLink}>
            Apps
          </a>
          <Link to="/about" className={navLink} activeProps={{ className: "text-text" }}>
            About
          </Link>
          <Link to="/contact" className={navLink} activeProps={{ className: "text-text" }}>
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3">
        <div>
          <Wordmark size={20} />
          <p className="mt-3 text-[13px] text-text-muted">
            {studio.copyright(new Date().getFullYear())}
          </p>
        </div>
        <div>
          <p className="text-[14px] font-medium text-text">Apps</p>
          <ul className="mt-3 space-y-2">
            {/*
              Unlaunched apps stay listed so the studio's range is visible, but
              they are not linked — a footer link is the easiest way to leak a
              page that is meant to be unreachable. See `pageEnabled` in
              src/config/products.ts.
            */}
            {products.map((p) => (
              <li key={p.id}>
                {p.pageEnabled ? (
                  <Link to="/products/$id" params={{ id: p.id }} className={navLink}>
                    {p.name}
                  </Link>
                ) : (
                  <span className="text-[14px] text-text-muted">
                    {p.name}{" "}
                    <span className="text-[12px] text-text-muted">— coming soon</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[14px] font-medium text-text">Legal</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/privacy" className={navLink}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={navLink}>
                Terms of service
              </Link>
            </li>
            <li>
              <Link to="/contact" className={navLink}>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-text">
      <ScribbleSymbol />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
