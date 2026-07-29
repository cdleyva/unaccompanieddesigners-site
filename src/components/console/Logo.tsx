import wordmark from "@/assets/ud-wordmark.png";

/**
 * The scribble mark alone — used in the sidebar at 28px.
 * Always gold on a dark surface; never recolored.
 */
export function ScribbleMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="Unaccompanied Designers"
      className="text-gold"
    >
      <path
        d="M2 21c4.5-1.6 9-4.4 12.4-7.6 1.2-1.1 2.2.3 1.3 1.7-1 1.6-2.3 3.2-3.2 4.6-.6 1 .3 1.7 1.2 1 2-1.6 4.3-3.9 6-5.8 1-1.1 2.1-.1 1.5 1.2-.7 1.5-1.7 3-2.4 4.2-.5 1 .4 1.7 1.3.9 2.4-2 4.7-4.5 6.9-7.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M6 26c6.6-1.1 13.4-1.4 20-.9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * The full brush-script wordmark. The script is illegible small, so this
 * renders only at >= 180px wide (login screen and page header).
 */
export function Wordmark({ width = 220 }: { width?: number }) {
  const safeWidth = Math.max(180, width);
  return (
    <img
      src={wordmark}
      alt="Unaccompanied Designers"
      width={safeWidth}
      height={Math.round((safeWidth * 512) / 1536)}
      style={{ width: safeWidth }}
      className="h-auto"
    />
  );
}