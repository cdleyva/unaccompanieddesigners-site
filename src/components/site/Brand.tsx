/**
 * The studio's scribble mark and brush-script wordmark.
 *
 * The scribble is defined once as an SVG <symbol> (rendered by
 * <ScribbleSymbol /> at the top of the layout) and reused everywhere with
 * <use>. It is always gold on a dark surface and is never recolored.
 */

export const SCRIBBLE_ID = "ud-scribble";

/** Renders the single shared <symbol> definition. Mount once per page. */
export function ScribbleSymbol() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="absolute">
      <symbol id={SCRIBBLE_ID} viewBox="0 0 32 32">
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M2 21c4.5-1.6 9-4.4 12.4-7.6 1.2-1.1 2.2.3 1.3 1.7-1 1.6-2.3 3.2-3.2 4.6-.6 1 .3 1.7 1.2 1 2-1.6 4.3-3.9 6-5.8 1-1.1 2.1-.1 1.5 1.2-.7 1.5-1.7 3-2.4 4.2-.5 1 .4 1.7 1.3.9 2.4-2 4.7-4.5 6.9-7.2"
            strokeWidth="2"
          />
          <path d="M6 26c6.6-1.1 13.4-1.4 20-.9" strokeWidth="1.5" />
        </g>
      </symbol>
    </svg>
  );
}

/** The standalone mark, for anywhere the full wordmark will not fit. */
export function ScribbleMark({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      className={`text-gold ${className}`}
      role="img"
      aria-label="Unaccompanied Designers"
    >
      <use href={`#${SCRIBBLE_ID}`} width={size} height={size} />
    </svg>
  );
}

/**
 * The full wordmark: "unaccompanied [scribble] designers" in gold brush
 * script. The script is illegible small, so `size` is clamped to 20px.
 */
export function Wordmark({ size = 22 }: { size?: number }) {
  const fontSize = Math.max(20, size);
  return (
    <span
      className="script-wordmark inline-flex items-baseline gap-[0.18em] whitespace-nowrap"
      style={{ fontSize }}
      role="img"
      aria-label="Unaccompanied Designers"
    >
      <span aria-hidden="true">unaccompanied</span>
      <ScribbleMark size={Math.round(fontSize * 0.9)} className="self-center" />
      <span aria-hidden="true">designers</span>
    </span>
  );
}
