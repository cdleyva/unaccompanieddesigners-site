import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getProduct, isPlaceholderUrl } from "@/config/products";
import { withBase } from "@/lib/base-url";

export const Route = createFileRoute("/products/$id/")({
  head: ({ params }) => {
    const product = getProduct(params.id);
    // Unlaunched apps keep their routes but stay out of search results.
    const robots = getProduct(params.id)?.pageEnabled
      ? []
      : [{ name: "robots", content: "noindex, nofollow" }];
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
        ...robots,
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
        className="h-1 w-full bg-gold"
        style={product.accentColor ? { backgroundColor: product.accentColor } : undefined}
        aria-hidden="true"
      />
      <article className="mx-auto max-w-4xl px-5 py-12">
        <a href={withBase("/#apps")} className="text-sm text-primary hover:text-primary-hover">
          ← All apps
        </a>

        <header className="mt-8">
          <p className="text-[13px] text-text-muted">{product.category}</p>
          <h1 className="mt-1 text-[28px] font-medium text-text">{product.name}</h1>
          <p className="mt-2 text-[16px] text-text-secondary">{product.tagline}</p>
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
              {product.screenshots.map(({ src, alt }) => (
                <div
                  key={src}
                  className="flex h-72 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card text-center text-xs text-muted-foreground"
                >
                  <img
                    src={withBase(src)}
                    alt={alt}
                    width={540}
                    height={960}
                    loading="lazy"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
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
          <h2 className="text-sm font-medium text-foreground">{product.name} legal</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a href={withBase(product.legal.privacy)} className="text-primary hover:text-primary-hover">
                Privacy policy
              </a>
            </li>
            <li>
              <a href={withBase(product.legal.terms)} className="text-primary hover:text-primary-hover">
                Terms of service
              </a>
            </li>
            {product.legal.emergencyDisclaimer ? (
              <li>
                <a
                  href={withBase(product.legal.emergencyDisclaimer)}
                  className="text-primary hover:text-primary-hover"
                >
                  Emergency disclaimer
                </a>
              </li>
            ) : null}
            {product.legal.deleteAccount ? (
              <li>
                <a
                  href={withBase(product.legal.deleteAccount)}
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