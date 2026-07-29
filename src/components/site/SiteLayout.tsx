import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { studio } from "@/config/studio";
import { products } from "@/config/products";

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="text-[15px] font-semibold tracking-tight text-foreground">
          {studio.name}
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted-foreground">
          <a href="/#apps" className="transition-colors hover:text-primary">
            Apps
          </a>
          <Link
            to="/about"
            className="transition-colors hover:text-primary"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="transition-colors hover:text-primary"
            activeProps={{ className: "text-foreground" }}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-foreground">{studio.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {studio.copyright(new Date().getFullYear())}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Apps</p>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.id}>
                <Link
                  to="/products/$id"
                  params={{ id: p.id }}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link
                to="/privacy"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                Privacy policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                Terms of service
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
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
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}