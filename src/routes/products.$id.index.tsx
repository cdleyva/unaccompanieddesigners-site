import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getProduct, isPlaceholderUrl } from "@/config/products";

export const Route = createFileRoute("/products/$id/")({
  head: ({ params }) => {
    const product = getProduct(params.id);
    const title = product
      ? `${product.name} — Unaccompanied Designers`
      : "App not found — Unaccompanied Designers";
    const description = product ? product.tagline : "This app could not be found.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProductPage,
});

function StoreBadge({ label, url }: { label: string; url: string }) {
  if (isPlaceholderUrl(url)) {
    return (
      <span className="inline-flex cursor-not-allowed items-center rounded-xl border border-border bg-secondary px-4 py-3 text-sm font-medium text-muted-foreground opacity-70">
        {label} — Coming soon
      </span>
    );
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
    >
      {label}
    </a>
  );
}

function ProductPage() {
  const { id } = Route.useParams();
  const product = getProduct(id);

  if (!product) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-xl px-5 py-24 text-center">
          <h1 className="text-2xl text-foreground">App not found</h1>
          <p className="mt-3 text-muted-foreground">
            We couldn't find an app at this address. It may have moved.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Go home
          </Link>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <div
        className="h-1 w-full"
        style={{ backgroundColor: product.accentColor }}
        aria-hidden="true"
      />
      <article className="mx-auto max-w-4xl px-5 py-12">
        <a href="/#apps" className="text-sm text-primary hover:text-primary-hover">
          ← All apps
        </a>

        <header className="mt-8 flex flex-wrap items-start gap-5">
          <span
            className="flex size-16 items-center justify-center rounded-xl border border-border text-xl font-semibold"
            style={{ backgroundColor: `${product.accentColor}1a`, color: product.accentColor }}
            aria-hidden="true"
          >
            {product.name.charAt(0)}
          </span>
          <div>
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {product.category}
            </p>
            <h1 className="mt-1 text-3xl text-foreground">{product.name}</h1>
            <p className="mt-2 text-lg text-muted-foreground">{product.tagline}</p>
          </div>
          <span className="ml-auto rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
            {product.status === "live" ? "Live" : "Coming soon"}
          </span>
        </header>

        <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-foreground">
          {product.description}
        </p>

        <section className="mt-12">
          <h2 className="text-lg text-foreground">Screenshots</h2>
          {product.screenshots.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">Screenshots coming soon.</p>
          ) : (
            <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
              {product.screenshots.map((src) => (
                <div
                  key={src}
                  className="flex h-72 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card text-center text-xs text-muted-foreground shadow-soft"
                >
                  <img
                    src={src}
                    alt={`${product.name} app screenshot placeholder`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <span className="p-3">PLACEHOLDER screenshot</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-12">
          <h2 className="text-lg text-foreground">Get the app</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <StoreBadge label="Download on the App Store" url={product.appStoreUrl} />
            <StoreBadge label="Get it on Google Play" url={product.playStoreUrl} />
          </div>
        </section>

        <section className="mt-14 border-t border-border pt-6">
          <h2 className="text-sm font-semibold text-foreground">{product.name} legal</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a href={product.legal.privacy} className="text-primary hover:text-primary-hover">
                Privacy policy
              </a>
            </li>
            <li>
              <a href={product.legal.terms} className="text-primary hover:text-primary-hover">
                Terms of service
              </a>
            </li>
            {product.legal.emergencyDisclaimer ? (
              <li>
                <a
                  href={product.legal.emergencyDisclaimer}
                  className="text-primary hover:text-primary-hover"
                >
                  Emergency disclaimer
                </a>
              </li>
            ) : null}
            {product.legal.deleteAccount ? (
              <li>
                <a
                  href={product.legal.deleteAccount}
                  className="text-primary hover:text-primary-hover"
                >
                  Delete your account
                </a>
              </li>
            ) : null}
          </ul>
        </section>
      </article>
    </SiteLayout>
  );
}