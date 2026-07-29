import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Link } from "@tanstack/react-router";

const title = "Delete your EmberWatch account — Unaccompanied Designers";
const description =
  "Request deletion of your EmberWatch account and associated data from the web.";

export const Route = createFileRoute("/products/emberwatch/delete-account")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: DeleteAccount,
});

function DeleteAccount() {
  return (
    <SiteLayout>
      <article className="mx-auto max-w-2xl px-5 py-16">
        <p className="text-sm font-medium text-muted-foreground">EmberWatch</p>
        <h1 className="mt-1 text-3xl text-foreground">Delete your account</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: [DATE PLACEHOLDER]</p>

        <div className="mt-8 space-y-5 text-[15px] leading-relaxed text-foreground">
          <p className="rounded-xl border border-border bg-card p-5 text-muted-foreground">
            PLACEHOLDER — replace with legal copy provided by counsel. This page must describe what
            data is deleted, what is retained, and for how long.
          </p>
          <p className="text-muted-foreground">
            PLACEHOLDER — explain how to request deletion of an EmberWatch account and its data
            from the web, without needing to install the app.
          </p>
        </div>

        <section className="mt-10 rounded-xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-lg text-foreground">Request account deletion</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            PLACEHOLDER — this form is a non-functional stub. It still needs to be wired up to the
            EmberWatch backend before submitting to Google Play.
          </p>
          <form className="mt-5 space-y-4" aria-disabled="true">
            <div>
              <label
                htmlFor="delete-email"
                className="block text-sm font-medium text-foreground"
              >
                Account email
              </label>
              <input
                id="delete-email"
                type="email"
                disabled
                placeholder="you@example.com"
                className="mt-2 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed"
              />
            </div>
            <div>
              <label
                htmlFor="delete-reason"
                className="block text-sm font-medium text-foreground"
              >
                Reason (optional)
              </label>
              <textarea
                id="delete-reason"
                rows={3}
                disabled
                className="mt-2 w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm text-foreground disabled:cursor-not-allowed"
              />
            </div>
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground opacity-60"
            >
              Submit deletion request (not yet available)
            </button>
          </form>
        </section>

        <div className="mt-10 border-t border-border pt-6 text-sm">
          <Link to="/" className="text-primary hover:text-primary-hover">
            ← Back to Unaccompanied Designers
          </Link>
        </div>
      </article>
    </SiteLayout>
  );
}