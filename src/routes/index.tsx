import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Wordmark } from "@/components/site/Brand";
import { ProductCard } from "@/components/site/ProductCard";
import { products } from "@/config/products";
import { studio } from "@/config/studio";

const title = "Unaccompanied Designers — independent mobile app studio";
const description =
  "An independent studio building for the parts of life people handle themselves: personal safety, home education, traditional remedies, and the farm.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      {/* Hero — full-bleed near-black. Exactly one gold-filled element: the button. */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-6xl px-5 pt-20 pb-16 sm:pt-28">
          <h1 aria-label={studio.name}>
            <Wordmark size={40} />
          </h1>
          <p className="mt-7 max-w-2xl text-[17px] font-medium text-text">
            We build for the parts of life people handle themselves.
          </p>
          <p className="mt-2 max-w-2xl text-[14px] text-text-secondary">
            Personal safety, home education, traditional remedies, and the farm.
          </p>
          <a
            href="#apps"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-gold px-5 py-2.5 text-[14px] font-medium text-on-gold transition-colors hover:bg-gold-hover"
          >
            See our apps
          </a>
        </div>
      </section>

      <section id="apps" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-6">
        <h2 className="text-[20px] font-medium text-text">Our apps</h2>
        <p className="mt-2 text-[14px] text-text-secondary">
          Each app is its own product, with its own design, built and supported by the studio.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-5">
        <div className="rounded-xl border border-border bg-surface p-6">
          <h2 className="text-[18px] font-medium text-text">About the studio</h2>
          <p className="mt-3 max-w-2xl text-[15px] text-text-secondary">{studio.about[0]}</p>
          <Link
            to="/about"
            className="mt-4 inline-block text-[14px] font-medium text-gold hover:text-gold-hover"
          >
            Learn more →
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
