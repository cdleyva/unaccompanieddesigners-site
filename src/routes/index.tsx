import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ProductTile } from "@/components/site/ProductTile";
import { products } from "@/config/products";
import { studio } from "@/config/studio";

const title = "Unaccompanied Designers — independent mobile app studio";
const description =
  "Unaccompanied Designers is an independent studio building thoughtful mobile apps, including Rooted & Remedied, EmberWatch, and Cornerstone.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-6xl px-5 pt-24 pb-20 sm:pt-32">
        <h1 className="max-w-3xl text-4xl text-foreground sm:text-5xl">{studio.name}</h1>
        <p className="mt-5 max-w-2xl text-lg text-foreground">{studio.tagline}</p>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">{studio.supporting}</p>
        <a
          href="#apps"
          className="mt-9 inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-colors hover:bg-primary-hover"
        >
          See our apps
        </a>
      </section>

      <section id="apps" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-6">
        <h2 className="text-2xl text-foreground">Our apps</h2>
        <p className="mt-2 text-muted-foreground">
          Each app is its own product, built and supported by the studio.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductTile key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <div className="rounded-xl border border-border bg-card p-8 shadow-soft">
          <h2 className="text-xl text-foreground">About the studio</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{studio.about[0]}</p>
          <Link
            to="/about"
            className="mt-5 inline-block text-sm font-medium text-primary hover:text-primary-hover"
          >
            Learn more →
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
