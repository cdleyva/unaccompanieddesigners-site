import { Link } from "@tanstack/react-router";
import type { Product } from "@/config/products";

export function ProductTile({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$id"
      params={{ id: product.id }}
      className="group flex flex-col rounded-xl border border-border bg-card p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="flex size-12 items-center justify-center rounded-xl border border-border text-base font-semibold"
          style={{ backgroundColor: `${product.accentColor}1a`, color: product.accentColor }}
          aria-hidden="true"
        >
          {product.name.charAt(0)}
        </span>
        <span
          className={
            product.status === "live"
              ? "rounded-full bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground"
              : "rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-muted-foreground"
          }
        >
          {product.status === "live" ? "Live" : "Coming soon"}
        </span>
      </div>
      <h3 className="mt-5 text-lg text-foreground">{product.name}</h3>
      <p className="mt-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {product.category}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.tagline}</p>
      <span className="mt-5 text-sm font-medium text-primary group-hover:text-primary-hover">
        Learn more →
      </span>
    </Link>
  );
}