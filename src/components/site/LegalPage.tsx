import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteLayout } from "./SiteLayout";
import { Markdown } from "./Markdown";

/**
 * Shared chrome for a legal document.
 *
 * Pass `markdown` to render real copy. A product with none yet renders the
 * placeholder instead — deliberately, so an unwritten policy looks unwritten
 * rather than looking finished.
 */
export function LegalPage({
  title,
  appName,
  lastUpdated,
  markdown,
  children,
}: {
  title: string;
  appName?: string;
  lastUpdated?: string;
  markdown?: string;
  children?: ReactNode;
}) {
  const hasContent = Boolean(markdown) || Boolean(children);

  return (
    <SiteLayout>
      <article className="mx-auto max-w-2xl px-5 py-16">
        {appName ? (
          <p className="text-sm font-medium text-muted-foreground">{appName}</p>
        ) : null}
        <h1 className="mt-1 text-3xl text-foreground">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: {lastUpdated ?? "[DATE PLACEHOLDER]"}
        </p>

        {hasContent ? (
          <div className="mt-8">
            {markdown ? <Markdown source={markdown} /> : null}
            {children}
          </div>
        ) : (
          <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-foreground">
            <p className="rounded-xl border border-border bg-card p-5 text-muted-foreground">
              PLACEHOLDER — replace with legal copy provided by counsel.
            </p>
            <p className="text-muted-foreground">
              PLACEHOLDER — replace with legal copy provided by counsel. This page exists at a
              public URL with no login required so it can be submitted to the App Store and Google
              Play.
            </p>
          </div>
        )}

        <div className="mt-10 border-t border-border pt-6 text-sm">
          <Link to="/" className="text-primary hover:text-primary-hover">
            ← Back to {"Unaccompanied Designers"}
          </Link>
        </div>
      </article>
    </SiteLayout>
  );
}
