import type { CSSProperties } from "react";
import type { ConsoleProduct } from "@/config/products";
import { StatusPill } from "./ui";

/**
 * Product identifier color appears in exactly three places:
 * the 3px top bar, the palette strip, and the hover border.
 */
export function ProductConsoleTile({ product }: { product: ConsoleProduct }) {
  const style = { "--pid": product.identifierColor } as CSSProperties;
  const isPlaceholder = product.paletteStatus === "placeholder";

  return (
    <a
      href={product.consoleUrl}
      style={style}
      className="group block overflow-hidden rounded-xl border-[0.5px] border-edge bg-surface transition-colors hover:border-[var(--pid)] hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <div className="h-[3px] w-full bg-[var(--pid)]" aria-hidden="true" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-[15px] font-medium text-text">{product.name}</h3>
            <p className="mt-0.5 text-[13px] text-text-secondary">{product.descriptor}</p>
          </div>
          <StatusPill tone={product.status.tone} label={product.status.label} />
        </div>

        <dl className="mt-4 flex gap-6">
          {product.metrics.map((m) => (
            <div key={m.label}>
              <dd className="text-[24px] font-medium leading-tight text-text">{m.value}</dd>
              <dt className="text-[12px] text-text-muted">{m.label}</dt>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex items-center gap-2">
          {isPlaceholder ? (
            <>
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className="size-[18px] rounded-[4px] border-[0.5px] border-edge bg-edge"
                  aria-hidden="true"
                />
              ))}
              <span className="text-[12px] text-text-muted">Palette pending</span>
            </>
          ) : (
            <>
              {product.paletteSwatches.map((swatch) => (
                <span
                  key={swatch}
                  style={{ backgroundColor: swatch }}
                  className="size-[18px] rounded-[4px] border-[0.5px] border-edge"
                  aria-hidden="true"
                />
              ))}
              <span className="text-[12px] text-text-muted">{product.paletteName}</span>
            </>
          )}
        </div>
      </div>
    </a>
  );
}