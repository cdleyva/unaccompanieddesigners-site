import { Link } from "@tanstack/react-router";
import type { CSSProperties, ReactNode } from "react";
import type { Product } from "@/config/products";

/**
 * A product card is a scene rendered in that product's own palette — a
 * mock fragment of the real app, not a neutral card with a colored dot.
 * Every color comes from `product.palette`; nothing is hardcoded here.
 *
 * Products with `paletteStatus: "pending"` have no identity yet, so they
 * render in the studio's own tokens instead of an invented palette.
 *
 * Products with `pageEnabled: false` are listed but not navigable: the card
 * renders as a plain element rather than a link, so there is nothing to click
 * and nothing for a crawler to follow. The route still exists — see
 * `src/routes/products.$id.index.tsx`, which noindexes it.
 */

/** Wraps the card body in a link, or in an inert div when the app isn't live. */
function CardShell({
  product,
  className,
  style,
  children,
}: {
  product: Product;
  className: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  if (!product.pageEnabled) {
    return (
      <div className={className} style={style} aria-label={`${product.name} — coming soon`}>
        {children}
      </div>
    );
  }
  return (
    <Link to="/products/$id" params={{ id: product.id }} className={className} style={style}>
      {children}
    </Link>
  );
}

export function ProductCard({ product }: { product: Product }) {
  if (!product.palette) return <PendingCard product={product} />;

  const { palette } = product;
  const { preview } = palette;

  return (
    <CardShell
      product={product}
      className="group flex flex-col rounded-xl p-5 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      style={{ backgroundColor: palette.canvas }}
    >
      {/* Preview block — a fragment of the real app UI. */}
      <div
        className="rounded-lg border p-3"
        style={{ backgroundColor: preview.bg, borderColor: preview.border }}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="text-[13px] font-medium" style={{ color: preview.titleColor }}>
            {preview.title}
          </span>
          {preview.pill ? (
            <span
              className="rounded-full px-2 py-0.5 text-[11px]"
              style={{ backgroundColor: preview.pillBg, color: preview.pillColor }}
            >
              {preview.pill}
            </span>
          ) : null}
        </div>
        {preview.sub ? (
          <p className="mt-1 text-[12px]" style={{ color: preview.subColor }}>
            {preview.sub}
          </p>
        ) : null}
      </div>

      <h3 className="mt-4 text-[16px] font-medium" style={{ color: palette.nameColor }}>
        {product.name}
      </h3>
      <p className="mt-1 text-[13px] leading-normal" style={{ color: palette.descriptorColor }}>
        {product.descriptor}
      </p>

      {product.pageEnabled ? (
        <span
          className="mt-4 inline-flex w-fit rounded-[20px] px-3 py-1.5 text-[13px] font-medium transition-opacity group-hover:opacity-90"
          style={{ backgroundColor: palette.actionBg, color: palette.actionText }}
        >
          Learn more
        </span>
      ) : (
        <span
          className="mt-4 inline-flex w-fit rounded-[20px] border px-3 py-1.5 text-[13px] font-medium"
          style={{ borderColor: preview.border, color: palette.descriptorColor }}
        >
          Coming soon
        </span>
      )}
    </CardShell>
  );
}

function PendingCard({ product }: { product: Product }) {
  const interactive = product.pageEnabled
    ? "transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    : "";

  return (
    <CardShell
      product={product}
      className={`group flex flex-col rounded-xl border-[0.5px] border-border bg-surface p-5 ${interactive}`}
    >
      <div
        className="rounded-lg border border-dashed border-border-strong p-3 text-[13px] text-text-muted"
        aria-hidden="true"
      >
        Identity in progress
      </div>
      <h3 className="mt-4 text-[16px] font-medium text-text">{product.name}</h3>
      <p className="mt-1 text-[13px] leading-normal text-text-secondary">{product.descriptor}</p>
      {product.pageEnabled ? (
        <span className="mt-4 text-[13px] font-medium text-gold group-hover:text-gold-hover">
          Follow along →
        </span>
      ) : (
        <span className="mt-4 text-[13px] font-medium text-text-muted">Coming soon</span>
      )}
    </CardShell>
  );
}
