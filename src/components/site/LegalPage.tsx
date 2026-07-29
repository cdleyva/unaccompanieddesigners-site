import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteLayout } from "./SiteLayout";

export function LegalPage({
  title,
  appName,
  children,
}: {
  title: string;
  appName?: string;
  children?: ReactNode;
}) {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-2xl px-5 py-16">
        {appName ? (
          <p className="text-sm font-medium text-muted-foreground">{appName}</p>
        ) : null}
        <h1 className="mt-1 text-3xl text-foreground">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: [DATE PLACEHOLDER]</p>
        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-foreground">
          <p className="rounded-xl border border-border bg-card p-5 text-muted-foreground">
            PLACEHOLDER — replace with legal copy provided by counsel.
          </p>
          {children}
          <p className="text-muted-foreground">
            PLACEHOLDER — replace with legal copy provided by counsel. This page exists at a
            public URL with no login required so it can be submitted to the App Store and Google
            Play.
          </p>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-sm">
          <Link to="/" className="text-primary hover:text-primary-hover">
            ← Back to {"Unaccompanied Designers"}
          </Link>
        </div>
      </article>
    </SiteLayout>
  );
}